// Pure domain rules: shared by PocketBase hooks and Node's test runner.
var GREEN = ["biaya_transparan", "terawat", "petunjuk_jelas", "budaya_informatif"];
var RED = ["biaya_tambahan", "kebersihan", "akses_sulit", "petunjuk_membingungkan"];
function fail(message) { throw new Error(message); }
function integer(v, min, max, name) {
  if (typeof v !== "number" || !Number.isInteger(v) || v < min || v > max) fail(name + " tidak valid");
  return v;
}
function clock(v) {
  if (typeof v !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) fail("Waktu harus HH:mm");
  return Number(v.slice(0, 2)) * 60 + Number(v.slice(3));
}
function hhmm(v) { return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"); }
function date(v) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v) || !isFinite(Date.parse(v + "T00:00:00Z")) || new Date(v + "T00:00:00Z").toISOString().slice(0, 10) !== v) fail("Tanggal harus YYYY-MM-DD yang valid");
  return v;
}
function strings(v, max, name) {
  if (!Array.isArray(v) || v.length > max || v.some(function(x) { return typeof x !== "string" || x.length > 80; })) fail(name + " tidak valid");
  return Array.from(new Set(v));
}
function recommend(destinations, prefs) {
  var region = String(prefs.region || "").toLowerCase();
  var interests = strings(prefs.interests || [], 10, "Minat");
  var budget = prefs.budget === undefined ? null : integer(prefs.budget, 0, 100000000, "Anggaran");
  return destinations.filter(function(d) {
    return d.status === "published" && (!region || d.region.toLowerCase() === region) &&
      (budget === null || (Number.isInteger(d.cost) && d.cost <= budget));
  }).map(function(d) {
    var matched = interests.filter(function(x) { return d.categories.indexOf(x) >= 0; });
    var reasons = [];
    if (matched.length) reasons.push("Sesuai minat " + matched.join(", "));
    if (budget !== null) reasons.push("Biaya kunjungan dalam batas anggaran");
    if (d.hidden_gem) reasons.push("Hidden gem hasil kurasi admin");
    if (!reasons.length) reasons.push("Kandidat wisata pada wilayah pilihan");
    // Flags are context, not an automatic blacklist or safety score.
    return { destination: d, score: matched.length * 10 + (d.hidden_gem ? 1 : 0), reasons: reasons };
  }).sort(function(a, b) {
    var costA = a.destination.cost === null ? Infinity : a.destination.cost;
    var costB = b.destination.cost === null ? Infinity : b.destination.cost;
    return b.score - a.score || costA - costB || a.destination.id.localeCompare(b.destination.id);
  });
}
function review(body, today) {
  if (typeof body.text !== "string" || body.text.trim().length < 10 || body.text.length > 3000) fail("Testimoni harus 10 sampai 3000 karakter");
  var visited = date(body.visited_on);
  if (visited > today) fail("Tanggal kunjungan tidak boleh di masa depan");
  var green = strings(body.green_flags || [], GREEN.length, "Green flag");
  var red = strings(body.red_flags || [], RED.length, "Red flag");
  if (green.some(function(x) { return GREEN.indexOf(x) < 0; }) || red.some(function(x) { return RED.indexOf(x) < 0; })) fail("Kategori flag tidak dikenal");
  var status = body.status || "published";
  if (["draft", "published"].indexOf(status) < 0) fail("Status testimoni tidak valid");
  return { text: body.text.trim(), visited_on: visited, green_flags: green, red_flags: red, status: status };
}
function summary(reviews) {
  var result = { total_reviews: 0, green_flags: {}, red_flags: {}, latest_visited_on: null, visit_verified: false };
  reviews.filter(function(r) { return r.status === "published"; }).forEach(function(r) {
    result.total_reviews++;
    r.green_flags.forEach(function(f) { result.green_flags[f] = (result.green_flags[f] || 0) + 1; });
    r.red_flags.forEach(function(f) { result.red_flags[f] = (result.red_flags[f] || 0) + 1; });
    if (!result.latest_visited_on || r.visited_on > result.latest_visited_on) result.latest_visited_on = r.visited_on;
  });
  return result;
}
// Approximate urban travel from mapped points. No route or traffic lookup.
var TRAVEL = {
  car: { speed: 22, factor: 1.4, buffer: 10 },
  motorcycle: { speed: 26, factor: 1.4, buffer: 5 },
  walking: { speed: 4, factor: 1.3, buffer: 3 }
};
function approximateTravel(a, b, mode) {
  if (!a || !b || a.is_demo || b.is_demo || a.region !== b.region ||
      (a.planning && a.planning.manualTravel) || (b.planning && b.planning.manualTravel)) return null;
  if (![a.latitude, a.longitude, b.latitude, b.longitude].every(Number.isFinite)) return null;
  var radians = Math.PI / 180;
  var latA = a.latitude * radians, latB = b.latitude * radians;
  var lat = Math.sin((latB - latA) / 2), lon = Math.sin((b.longitude - a.longitude) * radians / 2);
  var distance = 12742 * Math.asin(Math.min(1, Math.sqrt(lat * lat + Math.cos(latA) * Math.cos(latB) * lon * lon)));
  var profile = TRAVEL[mode];
  return { minutes: Math.ceil(distance * profile.factor / profile.speed * 60 + profile.buffer),
    source: "Estimasi dari jarak garis lurus", updated_at: null };
}
function itinerary(destinations, events, travel, body) {
  var visitDate = date(body.date), start = clock(body.start_time), end = clock(body.end_time);
  if (end <= start) fail("Waktu selesai harus setelah waktu mulai pada hari yang sama");
  var budget = integer(body.budget, 0, 100000000, "Anggaran");
  if (["car", "motorcycle", "walking"].indexOf(body.mode) < 0) fail("Moda harus car, motorcycle, atau walking");
  if (typeof body.start_location_id !== "string" || !body.start_location_id) fail("Titik awal wajib diisi");
  if (body.end_location_id !== undefined && (typeof body.end_location_id !== "string" || !body.end_location_id)) fail("Titik akhir tidak valid");
  if (body.allow_estimates !== undefined && typeof body.allow_estimates !== "boolean") fail("allow_estimates harus boolean");
  var estimates = body.allow_estimates === true;
  var manualMinutes = body.manual_travel_minutes === undefined ? null : integer(body.manual_travel_minutes, 1, 720, "Cadangan perpindahan");
  if (manualMinutes !== null && !estimates) fail("Cadangan perpindahan memerlukan izin estimasi");
  var must = strings(body.must_visit_ids || [], 15, "Tempat wajib");
  var selectedEvents = strings(body.event_ids || [], 5, "Event");
  var ranked = recommend(destinations, { region: body.region, interests: body.interests || [] });
  var byId = Object.create(null);
  destinations.forEach(function(d) { byId[d.id] = d; });
  var weekday = new Date(visitDate + "T12:00:00Z").getUTCDay();
  var allNodes = destinations.map(function(d) { return d.id; }).concat(["demo-start"]);
  if (allNodes.indexOf(body.start_location_id) < 0 || (body.end_location_id && allNodes.indexOf(body.end_location_id) < 0)) fail("Titik perjalanan tidak dikenal");
  var route = {}, agenda = [], unscheduled = [], warnings = [], used = {}, now = start, from = body.start_location_id, spent = 0;
  travel.filter(function(t) { return t.mode === body.mode; }).forEach(function(t) { route[t.from_id + "|" + t.to_id] = t; });
  function leg(a, b) {
    if (a === b) return { minutes: 0, source: "Lokasi sama", updated_at: null };
    var r = route[a + "|" + b];
    if (r && Number.isInteger(r.minutes) && r.minutes >= 0) return r;
    if (!estimates || !byId[a] || !byId[b] || byId[a].is_demo || byId[b].is_demo || byId[a].region !== byId[b].region) return null;
    return approximateTravel(byId[a], byId[b], body.mode) || (manualMinutes === null ? null :
      { minutes: manualMinutes, source: "Cadangan menit yang kamu isi", updated_at: null });
  }
  function attempt(d, event) {
    if (used[d.id]) return { ok: false, reason: "Destinasi sudah masuk agenda" };
    var approximate = estimates && !d.is_demo;
    var reference = d.planning || {};
    var referenceHours = reference.hours && reference.hours[weekday];
    var open = d.open_time, close = d.close_time;
    var duration = d.duration_minutes;
    var cost = d.cost == null ? null : d.cost;
    var notes = [];
    if ((d.closed_dates || []).indexOf(visitDate) >= 0 || ((!open || !close) && referenceHours === null)) {
      return { ok: false, reason: "Destinasi tutup pada tanggal pilihan" };
    }
    if (!open || !close) {
      if (referenceHours) { open = referenceHours[0]; close = referenceHours[1]; }
      else if (approximate && !event) {
        open = open || body.start_time;
        close = close || body.end_time;
        notes.push("Jam kunjungan usulan. Konfirmasi dengan pengelola.");
      }
    }
    if (!open || !close) return { ok: false, reason: "Jam kunjungan belum tersedia" };
    if (!Number.isInteger(duration) || duration < 1) {
      if (!approximate) return { ok: false, reason: "Durasi kunjungan belum tersedia" };
      if (!event) {
        duration = d.categories.indexOf("alam") >= 0 ? 60 : 45;
        notes.push("Durasi kunjungan perkiraan " + duration + " menit.");
      }
    }
    if (cost === null) {
      if (!approximate || event || budget === 0) return { ok: false, reason: "Biaya aktivitas belum diketahui" };
      notes.push("Tarif perlu dikonfirmasi. Siapkan anggaran tambahan.");
    }
    if (event && event.cost == null) return { ok: false, reason: "Biaya aktivitas belum diketahui" };
    var hop = leg(from, d.id);
    if (!hop) return { ok: false, reason: "Estimasi perpindahan sesuai moda belum tersedia. Isi cadangan menit atau pilih titik awal lain." };
    var arrival = now + hop.minutes, begin = Math.max(arrival, clock(open));
    if (event) {
      if (event.status !== "published" || event.date !== visitDate) return { ok: false, reason: "Event tidak aktif pada tanggal pilihan" };
      begin = clock(event.start_time);
      if (arrival > begin || begin < clock(open)) return { ok: false, reason: "Tidak dapat tiba sebelum event dimulai" };
      duration = clock(event.end_time) - begin;
      if (duration <= 0) return { ok: false, reason: "Waktu event tidak valid" };
      cost += event.cost;
    }
    var finish = begin + duration;
    var back = body.end_location_id ? leg(d.id, body.end_location_id) : { minutes: 0 };
    if (!back) return { ok: false, reason: "Estimasi menuju titik akhir belum tersedia. Isi cadangan menit atau ubah titik akhir." };
    if (finish > clock(close)) return { ok: false, reason: "Waktu kunjungan tidak muat dalam jam buka destinasi" };
    if (finish + back.minutes > end) return { ok: false, reason: "Waktu kunjungan dan perpindahan melebihi jam selesai yang dipilih" };
    var knownCost = cost === null ? 0 : cost;
    if (spent + knownCost > budget) return { ok: false, reason: "Biaya kunjungan melebihi anggaran" };
    if (approximate && d.access_notes) notes.push(d.access_notes);
    var snapshot = Object.assign({}, d);
    delete snapshot.planning;
    agenda.push({
      destination_id: d.id, destination_name: d.name, event_id: event ? event.id : null, event_name: event ? event.name : null,
      start_time: hhmm(begin), end_time: hhmm(finish), arrival_time: hhmm(arrival), waiting_minutes: begin - arrival,
      travel_minutes: hop.minutes, travel_source: hop.source, travel_updated_at: hop.updated_at,
      cost: cost, planning_notes: notes, visit_source: reference.hoursSource || reference.source || null, snapshot: snapshot
    });
    used[d.id] = true;
    from = d.id;
    now = finish;
    spent += knownCost;
    return { ok: true };
  }
  // Fixed-time events first; the heuristic is intentionally conservative, not globally optimal.
  selectedEvents.map(function(id) { return events.find(function(e) { return e.id === id; }) || { id: id, start_time: "23:59" }; }).sort(function(a,b) { return a.start_time.localeCompare(b.start_time); }).forEach(function(e) {
    var d = destinations.find(function(x) { return x.id === e.destination_id && x.status === "published" && (!body.region || x.region.toLowerCase() === String(body.region).toLowerCase()); });
    var r = d ? attempt(d, e) : { ok: false, reason: "Event atau destinasi tidak tersedia" };
    if (!r.ok) unscheduled.push({ event_id: e.id, name: e.name || (d && d.name) || e.id, reason: r.reason });
  });
  must.forEach(function(id) {
    if (used[id]) return;
    var d = ranked.find(function(r) { return r.destination.id === id; });
    var r = d ? attempt(d.destination, null) : { ok: false, reason: "Destinasi wajib tidak tersedia pada wilayah pilihan" };
    if (!r.ok) unscheduled.push({ destination_id: id, name: d ? d.destination.name : id, reason: r.reason });
  });
  var automaticFailures = new Set();
  ranked.forEach(function(r) {
    if (used[r.destination.id]) return;
    var result = attempt(r.destination, null);
    if (!result.ok) automaticFailures.add(result.reason);
  });
  var emptyReasons = agenda.length ? [] : Array.from(automaticFailures).filter(function(reason) {
    return !unscheduled.some(function(item) { return item.reason === reason; });
  });
  if (!ranked.length && !agenda.length) emptyReasons.push("Belum ada destinasi terbit di daerah tujuan.");
  if (unscheduled.length) warnings.push("Sebagian pilihan wajib atau event tidak terakomodasi; coba kurangi pilihan atau ubah batas perjalanan.");
  if (!agenda.length) warnings.push("Belum ada agenda yang memenuhi data dan batas perjalanan.");
  if (agenda.some(function(item) { return item.cost === null; })) warnings.push("Total hanya mencakup tarif yang diketahui. Kecukupan anggaran akhir masih perlu dikonfirmasi.");
  warnings.push("Biaya hanya tiket atau aktivitas yang tercatat; transportasi, konsumsi, dan biaya lain tidak termasuk.");
  warnings.push("Cek rute, jam buka, dan akses pada tanggal kunjungan.");
  var last = agenda.length && body.end_location_id ? leg(from, body.end_location_id) : null;
  return { date: visitDate, mode: body.mode, start_location_id: body.start_location_id, end_location_id: body.end_location_id || null, start_time: body.start_time, end_time: body.end_time, agenda: agenda, total_known_cost: spent, budget: budget, return_travel_minutes: last ? last.minutes : null, return_travel_source: last ? last.source : null, estimated_finish_time: hhmm(now + (last ? last.minutes : 0)), unscheduled: unscheduled, empty_reasons: emptyReasons, status: agenda.length && !unscheduled.length ? "planned" : "partial", warnings: warnings, algorithm: "rule-based-greedy-v1", optimality_guaranteed: false, review_note: "Testimoni adalah pengalaman pengguna, bukan jaminan kondisi atau keamanan." };
}
module.exports = { GREEN: GREEN, RED: RED, integer: integer, date: date, recommend: recommend, review: review, summary: summary, itinerary: itinerary };
