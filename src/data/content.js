export const regions = [
  { id: 'asia', name: 'Asia', number: '01', intro: 'Dari jalur niaga Samudra Hindia hingga kota-kota ilmu di Asia Tengah, peradaban Islam tumbuh dalam keberagaman bahasa dan tradisi.', countryIds: ['indonesia', 'india', 'uzbekistan'], marker: [92, 12] },
  { id: 'eropa', name: 'Eropa', number: '02', intro: 'Jejak Islam di Eropa terentang dari Andalusia hingga Balkan, membentuk ruang perjumpaan budaya, sains, dan seni.', countryIds: ['andalusia', 'bosnia', 'albania'], marker: [18, 38] },
  { id: 'afrika', name: 'Afrika', number: '03', intro: 'Kota-kota Afrika menjadi simpul perdagangan, pendidikan, dan pertukaran gagasan yang menghubungkan Sahara dan Laut Tengah.', countryIds: ['mesir', 'maroko', 'mali'], marker: [-10, 20] },
  { id: 'australia', name: 'Australia', number: '04', intro: 'Komunitas Muslim Australia dibentuk oleh perjalanan lintas samudra, para penjelajah pedalaman, migrasi, dan kehidupan multikultural.', countryIds: ['australia'], marker: [134, -25] },
  { id: 'amerika', name: 'Amerika', number: '05', intro: 'Sejarah Islam di Amerika berlapis: dari Muslim Afrika yang diperbudak hingga komunitas yang tumbuh melalui migrasi dan dakwah.', countryIds: ['amerika-serikat'], marker: [-98, 38] },
]

