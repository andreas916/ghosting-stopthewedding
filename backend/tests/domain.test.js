const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../pb_hooks/lib/domain');
const demo = require('../data/demo.json');
const destinations = demo.destinations;
const events = demo.events.map(e => ({...e,destination_id:e.destination,date:e.event_date}));
const p = {region:'Wilayah Demo',date:'2026-12-05',start_time:'08:00',end_time:'17:00',budget:100000,mode:'car',start_location_id:'demo-start',interests:['budaya']};
test('reject impossible calendar dates',()=>assert.throws(()=>D.date('2026-02-30')));
test('recommendations favor matching interests with explanations',()=>{let r=D.recommend(destinations,{interests:['budaya'],budget:30000});assert.ok(r[0].destination.categories.includes('budaya'));assert.ok(r[0].reasons[0].includes('budaya'));});
test('draft catalog data never enters recommendations',()=>assert.equal(D.recommend([{...destinations[0],status:'draft'}],{}).length,0));
test('unrated destinations remain eligible',()=>assert.equal(D.recommend(destinations,{}).length,10));
test('zero-cost destination fits zero budget',()=>assert.equal(D.recommend(destinations,{budget:0}).length,1));
test('negative budget is rejected',()=>assert.throws(()=>D.itinerary(destinations,events,demo.travel_times,{...p,budget:-1})));
test('unknown transport mode is rejected',()=>assert.throws(()=>D.itinerary(destinations,events,demo.travel_times,{...p,mode:'teleport'})));
test('itinerary never exceeds time or budget',()=>{let r=D.itinerary(destinations,events,demo.travel_times,p);assert.ok(r.agenda.length);assert.ok(r.total_known_cost<=p.budget);assert.ok(r.estimated_finish_time<=p.end_time);for(let i=1;i<r.agenda.length;i++)assert.ok(r.agenda[i].start_time>=r.agenda[i-1].end_time);});
test('missing travel time is never assumed zero',()=>{let r=D.itinerary(destinations,events,[],{...p,must_visit_ids:[destinations[0].id]});assert.equal(r.agenda.length,0);assert.equal(r.status,'partial');assert.match(r.unscheduled[0].reason,/perpindahan/);});
test('unknown mandatory destination is explained',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,must_visit_ids:['unknown']});assert.equal(r.status,'partial');assert.equal(r.unscheduled[0].destination_id,'unknown');});
test('return journey is reserved within time limit',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,end_location_id:'demo-start',end_time:'12:00'});assert.ok(r.return_travel_minutes>0);assert.ok(r.estimated_finish_time<='12:00');});
test('fixed event is scheduled at exact time',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,event_ids:[events[0].id]});assert.equal(r.agenda[0].start_time,'10:00');assert.equal(r.agenda[0].event_id,events[0].id);});
test('event on another day is not silently scheduled',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,date:'2026-12-06',event_ids:[events[0].id]});assert.equal(r.status,'partial');assert.ok(r.unscheduled.length);});
test('selected event cannot bypass destination region',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,region:'Daerah Lain',event_ids:[events[0].id]});assert.equal(r.agenda.length,0);assert.equal(r.status,'partial');});
test('hidden reviews never affect summary',()=>{let r=D.summary([{status:'hidden',green_flags:[],red_flags:['akses_sulit'],visited_on:'2026-11-01'}]);assert.equal(r.total_reviews,0);assert.deepEqual(r.red_flags,{});});
test('unknown flag and future visit date are rejected',()=>{assert.throws(()=>D.review({text:'Pengalaman wisata cukup menarik',visited_on:'2026-11-01',green_flags:['unknown']},'2026-11-22'));assert.throws(()=>D.review({text:'Pengalaman wisata cukup menarik',visited_on:'2027-01-01'},'2026-11-22'));});
test('closed destination is excluded from the schedule',()=>{let ds=destinations.map(d=>({...d,closed_dates:['2026-12-05']}));let r=D.itinerary(ds,events,demo.travel_times,p);assert.equal(r.agenda.length,0);});
test('unknown activity price is not counted as free',()=>{let ds=destinations.map(d=>({...d,cost:null}));let r=D.itinerary(ds,events,demo.travel_times,p);assert.equal(r.agenda.length,0);});
test('itinerary supports a free activity with zero budget',()=>{let r=D.itinerary(destinations,events,demo.travel_times,{...p,budget:0});assert.equal(r.total_known_cost,0);assert.ok(r.agenda.length);});

const fs = require('node:fs');
const vm = require('node:vm');
const planning = require('../pb_hooks/lib/cataloguePlanning');
const catalogue = [];
const collection = {fields:{getByName:()=>({}),add:()=>{}}};
const migration = fs.readFileSync(require.resolve('../pb_migrations/1795910400_real_catalogue.js'), 'utf8');
vm.runInNewContext(migration, {
  TextField: class {},
  Record: class { set(key, value) { this[key] = value; } },
  migrate: run => run({
    findCollectionByNameOrId: () => collection,
    save: entry => { if (entry !== collection) catalogue.push(entry); },
  }),
});
const real = catalogue.map(d => {
  const ref = planning[d.id] || {};
  const [latitude,longitude] = ref.coordinates || [null,null];
  return {...d, latitude, longitude, planning:ref, closed_dates:null, cost:ref.admission ?? null};
});
const realPrefs = {...p, date:'2026-12-09', allow_estimates:true};
const first = id => real.find(d=>d.id===id);

