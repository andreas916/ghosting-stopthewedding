import type { ImageSourcePropType } from 'react-native';

type PhotoLicense = { label: string; url: string };

export type DestinationPhoto = {
  image: ImageSourcePropType;
  source: string;
  credit?: string;
  license?: PhotoLicense;
};

const ccBySa4 = { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const ccBySa3 = { label: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const ccBy4 = { label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' };

export const destinationPhotos: Partial<Record<string, DestinationPhoto>> = {
  gstdest00000001: {
    image: require('../../assets/destinations/gstdest00000001.jpg'),
    source: "https://www.king-adventure.com/wp-content/uploads/2024/02/Monas.jpg",
  },
  gstdest00000003: {
    image: require('../../assets/destinations/gstdest00000003.jpg'),
    source: "https://th.bing.com/th/id/OIP.SQ7MsbSFJVHWy4IO1qi3iAHaE8?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  gstdest00000005: {
    image: require('../../assets/destinations/gstdest00000005.jpg'),
    source: "https://pin.it/2zRUNMl7n",
  },
  gstdest00000007: {
    image: require('../../assets/destinations/gstdest00000007.jpg'),
    source: "https://assets.telkomsel.com/public/2025-02/wisata-lawang-sewu.png?VersionId=h5_Ks_gVfDr.wYynfQM0eJXQl8RCVZcF",
  },
  gstdest00000011: {
    image: require('../../assets/destinations/gstdest00000011.jpg'),
    source: "https://tourism.kratonjogja.id/assets/cms_images/d5707252-5f31-4b04-b33a-ba5f4cf7b233.webp",
  },
  gstdest00000012: {
    image: require('../../assets/destinations/gstdest00000012.jpg'),
    source: "https://imgcdn.harianjogja.com/images/posts/2023/09/06/1147566/kompleks-makam-kotagede-ok.jpg",
  },
  gstdest00000015: {
    image: require('../../assets/destinations/gstdest00000015.jpg'),
    source: "https://penelitianpariwisata.id/wp-content/uploads/2023/01/Kampung-Batik-Laweyan-640x360.jpg",
  },
  gstdest00000016: {
    image: require('../../assets/destinations/gstdest00000016.jpg'),
    source: "https://asset.kompas.com/crops/37vze2OFz7gHlT2PxRa-qEERcKU=/0x0:986x657/1200x800/data/photo/2020/01/13/5e1bed0edcc32.jpg",
  },
  gstdest00000018: {
    image: require('../../assets/destinations/gstdest00000018.jpg'),
    source: "https://tourismforus.com/wp-content/uploads/2026/05/jatim-surabaya-kp-maspatih-1-ina-leisure-edited.jpeg",
  },
  gstdest00000021: {
    image: require('../../assets/destinations/gstdest00000021.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:SunriseBoat.jpg",
    credit: "Wiaskara",
    license: ccBySa4,
  },
  gstdest00000022: {
    image: require('../../assets/destinations/gstdest00000022.jpg'),
    source: "https://batakita.com/wp-content/uploads/2022/12/image.png",
  },
  gstdest00000025: {
    image: require('../../assets/destinations/gstdest00000025.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Museum_Adityawarman.jpg",
    credit: "Rieulraitday",
    license: ccBySa4,
  },
  gstdest00000026: {
    image: require('../../assets/destinations/gstdest00000026.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Sekelumit_sisi_Sitti_Nurbaya.JPG",
    credit: "Rahmat Irfan Denas",
    license: ccBySa3,
  },
  gstdest00000027: {
    image: require('../../assets/destinations/gstdest00000027.jpg'),
    source: "https://asset.kompas.com/crops/IYYPR7pwr4CzXKoGg3uHZUkQWto=/0x13:1361x920/1200x800/data/photo/2024/10/22/6717ad6acc196.jpg",
  },
  gstdest00000029: {
    image: require('../../assets/destinations/gstdest00000029.jpg'),
    source: "https://awsimages.detik.net.id/community/media/visual/2023/12/11/pantai-losari-2_169.jpeg?w=700&q=90",
  },
  gstdest00000030: {
    image: require('../../assets/destinations/gstdest00000030.jpg'),
    source: "https://indonesiakaya.com/wp-content/uploads/2020/10/museum_kota_makassar_1200.jpg",
  },
  gstdest00000031: {
    image: require('../../assets/destinations/gstdest00000031.jpg'),
    source: "https://manual.co.id/wp-content/uploads/2015/05/Museum-Tekstil-Culture_Tn-Abang-13.jpg",
  },
  gstdest00000032: {
    image: require('../../assets/destinations/gstdest00000032.jpg'),
    source: "https://th.bing.com/th/id/OIP.izFMOVamhrSVq6wSxiBb_AHaEx?w=306&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  gstdest00000033: {
    image: require('../../assets/destinations/gstdest00000033.jpg'),
    source: "https://th.bing.com/th/id/OIP.h3CwMXETg5ZME1wsY5n7gQHaEY?w=262&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  gstdest00000034: {
    image: require('../../assets/destinations/gstdest00000034.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Museum_Pos_Indonesia_Bandung.jpg",
    credit: "SunDawn",
    license: ccBySa4,
  },
  gstdest00000035: {
    image: require('../../assets/destinations/gstdest00000035.jpg'),
    source: "https://www.harapanrakyat.com/wp-content/uploads/2025/10/Sejarah-Museum-Mandala-Wangsit-Siliwangi-Bandung.jpg",
  },
  gstdest00000036: {
    image: require('../../assets/destinations/gstdest00000036.jpg'),
    source: "https://jadesta.kemenpar.go.id/desa/kampung_cibunut_berwarna",
  },
  gstdest00000037: {
    image: require('../../assets/destinations/gstdest00000037.jpg'),
    source: "https://mediaini.com/wp-content/uploads/2021/01/kwk-1.jpg",
  },
  gstdest00000038: {
    image: require('../../assets/destinations/gstdest00000038.jpg'),
    source: "https://direktori.semarangkota.go.id/wp-content/uploads/2026/07/1204_092801_1892_inilah.com_.jpeg",
  },
  gstdest00000039: {
    image: require('../../assets/destinations/gstdest00000039.jpg'),
    source: "https://kemuseum.or.id/wp-content/uploads/2020/06/museum-ranggawarsita.jpg",
  },
  gstdest00000040: {
    image: require('../../assets/destinations/gstdest00000040.jpg'),
    source: "https://halosemarang.id/wp-content/uploads/2023/01/d4052ff1-d9f4-4bde-822b-0554c664a8e7.jpg",
  },
  gstdest00000041: {
    image: require('../../assets/destinations/gstdest00000041.jpg'),
    source: "https://assets.pikiran-rakyat.com/crop/28x0:681x342/x/photo/2022/05/05/1128197715.jpg",
  },
  gstdest00000042: {
    image: require('../../assets/destinations/gstdest00000042.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Museum-Sandi.jpg",
    credit: "Museum Sandi",
    license: ccBySa4,
  },
  gstdest00000043: {
    image: require('../../assets/destinations/gstdest00000043.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:TDKGM_02.388_Tempat_Tidur_Ki_Hajar_Dewantara_2.jpg",
    credit: "Muhamad Abdu",
    license: ccBySa3,
  },
  gstdest00000044: {
    image: require('../../assets/destinations/gstdest00000044.jpg'),
    source: "https://campatour.com/wp-content/uploads/2019/12/Puro-Pakualaman-sumber-ig-@thankfulljogja-1.jpg",
  },
  gstdest00000045: {
    image: require('../../assets/destinations/gstdest00000045.jpg'),
    source: "https://www.katolikana.com/wp-content/uploads/2022/10/kampungblangkon.jpg",
  },
  gstdest00000046: {
    image: require('../../assets/destinations/gstdest00000046.jpg'),
    source: "https://cdn0-production-images-kly.akamaized.net/Bz2wCPF0EQLyL5Mnwmi5pYt0yek=/1200x900/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/4450973/original/008188100_1685697599-20230602_121022.jpg",
  },
  gstdest00000047: {
    image: require('../../assets/destinations/gstdest00000047.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Halaman_depan_Museum_Radya_Pustaka_Tahun_2024.jpg",
    credit: "Sekar Jarwo Soekarno",
    license: ccBy4,
  },
  gstdest00000048: {
    image: require('../../assets/destinations/gstdest00000048.jpg'),
    source: "https://asset.kompas.com/crops/ykJfmE-dJOP19kk2_Zd8YeIA6aI=/0x0:592x394/1200x800/data/photo/2022/02/13/6208989c836d3.jpeg",
  },
  gstdest00000049: {
    image: require('../../assets/destinations/gstdest00000049.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Museum_pendidikan_surabaya_01.jpg",
  },
  gstdest00000050: {
    image: require('../../assets/destinations/gstdest00000050.jpg'),
    source: "https://commons.wikimedia.org/wiki/File:Tunjungan_Siola_di_2022.jpg",
    credit: "Marcodengelo11",
    license: ccBySa3,
  },
  gstdest00000051: {
    image: require('../../assets/destinations/gstdest00000051.jpg'),
    source: "https://disbudporapar.surabaya.go.id/storage/cagarbudaya/1654739628_1.jpg",
  },
  gstdest00000052: {
    image: require('../../assets/destinations/gstdest00000052.jpg'),
    source: "https://www.king-adventure.com/wp-content/uploads/2024/01/Desa-Budaya-Kertalangu.jpeg",
  },
  gstdest00000053: {
    image: require('../../assets/destinations/gstdest00000053.jpg'),
    source: "https://asset-2.tstatic.net/travel/foto/bank/images/Museum-Lukisan-Sidik-Jari-2.jpg",
  },
  gstdest00000054: {
    image: require('../../assets/destinations/gstdest00000054.jpg'),
    source: "https://journal.uir.ac.id/public/journals/31/submission_16234_17791_coverImage_en_US.jpg",
  },
  gstdest00000055: {
    image: require('../../assets/destinations/gstdest00000055.jpg'),
    source: "https://balaibudayabali.com/cagar-budaya/pura-maospahit-gerenceng/",
  },
  gstdest00000056: {
    image: require('../../assets/destinations/gstdest00000056.jpg'),
    source: "https://www.indonesia.travel/contentassets/269965bc38494f229dc7dbf8c3969f50/museum-perkebunan-indonesia.jpg",
  },
  gstdest00000057: {
    image: require('../../assets/destinations/gstdest00000057.jpg'),
    source: "https://winnymarlina.com/wp-content/uploads/2015/11/museum-negeri-sumatera-utara.jpg",
  },
  gstdest00000058: {
    image: require('../../assets/destinations/gstdest00000058.jpg'),
    source: "https://www.rumah123.com/seo-cms/assets/Keunikan_Kuil_Shri_Mariamman_c879bf2016/Keunikan_Kuil_Shri_Mariamman_c879bf2016.jpg",
  },
  gstdest00000059: {
    image: require('../../assets/destinations/gstdest00000059.jpg'),
    source: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1531564398/alnel6vkujlmrm47bvet.jpg",
  },
  gstdest00000060: {
    image: require('../../assets/destinations/gstdest00000060.jpg'),
    source: "https://salingkamedia.com/wp-content/uploads/2023/02/Salah-Satu-dari-75-Warisan-Budaya-Sumbar-Rumah-Gadang-Kajang-Padati-Kampung-Adat-Rimbo-Tarok-Pauh-IX-Kota-Padang-Padang.jpg",
  },
  gstdest00000061: {
    image: require('../../assets/destinations/gstdest00000061.jpg'),
    source: "https://rricoid-assets.obs.ap-southeast-4.myhuaweicloud.com/berita/Padang/o/1738474698111-WhatsApp_Image_2025-02-02_at_12.22.19/s8srdcbsafmiwcv.jpeg",
  },
  gstdest00000062: {
    image: require('../../assets/destinations/gstdest00000062.jpg'),
    source: "https://indonesiakaya.com/wp-content/uploads/2020/10/Dermaga_Desa_Wisata_Lakkang-1.jpg",
  },
  gstdest00000063: {
    image: require('../../assets/destinations/gstdest00000063.jpg'),
    source: "https://jadesta.kemenpar.go.id/desa/kampoeng_paropo",
  },
  gstdest00000064: {
    image: require('../../assets/destinations/gstdest00000064.jpg'),
    source: "https://kabarkan.com/wp-content/uploads/2019/09/Screenshot_162.jpg",
  },
};
