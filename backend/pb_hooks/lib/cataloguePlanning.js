// Planning references checked 2026-12-08. Coordinates are representative points.
// Hours use Sunday (0) through Saturday (6). null means closed for regular visits.
function everyDay(open, close) { return Array(7).fill([open, close]); }
function exceptMonday(open, close) {
  var hours = everyDay(open, close);
  hours[1] = null;
  return hours;
}
var museumCatalogue = "https://repositori.kemendikdasmen.go.id/14163/1/Katalog%20Museum%20Indonesia%20Jilid%201.pdf";
var surabayaPrices = "https://tiketwisata.surabaya.go.id/info/price-list";

module.exports = {
  gstdest00000003: {
    coordinates: [-6.338267, 106.825086], mapSource: "https://sinar.big.go.id/Pencarian/Detail/129379",
    hours: [["09:00", "20:00"], null, ["09:00", "15:00"], ["09:00", "15:00"], ["09:00", "15:00"], ["09:00", "15:00"], ["09:00", "20:00"]],
    admission: 0, source: "https://www.indonesia.travel/id/id/destination/java/jakarta/museum-betawi"
  },
  gstdest00000031: {
    coordinates: [-6.18797, 106.80961], mapSource: "https://mapcarta.com/W121706048",
    hours: exceptMonday("09:00", "15:00"), source: "https://dinaskebudayaan.jakarta.go.id/page/521/1734?from=index"
  },
  gstdest00000032: {
    coordinates: [-6.172333, 106.818944], mapSource: museumCatalogue + "#page=292",
    hours: exceptMonday("09:00", "15:00"), admission: 5000, audience: "Dewasa",
    source: "https://museum.kemenbud.go.id/museum/profile/museum%2B%2Bprasasti"
  },
  gstdest00000033: { coordinates: [-6.09692, 106.95888], mapSource: "https://mapcarta.com/W376177432" },
  gstdest00000005: {
    coordinates: [-6.917914, 107.609448], mapSource: "https://en.wikipedia.org/wiki/Braga_Street"
  },
  gstdest00000034: {
    coordinates: [-6.902333, 107.619972], mapSource: museumCatalogue + "#page=376",
    admission: 0, source: museumCatalogue + "#page=376"
  },
  gstdest00000035: {
    coordinates: [-6.91732, 107.6111], mapSource: "https://mapcarta.com/W1124757470"
  },
  gstdest00000007: {
    coordinates: [-6.983925, 110.410556], mapSource: "https://sinar.big.go.id/Pencarian/Detail/47748",
    hours: everyDay("08:00", "20:00").map(function(pair, day) { return day === 6 ? ["08:00", "22:00"] : pair; }),
    admission: 20000, audience: "Dewasa dan mahasiswa domestik",
    source: "https://www.kai.id/heritage/museum/bangunan-bersejarah-lawang-sewu"
  },
  gstdest00000039: {
    coordinates: [-6.98602, 110.38394], mapSource: "https://mapcarta.com/39810878",
    hours: exceptMonday("08:00", "15:30"), hoursSource: "https://budaya.data.kemdikbud.go.id/lembaga/objek/MS000185",
    admission: 6000, audience: "Dewasa",
    source: "https://jdih.dprd.jatengprov.go.id/content/PERATURAN_DAERAH_2023/Peraturan%20Daerah%20Nomor%2012%20Tahun%202023.pdf#page=941"
  },
  gstdest00000011: {
    coordinates: [-7.806628, 110.364094], mapSource: "https://sinar.big.go.id/Pencarian/Detail/4053",
    hours: exceptMonday("08:30", "14:30"), source: "https://tourism.kratonjogja.id/id-ID/destination/3-kagungan-dalem-kedhaton/"
  },
  gstdest00000042: {
    coordinates: [-7.784666, 110.371132], mapSource: "https://jogjacagar.jogjaprov.go.id/detail/1032/museum-sandi",
    hours: [["09:00", "15:00"], ["08:00", "16:00"], ["08:00", "16:00"], ["08:00", "16:00"], ["08:00", "16:00"], ["08:00", "16:30"], ["09:00", "15:00"]],
    admission: 0, source: "https://wkmdisbuddiy.jogjaprov.go.id/museum/index?id=39"
  },
  gstdest00000044: {
    coordinates: [-7.800951, 110.376148], mapSource: "https://jogjacagar.jogjaprov.go.id/detail/1084/puro-pakualaman",
    hours: [null, ["09:00", "14:30"], ["09:00", "14:30"], ["09:00", "14:30"], ["09:00", "14:30"], ["09:00", "14:30"], ["09:00", "12:00"]],
    source: "https://wkmdisbuddiy.jogjaprov.go.id/museum/index?id=13"
  },
  gstdest00000047: {
    coordinates: [-7.56868, 110.81441], mapSource: "https://mapcarta.com/39810876"
  },
  gstdest00000048: {
    coordinates: [-7.56898, 110.81095], mapSource: "https://id.aroundus.com/p/4549289-museum-keris-nusantara"
  },
  gstdest00000016: {
    coordinates: [-7.24611, 112.7375], mapSource: "https://en.wikipedia.org/wiki/Heroes_Monument"
  },
  gstdest00000049: {
    hours: exceptMonday("08:00", "21:00"), admission: 5000, audience: "Umum",
    source: "https://tiketwisata.surabaya.go.id/destination/museum-pendidikan"
  },
  gstdest00000050: {
    coordinates: [-7.25634, 112.73757], mapSource: "https://mapcarta.com/W358689843",
    admission: 0, source: surabayaPrices
  },
  gstdest00000051: { admission: 5000, audience: "Umum", source: surabayaPrices },
  gstdest00000021: {
    coordinates: [-8.683, 115.267], mapSource: "https://en.wikipedia.org/wiki/Sanur,_Bali"
  },
  gstdest00000053: {
    coordinates: [-8.663167, 115.240389], mapSource: "https://repositori.kemendikdasmen.go.id/26873/1/Katalog%20museum%20NAsional%20Jilid%202.pdf#page=239",
    hours: everyDay("09:00", "16:00"), admission: 0, source: "https://sisparnas.kemenpar.go.id/p/64632"
  },
  gstdest00000022: {
    coordinates: [3.575833, 98.685833], mapSource: "https://cagarbudaya.sumutprov.go.id/cagar-budaya/1/istana-maimun",
    hours: everyDay("08:00", "17:00"), source: "https://medantourism.medan.go.id/destinasi_wisata/public/detail/5"
  },
  gstdest00000056: {
    coordinates: [3.556444, 98.689083], mapSource: museumCatalogue + "#page=64",
    hours: everyDay("09:00", "16:00").map(function(pair, day) { return day === 5 ? ["09:00", "17:00"] : pair; }),
    admission: 25000, source: "https://medantourism.medan.go.id/destinasi_wisata/public/detail/9"
  },
  gstdest00000057: {
    coordinates: [3.568139, 98.696306], mapSource: museumCatalogue + "#page=57"
  },
  gstdest00000058: {
    coordinates: [3.584187, 98.671123], mapSource: "https://cagarbudaya.sumutprov.go.id/cagar-budaya/13/kuil-shri-mariamman"
  },
  gstdest00000025: {
    coordinates: [-0.955278, 100.355833], mapSource: museumCatalogue + "#page=85",
    hours: [["08:00", "16:00"], null, ["07:30", "16:00"], ["07:30", "16:00"], ["07:30", "16:00"], ["07:30", "16:30"], ["08:00", "16:00"]],
    source: "https://budaya.data.kemdikbud.go.id/lembaga/objek/MS000088"
  },
  gstdest00000027: {
    coordinates: [-0.98346, 100.35944], mapSource: "https://mapcarta.com/W166905156",
    hours: everyDay("08:00", "17:00"), admission: 10000, source: "https://sisparnas.kemenpar.go.id/p/56919"
  },
  gstdest00000029: {
    coordinates: [-5.14352, 119.40763], mapSource: "https://www.mypacer.com/parks/278516/anjungan-pantai-losari-makassar",
    hours: everyDay("00:00", "23:59"), admission: 0, source: "https://makassarkota.go.id/destinasi/2"
  },
  gstdest00000030: {
    coordinates: [-5.134583, 119.408639],
    mapSource: "https://repositori.kemendikdasmen.go.id/26873/1/Katalog%20museum%20NAsional%20Jilid%202.pdf#page=397",
    hours: everyDay("09:00", "16:00").map(function(pair, day) { return day === 0 || day === 6 ? ["09:00", "15:00"] : pair; }),
    admission: 5000, source: "https://sisparnas.kemenpar.go.id/p/104366"
  },
  gstdest00000062: { manualTravel: true },
  gstdest00000064: {
    coordinates: [-5.102889, 119.445583],
    mapSource: "https://repositori.kemendikdasmen.go.id/14814/1/Buletin%20Somba%20Opu%20Vol%2017%20No%2020%20Oktober%202014.pdf#page=15"
  }
};