test('all 50 published destinations work as a starting visit across 10 cities', () => {
  assert.equal(real.length, 50);
  assert.equal(new Set(real.map(d=>d.region)).size, 10);
  for (const d of real) {
    const result = D.itinerary(real, [], [], {
      ...realPrefs, region:d.region, start_location_id:d.id, must_visit_ids:[d.id],
    });
    assert.equal(result.agenda[0]?.destination_id, d.id, d.name);
    assert.equal(result.unscheduled.length, 0, d.name);
    assert.equal(result.agenda[0].cost, d.cost, d.name);
    assert.ok(result.estimated_finish_time<=realPrefs.end_time);
  }
});

test('every city has an automatic multi-stop plan and supports all three transport modes', () => {
  for (const region of new Set(real.map(d=>d.region))) {
    const mapped = real.filter(d=>d.region===region&&d.latitude!==null);
    for (const mode of ['car','motorcycle','walking']) {
      const result = mapped.map(start=>D.itinerary(real, [], [], {
        ...realPrefs, mode, region, start_location_id:start.id, end_location_id:start.id, must_visit_ids:[start.id],
      })).find(plan=>plan.agenda.length>=2);
      assert.ok(result, region+' '+mode);
      assert.ok(result.agenda[1].travel_minutes>0);
      assert.equal(result.agenda[1].travel_source, 'Estimasi dari jarak garis lurus');
      assert.ok(result.return_travel_minutes>0);
      assert.ok(result.estimated_finish_time<=realPrefs.end_time);
    }
  }
});

test('travel falls back to user-entered minutes for Lakkang, including the return', () => {
  const start = first('gstdest00000029'), lakkang = first('gstdest00000062');
  const settings = {...realPrefs,region:start.region,start_location_id:start.id,end_location_id:start.id,must_visit_ids:[lakkang.id]};
  const withoutManual = D.itinerary([start,lakkang], [], [], settings);
  assert.equal(withoutManual.unscheduled[0].destination_id, lakkang.id);
  assert.match(withoutManual.unscheduled[0].reason, /perpindahan/);
  const result = D.itinerary([start,lakkang], [], [], {...settings,manual_travel_minutes:45,end_time:'10:30'});
  assert.deepEqual(result.agenda.map(d=>d.destination_id), [lakkang.id]);
  assert.equal(result.agenda[0].travel_minutes, 45);
  assert.equal(result.return_travel_minutes, 45);
  assert.equal(result.return_travel_source, 'Cadangan menit yang kamu isi');
  assert.equal(result.estimated_finish_time, '10:30');
});

test('reference hours vary by day and closed days remain excluded', () => {
  const d = first('gstdest00000003');
  const settings = {...realPrefs,region:d.region,start_location_id:d.id,must_visit_ids:[d.id],end_time:'19:00',start_time:'17:00'};
  const saturday = D.itinerary([d], [], [], {...settings,date:'2026-12-12'});
  assert.equal(saturday.agenda[0].start_time,'17:00');
  assert.equal(saturday.agenda[0].cost,0);
  const monday = D.itinerary([d], [], [], {...settings,date:'2026-12-14'});
  assert.match(monday.unscheduled[0].reason,/tutup/);
});

test('unknown cost stays null and is neither free nor included in the known subtotal', () => {
  const d = first('gstdest00000062');
  const settings = {...realPrefs,region:d.region,start_location_id:d.id,must_visit_ids:[d.id]};
  const result = D.itinerary([d], [], [], settings);
  assert.equal(result.agenda[0].cost,null);
  assert.equal(result.total_known_cost,0);
  assert.ok(result.agenda[0].planning_notes.some(note=>note.includes('Tarif')));
  assert.equal(D.itinerary([d], [], [], {...settings,budget:0}).agenda.length,0);
  assert.equal(D.itinerary([d], [], [], {...settings,allow_estimates:false}).agenda.length,0);
  assert.throws(()=>D.itinerary([d], [], [], {...settings,manual_travel_minutes:0}),/Cadangan perpindahan/);
});

test('Semarang itinerary accepts the Expo Go test settings and returns both visits', () => {
  const start = first('gstdest00000007'), museum = first('gstdest00000039');
  const result = D.itinerary(real, [], [], {
    ...realPrefs, region:'Semarang', start_location_id:start.id, end_time:'15:00', budget:50000,
    must_visit_ids:[start.id,museum.id],
  });
  assert.deepEqual(result.agenda.map(item=>item.destination_id), [start.id,museum.id]);
  assert.equal(result.total_known_cost,26000);
  assert.deepEqual(result.empty_reasons,[]);
});

test('empty automatic itinerary explains the cause even with no mandatory destinations', () => {
  const start = first('gstdest00000007');
  const result = D.itinerary([start], [], [], {
    ...realPrefs, region:'Semarang', start_location_id:start.id, end_time:'08:30',
  });
  assert.equal(result.agenda.length,0);
  assert.deepEqual(result.unscheduled,[]);
  assert.match(result.empty_reasons[0],/jam selesai/);
});
