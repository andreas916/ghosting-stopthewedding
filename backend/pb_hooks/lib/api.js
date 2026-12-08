function domain() { return require(__hooks + "/lib/domain.js"); }
function text(r, k) { return r.getString(k); }
function json(r, k, fallback) { try { return JSON.parse(toString(r.get(k))); } catch (_) { return fallback; } }
function rows(app, collection, filter, params) { return app.findRecordsByFilter(collection, filter || "", "id", 10000, 0, params || {}); }
function planningReference(id) { return require(__hooks + "/lib/cataloguePlanning.js")[id]; }
function dest(r) {
  var duration = r.getInt("duration_minutes") || null;
  var open = text(r,"open_time") || null, close = text(r,"close_time") || null;
  var latitude = r.getFloat("latitude"), longitude = r.getFloat("longitude");
  var hasCoordinates = latitude !== 0 || longitude !== 0;
  var isDemo = r.getBool("is_demo");
  var ref = isDemo ? null : planningReference(r.id);
  var coordinates = hasCoordinates ? [latitude, longitude] : ref && ref.coordinates;
  var recordedCost = r.getBool("cost_known");
  var admission = !recordedCost && ref && Number.isInteger(ref.admission);
  return {
    id: r.id, name: text(r,"name"), region: text(r,"region"), timezone: text(r,"timezone") || null,
    description: text(r,"description"), categories: json(r,"categories",[]),
    cost: recordedCost ? r.getInt("cost") : admission ? ref.admission : null,
    admission_source: admission ? ref.source : null, admission_audience: admission ? ref.audience || null : null,
    duration_minutes: duration, open_time: open, close_time: close,
    schedule_available: !!(duration && open && close), closed_dates: json(r,"closed_dates",[]) || [],
    latitude: coordinates ? coordinates[0] : null, longitude: coordinates ? coordinates[1] : null,
    access_notes: text(r,"access_notes"), story: text(r,"story"), etiquette: text(r,"etiquette"),
    hidden_gem: r.getBool("hidden_gem"), curation_reason: text(r,"curation_reason"), source: text(r,"source"),
    information_updated_at: text(r,"information_updated_at"), status: text(r,"status"), is_demo: isDemo
  };
}
function event(r) { return { id:r.id, name:text(r,"name"), destination_id:text(r,"destination"), date:text(r,"event_date"), start_time:text(r,"start_time"), end_time:text(r,"end_time"), cost:r.getBool("cost_known") ? r.getInt("cost") : null, description:text(r,"description"), source:text(r,"source"), information_updated_at:text(r,"information_updated_at"), status:text(r,"status"), is_demo:r.getBool("is_demo") }; }
function review(r, own) {
  var x={id:r.id,destination_id:text(r,"destination"),text:text(r,"text"),visited_on:text(r,"visited_on"),green_flags:json(r,"green_flags",[]),red_flags:json(r,"red_flags",[]),status:text(r,"status"),visit_verified:false};
  if (own) x.user_id=text(r,"user");
  return x;
}
function published(app,id) { var r;try{r=app.findRecordById("destinations",id);}catch(_){throw new NotFoundError("Destinasi tidak ditemukan");}if(text(r,"status")!=="published")throw new NotFoundError("Destinasi tidak ditemukan");return r; }
function actor(e) { if(!e.auth || e.auth.collection().name!=="users")throw new UnauthorizedError("Login pengguna diperlukan");return e.auth.id; }
function validate(body, today) { try{return domain().review(body,today);}catch(err){throw new BadRequestError(String(err.message));} }
function key(e) {
  var supplied=e.request.header.get("X-API-Key");
  if (!supplied) return; // Public information remains readable without login.
  var k1=$os.getenv("PARTNER_EDUCATION_KEY"), k2=$os.getenv("PARTNER_HEALTH_KEY");
  if ((!k1 || supplied!==k1) && (!k2 || supplied!==k2))throw new UnauthorizedError("API key tidak valid");
}
function page(items,q) {
  var p=Number(q.page||1), n=Number(q.perPage||20);
  if(!Number.isInteger(p)||p<1||!Number.isInteger(n)||n<1||n>100)throw new BadRequestError("page atau perPage tidak valid");
  return {items:items.slice((p-1)*n,p*n),page:p,perPage:n,totalItems:items.length,totalPages:Math.ceil(items.length/n)};
}
function publicCatalogue(app, collection, query) {
  var filter = 'status = "published"';
  if (query.dataset === "real") filter += " && is_demo = false";
  else if (query.dataset === "demo") filter += " && is_demo = true";
  else if (query.dataset && query.dataset !== "all") throw new BadRequestError("dataset harus real, demo, atau all");
  return rows(app, collection, filter);
}
function plan(e,body) {
  var app=e.app;
  var destinations=rows(app,"destinations",'status = "published"').map(dest);
  destinations.forEach(function(d) { if (!d.is_demo) d.planning = planningReference(d.id); });
  var events=rows(app,"events",'status = "published"').map(event);
  var travel=rows(app,"travel_times").map(function(r){return {from_id:text(r,"from_id"),to_id:text(r,"to_id"),mode:text(r,"mode"),minutes:r.getInt("minutes"),source:text(r,"source"),updated_at:text(r,"information_updated_at")};});
  try { var result=domain().itinerary(destinations,events,travel,body);result.generated_at=new Date().toISOString();result.is_demo=result.agenda.some(function(a){return a.snapshot.is_demo;});return result; }catch(err){throw new BadRequestError(String(err.message));}
}
function ownedPlan(e,id) { var r;try{r=e.app.findRecordById("itineraries",id);}catch(_){throw new NotFoundError("Itinerary tidak ditemukan");}if(text(r,"user")!==actor(e))throw new NotFoundError("Itinerary tidak ditemukan");return r; }
function exportPlan(r) {return {id:r.id,title:text(r,"title"),preferences:json(r,"preferences",{}),plan:json(r,"plan",{})};}
function savePlan(e, existing) {
  var body=e.requestInfo().body,user=actor(e), title=body.title;
  if(typeof title!=="string"||!title.trim()||title.length>120)throw new BadRequestError("Judul wajib diisi maksimal 120 karakter");
  if(!body.preferences||typeof body.preferences!=="object"||Array.isArray(body.preferences))throw new BadRequestError("preferences wajib berupa objek");
  var calculated=plan(e,body.preferences),r=existing||new Record(e.app.findCollectionByNameOrId("itineraries"));
  r.set("user",user);r.set("title",title.trim());r.set("preferences",body.preferences);r.set("plan",calculated);e.app.save(r);return exportPlan(r);
}
function handle(e, action) {
  var app=e.app,q=e.requestInfo().query||{},body=e.requestInfo().body||{},id=e.request.pathValue("id"), uid;
  key(e);
  if(action==="health") {app.findCollectionByNameOrId("destinations");return e.json(200,{service:"GHOSTING",group:"STOPTHEWEDDING",status:"ok",version:"0.1.0",database:"ok",integrations:{education:"not_connected",health:"not_connected"}});}
  if(action==="destinations") {
    var list=publicCatalogue(app,"destinations",q).map(dest).filter(function(d){return (!q.region||d.region.toLowerCase()===q.region.toLowerCase())&&(!q.q||(d.name+" "+d.description+" "+d.story).toLowerCase().indexOf(q.q.toLowerCase())>=0)&&(!q.category||d.categories.indexOf(q.category)>=0)&&(!q.hidden_gem||d.hidden_gem===(q.hidden_gem==="true"));});
    if(q.hidden_gem&&["true","false"].indexOf(q.hidden_gem)<0)throw new BadRequestError("hidden_gem harus true atau false");
    return e.json(200,page(list,q));
  }
  if(action==="destination") {var d=dest(published(app,id));d.experience_summary=domain().summary(rows(app,"reviews",'destination = {:id} && status = "published"',{id:id}).map(function(r){return review(r,false);}));return e.json(200,d);}
  if(action==="events") {
    if(q.date){try{domain().date(q.date);}catch(err){throw new BadRequestError(String(err.message));}}
    var today=new Date(Date.now()+7*3600000).toISOString().slice(0,10);
    var ev=publicCatalogue(app,"events",q).map(event).filter(function(x){if(q.date?x.date!==q.date:x.date<today)return false;try{var d=dest(published(app,x.destination_id));return !q.region||d.region.toLowerCase()===q.region.toLowerCase();}catch(_){return false;}});
    return e.json(200,page(ev,q));
  }
  if(action==="flags")return e.json(200,{green_flags:domain().GREEN,red_flags:domain().RED});
  if(action==="recommendations") {var candidates=rows(app,"destinations",'status = "published"').map(dest),ranked;try{ranked=domain().recommend(candidates,body);}catch(err){throw new BadRequestError(String(err.message));}ranked.forEach(function(r){r.experience_summary=domain().summary(rows(app,"reviews",'destination = {:id} && status = "published"',{id:r.destination.id}).map(function(v){return review(v,false);}));});return e.json(200,{items:ranked,totalItems:ranked.length});}
  if(action==="generate")return e.json(200,plan(e,body));
  if(action==="listPlans") {uid=actor(e);return e.json(200,page(rows(app,"itineraries",'user = {:user}',{user:uid}).map(exportPlan),q));}
  if(action==="savePlan")return e.json(201,savePlan(e,null));
  if(action==="getPlan")return e.json(200,exportPlan(ownedPlan(e,id)));
  if(action==="updatePlan")return e.json(200,savePlan(e,ownedPlan(e,id)));
  if(action==="deletePlan") {app.delete(ownedPlan(e,id));return e.noContent(204);}
  if(action==="reviews") {published(app,id);return e.json(200,page(rows(app,"reviews",'destination = {:id} && status = "published"',{id:id}).map(function(r){return review(r,false);}),q));}
  if(action==="myReviews") {uid=actor(e);return e.json(200,page(rows(app,"reviews",'user = {:user}',{user:uid}).map(function(r){return review(r,true);}),q));}
  if(action==="upsertReview") {
    uid=actor(e);published(app,id);
    var clean=validate(body,new Date(Date.now()+7*3600000).toISOString().slice(0,10));
    var old=rows(app,"reviews",'user = {:user} && destination = {:id}',{user:uid,id:id});
    var record=old.length?old[0]:new Record(app.findCollectionByNameOrId("reviews"));
    if(old.length&&text(record,"status")==="hidden")clean.status="hidden";
    record.set("user",uid);record.set("destination",id);Object.keys(clean).forEach(function(k){record.set(k,clean[k]);});
    try{app.save(record);}catch(err){throw new BadRequestError("Testimoni gagal disimpan; muat ulang dan coba lagi");}
    return e.json(old.length?200:201,review(record,true));
  }
  if(action==="deleteReview") {uid=actor(e);var own=rows(app,"reviews",'user = {:user} && destination = {:id}',{user:uid,id:id});if(!own.length)throw new NotFoundError("Testimoni tidak ditemukan");app.delete(own[0]);return e.noContent(204);}
  if(action==="report") {
    uid=actor(e);var target;try{target=app.findRecordById("reviews",id);}catch(_){throw new NotFoundError("Testimoni tidak ditemukan");}
    if(text(target,"status")!=="published")throw new NotFoundError("Testimoni tidak ditemukan");
    if(typeof body.reason!=="string"||body.reason.trim().length<10||body.reason.length>500)throw new BadRequestError("Alasan laporan harus 10 sampai 500 karakter");
    var prior=rows(app,"reports",'user = {:user} && review = {:id}',{user:uid,id:id});if(prior.length)throw new BadRequestError("Testimoni sudah Anda laporkan");
    var report=new Record(app.findCollectionByNameOrId("reports"));report.set("user",uid);report.set("review",id);report.set("reason",body.reason.trim());report.set("status","pending");app.save(report);return e.json(201,{id:report.id,status:"pending"});
  }
  if(action==="moderate") {
    if(!e.hasSuperuserAuth())throw new ForbiddenError("Akses admin diperlukan");
    if(["published","hidden"].indexOf(body.status)<0)throw new BadRequestError("Status moderasi tidak valid");
    var target;try{target=app.findRecordById("reviews",id);}catch(_){throw new NotFoundError("Testimoni tidak ditemukan");}target.set("status",body.status);app.save(target);
    rows(app,"reports",'review = {:id} && status = "pending"',{id:id}).forEach(function(r){r.set("status","resolved");app.save(r);});return e.json(200,review(target,false));
  }
  if(action==="listFavorites") {uid=actor(e);return e.json(200,page(rows(app,"favorites",'user = {:user}',{user:uid}).map(function(r){var d;try{d=dest(published(app,text(r,"destination")));}catch(_){d=null;}return {id:r.id,destination_id:text(r,"destination"),destination:d,available:!!d};}),q));}
  if(action==="addFavorite") {uid=actor(e);published(app,id);var prior=rows(app,"favorites",'user = {:user} && destination = {:id}',{user:uid,id:id});if(prior.length)return e.json(200,{id:prior[0].id,destination_id:id});var r=new Record(app.findCollectionByNameOrId("favorites"));r.set("user",uid);r.set("destination",id);app.save(r);return e.json(201,{id:r.id,destination_id:id});}
  if(action==="deleteFavorite") {uid=actor(e);var prior=rows(app,"favorites",'user = {:user} && destination = {:id}',{user:uid,id:id});if(!prior.length)throw new NotFoundError("Favorit tidak ditemukan");app.delete(prior[0]);return e.noContent(204);}
  throw new NotFoundError("Endpoint tidak ditemukan");
}
module.exports={handle:handle};