export const places = {
  indonesia: {
    id: 'indonesia', region: 'asia', name: 'Indonesia', subtitle: 'Kepulauan rempah, persinggahan ilmu, dan tradisi yang berakar.', period: 'Abad ke-13 — kini', coords: [113, -2],
    overview: 'Islam berkembang di kepulauan Nusantara terutama melalui jaringan dagang, ulama, perkawinan, dan pendidikan. Komunitas Muslim tumbuh di pesisir sebelum berkembang menjadi kerajaan serta tradisi lokal yang beragam.',
    heritage: 'Masjid Demak, kompleks makam para wali, pesantren, dan naskah-naskah Melayu memperlihatkan pertemuan arsitektur, pembelajaran, serta budaya setempat.',
    timeline: [
      ['Abad ke-13', 'Samudra Pasai', 'Kesultanan Samudra Pasai di Aceh menjadi salah satu pusat awal Islam di kawasan ini. Mata uang dan batu nisan menjadi bukti penting hubungan politik serta dagang dengan dunia Samudra Hindia.', 'Aceh'],
      ['Abad ke-15–16', 'Jaringan pesisir Jawa', 'Pelabuhan seperti Gresik dan Demak terhubung dengan perdagangan Asia. Penguasa dan pendakwah menyebarkan ajaran melalui jaringan kota, karya budaya, serta lembaga keagamaan.', 'Demak'],
      ['Abad ke-17', 'Aceh dan ilmu Islam', 'Kesultanan Aceh menjadi pusat politik dan intelektual. Ulama seperti Hamzah Fansuri dan Syamsuddin as-Sumatrani berperan dalam perkembangan sastra dan pemikiran Melayu.', 'Banda Aceh'],
      ['Abad ke-18–19', 'Pesantren dan gerakan pembaruan', 'Pesantren menguat sebagai pusat pendidikan. Perjalanan haji memperluas hubungan dengan Makkah dan mendorong pertukaran gagasan keagamaan serta gerakan sosial.', 'Jawa'],
      ['Abad ke-20–kini', 'Masyarakat dan kebangsaan', 'Organisasi pendidikan dan sosial berkembang bersama gerakan kebangsaan. Islam Indonesia kini memiliki ragam tradisi, lembaga pendidikan, seni, dan praktik komunitas.', 'Nusantara'],
    ],
  },
  india: {
    id: 'india', region: 'asia', name: 'India', subtitle: 'Kekaisaran, kota kosmopolitan, dan warisan seni Indo-Islam.', period: 'Abad ke-8 — kini', coords: [78, 22],
    overview: 'Kehadiran Islam di anak benua India berlangsung melalui perdagangan di pesisir, hubungan politik, migrasi, serta aktivitas sufi. Berbagai dinasti dan komunitas membangun kebudayaan Indo-Islam yang majemuk.',
    heritage: 'Qutub Minar, kota tua Delhi, Fatehpur Sikri, dan Taj Mahal mencerminkan tradisi arsitektur yang berkembang lewat pertemuan keahlian lokal dan Persia.',
    timeline: [
      ['Abad ke-8', 'Hubungan pesisir', 'Pedagang Muslim telah berinteraksi dengan pelabuhan di pantai barat dan selatan. Jalur laut menghubungkan komunitas India dengan Arabia dan Teluk Persia.', 'Malabar'],
      ['Abad ke-12–13', 'Kesultanan Delhi', 'Pembentukan Kesultanan Delhi memperluas jaringan politik dan perkotaan di India utara. Delhi tumbuh sebagai pusat pemerintahan dan pembelajaran.', 'Delhi'],
      ['Abad ke-13–16', 'Sufi dan bahasa-bahasa baru', 'Ordo sufi, terutama Chishti, membangun pusat kerohanian yang terbuka bagi banyak lapisan masyarakat. Interaksi bahasa membentuk tradisi Indo-Persia dan perkembangan Urdu.', 'Ajmer'],
      ['Abad ke-16–18', 'Masa Mughal', 'Kekaisaran Mughal mendukung sastra, seni miniatur, taman, dan arsitektur monumental. Kota-kota seperti Agra dan Delhi menjadi pusat kekuasaan serta kebudayaan.', 'Agra'],
      ['Abad ke-19–kini', 'Pendidikan dan kehidupan modern', 'Kolonialisme, gerakan pembaruan, dan kemerdekaan mengubah kehidupan Muslim India. Universitas serta lembaga publik terus menjadi bagian penting dari sejarah komunitas.', 'Aligarh'],
    ],
  },
  uzbekistan: {
    id: 'uzbekistan', region: 'asia', name: 'Uzbekistan', subtitle: 'Persimpangan Jalur Sutra dan warisan ilmu Asia Tengah.', period: 'Abad ke-8 — kini', coords: [64, 41],
    overview: 'Kota-kota oasis di wilayah Uzbekistan modern menjadi bagian penting dari dunia Islam dan Jalur Sutra. Perdagangan, pembelajaran agama, astronomi, kedokteran, dan matematika berkembang dalam jaringan lintas wilayah.',
    heritage: 'Registan di Samarkand, kompleks Poi Kalyan di Bukhara, serta tradisi madrasah menyimpan warisan arsitektur dan pembelajaran yang berlapis.',
    timeline: [
      ['Abad ke-8', 'Islamisasi Transoksiana', 'Kawasan di antara Amu Darya dan Syr Darya terhubung dengan pemerintahan Islam. Kota oasis setempat tetap menjadi ruang pertemuan berbagai bahasa dan kebudayaan.', 'Bukhara'],
      ['Abad ke-9–10', 'Kebangkitan Samanid', 'Dinasti Samanid mendorong kebudayaan Persia-Islam. Bukhara berkembang sebagai pusat ilmu, sementara bahasa Persia Baru menjadi bahasa sastra penting.', 'Bukhara'],
      ['Abad ke-10–11', 'Tradisi ilmiah', 'Para cendekiawan dari kawasan Asia Tengah berkontribusi pada ilmu kedokteran, filsafat, dan matematika. Kota-kota ini terhubung dengan pusat pembelajaran lebih luas.', 'Khwarazm'],
      ['Abad ke-14–15', 'Samarkand era Timuriyah', 'Samarkand menjadi ibu kota kerajaan Timuriyah. Ulugh Beg mendirikan observatorium dan mendukung kajian astronomi serta matematika.', 'Samarkand'],
      ['Abad ke-16–kini', 'Khanat dan pelestarian warisan', 'Khanat Bukhara dan Khiva menjaga jaringan pembelajaran madrasah. Kota bersejarahnya kini menjadi bagian penting warisan budaya kawasan.', 'Khiva'],
    ],
  },
  andalusia: {
    id: 'andalusia', region: 'eropa', name: 'Andalusia', subtitle: 'Al-Andalus: pusat ilmu, sastra, dan seni di Semenanjung Iberia.', period: '711–1492', coords: [-4, 38],
    overview: 'Al-Andalus merujuk pada wilayah Semenanjung Iberia di bawah pemerintahan Muslim dalam berbagai masa. Masyarakat Muslim, Kristen, dan Yahudi berinteraksi dalam situasi yang berubah-ubah, sekaligus berkontribusi pada kehidupan kota dan ilmu.',
    heritage: 'Masjid Agung Córdoba, Alhambra di Granada, dan bangunan bersejarah Sevilla memperlihatkan ragam seni dan teknik arsitektur Andalusia.',
    timeline: [
      ['711', 'Awal pemerintahan Muslim', 'Pasukan Muslim memasuki Semenanjung Iberia. Dalam dekade berikutnya terbentuk pusat-pusat administrasi dan masyarakat baru di kawasan tersebut.', 'Gibraltar'],
      ['756–929', 'Emirat Córdoba', 'Abd al-Rahman I mendirikan emirat independen. Córdoba berkembang menjadi ibu kota dengan masjid, perpustakaan, dan kehidupan urban yang dinamis.', 'Córdoba'],
      ['929–1031', 'Kekhalifahan Córdoba', 'Kota Córdoba mencapai masa penting sebagai pusat pemerintahan dan pembelajaran. Ilmu, kedokteran, filsafat, sastra, dan kerajinan berkembang di lingkungan kota.', 'Córdoba'],
      ['Abad ke-11–13', 'Kerajaan taifa dan dinasti Afrika Utara', 'Setelah kekhalifahan terpecah, kerajaan taifa dan dinasti Almoravid serta Almohad membentuk periode baru. Sevilla menjadi salah satu pusat penting.', 'Sevilla'],
      ['1238–1492', 'Kerajaan Granada', 'Granada menjadi kerajaan Muslim terakhir di Iberia. Istana Alhambra tumbuh sebagai salah satu contoh seni istana yang paling dikenal.', 'Granada'],
    ],
  },
  bosnia: {
    id: 'bosnia', region: 'eropa', name: 'Bosnia dan Herzegovina', subtitle: 'Kota-kota Balkan dan warisan Islam Ottoman yang hidup.', period: 'Abad ke-15 — kini', coords: [18, 44],
    overview: 'Islam mengakar di Bosnia terutama pada masa pemerintahan Ottoman sejak abad ke-15. Tradisi perkotaan dan keagamaan berkembang bersama identitas lokal Bosnia yang khas.',
    heritage: 'Jembatan Tua Mostar, kawasan tua Sarajevo, masjid-masjid bersejarah, dan tradisi kerajinan menggambarkan warisan Ottoman-Balkan.',
    timeline: [
      ['Abad ke-15', 'Bosnia di bawah Ottoman', 'Penaklukan Ottoman membawa perubahan administrasi dan jaringan perkotaan. Komunitas Muslim tumbuh melalui proses sosial yang berlangsung lintas generasi.', 'Sarajevo'],
      ['Abad ke-16', 'Kota dan wakaf', 'Sarajevo berkembang pesat lewat pasar, masjid, jembatan, dan lembaga wakaf. Kota ini menjadi pusat pemerintahan serta perdagangan regional.', 'Sarajevo'],
      ['Abad ke-16', 'Mostar dan Neretva', 'Jembatan batu yang menghubungkan dua sisi Mostar menjadi lambang kota dan keahlian arsitektur masa Ottoman.', 'Mostar'],
      ['1878–1918', 'Masa Austria-Hungaria', 'Perubahan politik membawa transformasi administrasi dan arsitektur. Komunitas Muslim terus mempertahankan lembaga serta praktik sosialnya.', 'Sarajevo'],
      ['Abad ke-20–kini', 'Warisan dan kehidupan beragam', 'Bosnia modern memelihara institusi keagamaan, pendidikan, dan tradisi budaya. Masjid Gazi Husrev-beg tetap menjadi penanda penting Sarajevo.', 'Sarajevo'],
    ],
  },
  albania: {
    id: 'albania', region: 'eropa', name: 'Albania', subtitle: 'Islam di Balkan, berjalin dengan identitas dan sejarah lokal.', period: 'Abad ke-15 — kini', coords: [20, 41],
    overview: 'Islam berkembang di Albania selama berabad-abad pada masa Ottoman, berdampingan dengan komunitas Kristen. Pengalaman sejarah ini membentuk lanskap keagamaan yang beragam dan identitas Albania modern.',
    heritage: 'Masjid Et’hem Bey di Tirana, kota bersejarah Berat dan Gjirokastër, serta tradisi Bektashi menjadi bagian dari khazanah budaya Albania.',
    timeline: [
      ['Abad ke-15', 'Perubahan pada masa Ottoman', 'Wilayah Albania terintegrasi secara bertahap ke dalam pemerintahan Ottoman. Perdagangan dan administrasi menghubungkan kota-kota lokal dengan Balkan yang lebih luas.', 'Berat'],
      ['Abad ke-17–18', 'Kota dan lembaga keagamaan', 'Masjid, tekke, dan pusat sufi berkembang di sejumlah kota. Komunitas Muslim hidup berdampingan dengan masyarakat Kristen dalam lingkungan setempat.', 'Gjirokastër'],
      ['Abad ke-18–19', 'Tradisi Bektashi', 'Tarekat Bektashi memperoleh pengikut di kawasan ini dan menjadi bagian dari sejarah spiritual serta sosial Albania.', 'Krujë'],
      ['1912–1944', 'Kemerdekaan dan perubahan negara', 'Pembentukan negara Albania modern membawa perubahan pada lembaga keagamaan dan pendidikan. Identitas nasional menekankan kehidupan bersama lintas agama.', 'Tirana'],
      ['1945–kini', 'Larangan hingga kebebasan beragama', 'Pemerintahan komunis melarang praktik agama pada 1967. Setelah perubahan politik, komunitas Muslim dan lembaga keagamaan dibangun kembali.', 'Tirana'],
    ],
  },
  mesir: {
    id: 'mesir', region: 'afrika', name: 'Mesir', subtitle: 'Kairo, Al-Azhar, dan pusat ilmu yang melintasi zaman.', period: '640-an — kini', coords: [30, 27],
    overview: 'Mesir menjadi pusat penting dunia Islam sejak penaklukan Arab pada abad ke-7. Posisi di antara Afrika, Asia, dan Mediterania membuatnya berperan besar dalam politik, perdagangan, dan ilmu.',
    heritage: 'Masjid Amr ibn al-As, kompleks Al-Azhar, kota tua Kairo, dan peninggalan era Fatimiyah serta Mamluk mencerminkan lapisan sejarahnya.',
    timeline: [
      ['641', 'Fustat didirikan', 'Pasukan Arab mendirikan Fustat di dekat benteng Babilonia. Permukiman baru ini tumbuh menjadi pusat administrasi dan komunitas Muslim awal di Mesir.', 'Fustat'],
      ['969–970', 'Kairo dan Al-Azhar', 'Dinasti Fatimiyah mendirikan Kairo dan masjid Al-Azhar. Lembaga pendidikan di Al-Azhar kelak berkembang menjadi salah satu pusat pembelajaran Islam yang berpengaruh.', 'Kairo'],
      ['1171–1250', 'Masa Ayyubiyah', 'Salahuddin al-Ayyubi mendirikan pemerintahan Ayyubiyah dan memperkuat lembaga pendidikan Sunni. Benteng Kairo menjadi salah satu penanda periode ini.', 'Kairo'],
      ['1250–1517', 'Kesultanan Mamluk', 'Kairo berkembang sebagai pusat politik, perdagangan, dan arsitektur. Madrasah, rumah sakit, serta kompleks masjid dibangun secara luas.', 'Kairo'],
      ['Abad ke-19–kini', 'Reformasi dan dunia modern', 'Pembaharuan pendidikan dan percetakan membentuk kehidupan modern Mesir. Al-Azhar tetap menjadi institusi penting bagi pembelajaran Islam internasional.', 'Kairo'],
    ],
  },
  maroko: {
    id: 'maroko', region: 'afrika', name: 'Maroko', subtitle: 'Fes, dinasti-dinasti Maghrib, dan ilmu di ujung barat Afrika.', period: 'Abad ke-8 — kini', coords: [-6, 32],
    overview: 'Maroko berkembang sebagai pusat politik dan intelektual Maghrib. Dinasti-dinastinya menghubungkan Afrika Barat, Iberia, dan Mediterania, sementara kota-kota kerajaan menjadi rumah bagi tradisi ilmiah dan seni.',
    heritage: 'Medina Fes, Masjid Koutoubia di Marrakesh, madrasah-madrasah berukir, dan Universitas al-Qarawiyyin mencerminkan kesinambungan pembelajaran.',
    timeline: [
      ['Abad ke-8', 'Idrisiyah dan Fes', 'Dinasti Idrisiyah berperan dalam pembentukan pusat kekuasaan Muslim awal. Fes didirikan dan berkembang sebagai kota perdagangan serta pembelajaran.', 'Fes'],
      ['Abad ke-11–12', 'Almoravid dan Almohad', 'Dinasti Almoravid dan Almohad membangun jaringan kekuasaan luas di Maghrib dan Iberia. Marrakesh menjadi pusat politik dan arsitektur.', 'Marrakesh'],
      ['Abad ke-13–15', 'Dinasti Marinid', 'Penguasa Marinid mendukung madrasah, perpustakaan, dan arsitektur kota. Fes el-Bali menjadi pusat penting pembelajaran agama.', 'Fes'],
      ['Abad ke-16–19', 'Perdagangan lintas Sahara', 'Hubungan Maroko dengan Sahara dan Afrika Barat menguat melalui perdagangan serta diplomasi. Pelabuhan Atlantik juga menghubungkan kawasan dengan dunia yang lebih luas.', 'Marrakesh'],
      ['Abad ke-20–kini', 'Universitas dan warisan hidup', 'Institusi tradisional dan modern hidup berdampingan. Fes, Marrakesh, dan Rabat terus menjaga tradisi keagamaan, kerajinan, serta pendidikan.', 'Rabat'],
    ],
  },
  mali: {
    id: 'mali', region: 'afrika', name: 'Mali', subtitle: 'Timbuktu dan jejaring keilmuan Afrika Barat.', period: 'Abad ke-11 — kini', coords: [-4, 17],
    overview: 'Islam menyebar di Afrika Barat melalui jaringan niaga trans-Sahara dan hubungan para penguasa dengan ulama. Kekaisaran Mali membangun salah satu pusat perdagangan dan pembelajaran terbesar di kawasan Sahel.',
    heritage: 'Masjid Djinguereber, Sankore, manuskrip Timbuktu, serta masjid tanah liat di Djenné memperlihatkan tradisi arsitektur dan ilmu Afrika Barat.',
    timeline: [
      ['Abad ke-11–13', 'Islam dan jalur perdagangan', 'Pedagang Muslim menghubungkan kawasan Sahel dengan Afrika Utara. Kota-kota niaga menjadi tempat pertukaran barang, gagasan, dan pendidikan agama.', 'Gao'],
      ['Abad ke-13', 'Kekaisaran Mali', 'Sundiata Keita mendirikan Kekaisaran Mali. Islam berpengaruh di kalangan penguasa dan pedagang, sementara tradisi lokal tetap berperan dalam kehidupan masyarakat.', 'Niani'],
      ['1324', 'Perjalanan haji Mansa Musa', 'Perjalanan Mansa Musa ke Makkah menggambarkan kekayaan Mali dan menarik perhatian dunia luar. Hubungan diplomatik dan pendidikan meluas sesudahnya.', 'Kairo'],
      ['Abad ke-15–16', 'Timbuktu sebagai pusat ilmu', 'Di bawah Songhai, Timbuktu tumbuh menjadi pusat perdagangan dan pendidikan. Masjid Sankore dan para sarjana menjadi bagian dari jaringan intelektual Afrika.', 'Timbuktu'],
      ['Abad ke-19–kini', 'Naskah dan pelestarian', 'Koleksi manuskrip keluarga menyimpan karya teologi, hukum, astronomi, dan sejarah. Upaya pelestarian membantu menjaga warisan intelektual kawasan.', 'Timbuktu'],
    ],
  },
  australia: {
    id: 'australia', region: 'australia', name: 'Australia', subtitle: 'Jejak para penjelajah, migrasi, dan komunitas Muslim modern.', period: 'Abad ke-19 — kini', coords: [134, -25],
    overview: 'Hubungan Muslim dengan Australia memiliki beberapa lapisan sejarah. Para pelaut Makassar berlayar ke utara Australia jauh sebelum kolonisasi Eropa; pada abad ke-19 para penjelajah berkuda unta dari Asia Selatan dan Afghanistan turut membentuk sejarah pedalaman.',
    heritage: 'Masjid Adelaide tahun 1888, tradisi komunitas cameleer, masjid-masjid kota, dan perkumpulan komunitas menandai perjalanan Muslim Australia.',
    timeline: [
      ['Sebelum abad ke-19', 'Pelayaran Makassar', 'Pelaut Makassar mengunjungi pesisir utara Australia untuk mencari teripang. Pertemuan ini meninggalkan jejak dalam pertukaran ekonomi, bahasa, dan budaya dengan komunitas Aborigin.', 'Arnhem Land'],
      ['1860-an–1900', 'Para cameleer', 'Penjelajah dan penggembala unta dari Afghanistan, India Britania, dan kawasan sekitar bekerja dalam ekspedisi serta pembangunan jalur transportasi pedalaman.', 'Alice Springs'],
      ['1888', 'Masjid Adelaide', 'Masjid di Adelaide dibangun untuk melayani komunitas Muslim dan pekerja cameleer. Masjid ini menjadi salah satu masjid tertua yang masih berdiri di Australia.', 'Adelaide'],
      ['Abad ke-20', 'Migrasi dan komunitas', 'Gelombang migrasi membentuk komunitas Muslim baru dari berbagai negara. Organisasi sosial, sekolah, masjid, dan perkumpulan tumbuh di kota-kota besar.', 'Sydney'],
      ['1970-an–kini', 'Masyarakat multikultural', 'Perubahan kebijakan migrasi memperluas keragaman komunitas. Muslim Australia berpartisipasi di bidang pendidikan, budaya, profesi, dan kehidupan publik.', 'Melbourne'],
    ],
  },
  'amerika-serikat': {
    id: 'amerika-serikat', region: 'amerika', name: 'Amerika Serikat', subtitle: 'Sejarah diaspora Afrika dan komunitas Muslim yang beragam.', period: 'Abad ke-16 — kini', coords: [-98, 39],
    overview: 'Sejarah Muslim di Amerika Serikat dimulai antara lain dengan orang-orang Afrika Muslim yang dibawa secara paksa sebagai budak. Pada masa berikutnya, migrasi dari Timur Tengah, Asia Selatan, Afrika, dan berbagai kawasan membentuk komunitas yang beragam.',
    heritage: 'Masjid Mother di Cedar Rapids, masjid-masjid awal di Dakota Utara, arsip komunitas Afrika-Amerika, serta lembaga kebudayaan lokal menyimpan bagian dari sejarah tersebut.',
    timeline: [
      ['Abad ke-16–19', 'Muslim Afrika yang diperbudak', 'Sebagian orang Afrika yang dipaksa menyeberangi Atlantik adalah Muslim dan tetap menjaga sebagian pengetahuan serta praktik keagamaannya dalam keadaan yang sangat berat.', 'Pesisir Atlantik'],
      ['Awal abad ke-20', 'Masjid dan migrasi awal', 'Komunitas Muslim migran tumbuh di sejumlah kota. Masjid-masjid awal didirikan di kawasan Midwest untuk melayani pekerja dan keluarga imigran.', 'Cedar Rapids'],
      ['1930-an–1960-an', 'Gerakan dan identitas Afrika-Amerika', 'Organisasi Muslim Afrika-Amerika membangun komunitas, pendidikan, dan karya sosial. Pengalaman mereka membentuk salah satu bab penting sejarah Islam di Amerika.', 'Chicago'],
      ['1965–1980-an', 'Migrasi dan pertumbuhan lembaga', 'Perubahan kebijakan imigrasi memperluas kedatangan Muslim dari berbagai negara. Pusat Islam, sekolah, dan perkumpulan berkembang di kota-kota besar.', 'New York'],
      ['1990-an–kini', 'Komunitas lintas generasi', 'Muslim di Amerika beragam dalam latar budaya, bahasa, dan pengalaman. Mereka berkontribusi pada kehidupan sosial, pendidikan, seni, dan kegiatan kemasyarakatan.', 'Dearborn'],
    ],
  },
}

export const regionFor = id => regions.find(region => region.id === id)
export const placesInRegion = region => region.countryIds.map(id => places[id])

// Approximate map coordinates (latitude, longitude) for timeline locations.
export const cityCoordinates = {
  Aceh: [5.55, 95.32], 'Samudra Pasai': [5.19, 97.14], Demak: [-6.89, 110.64], 'Banda Aceh': [5.55, 95.32], Jawa: [-7.25, 110.1], Nusantara: [-2.0, 118.0],
  Malabar: [11.25, 75.78], Delhi: [28.61, 77.21], Ajmer: [26.45, 74.64], Agra: [27.18, 78.01], Aligarh: [27.88, 78.08],
  Bukhara: [39.77, 64.42], Khwarazm: [41.35, 60.8], Samarkand: [39.65, 66.96], Khiva: [41.38, 60.36],
  Gibraltar: [36.14, -5.35], Córdoba: [37.89, -4.78], Sevilla: [37.39, -5.99], Granada: [37.18, -3.59],
  Sarajevo: [43.86, 18.41], Mostar: [43.34, 17.81], Berat: [40.71, 19.95], Gjirokastër: [40.08, 20.14], Krujë: [41.51, 19.79], Tirana: [41.33, 19.82],
  Fustat: [29.97, 31.23], Kairo: [30.04, 31.24], Marrakesh: [31.63, -7.99], Fes: [34.03, -5.0], Rabat: [34.02, -6.84],
  Gao: [16.27, -0.04], Niani: [13.7, -8.6], Timbuktu: [16.77, -3.01],
  'Arnhem Land': [-12.6, 132.8], 'Alice Springs': [-23.7, 133.9], Adelaide: [-34.93, 138.6], Sydney: [-33.87, 151.21], Melbourne: [-37.81, 144.96],
  'Pesisir Atlantik': [37.0, -75.0], 'Cedar Rapids': [41.98, -91.67], Chicago: [41.88, -87.63], 'New York': [40.71, -74.01], Dearborn: [42.32, -83.18],
}
