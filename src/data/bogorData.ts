export type Category = 'Semua' | 'Alam' | 'Kuliner' | 'Budaya' | 'Tersembunyi';

export type Mood = 'Tenang' | 'Segar' | 'Teduh' | 'Berisi' | 'Hening' | 'Santai';

export interface Destination {
  id: number;
  title: string;
  area: string;
  category: Exclude<Category, 'Semua'>;
  mood: Mood;
  duration: string;
  durationHours: number;
  price: string;
  description: string;
  detail: string;
  image?: string;
  plateCode?: string;
  photoCredit: string;
  routes: string[];
  transport: string[];
  facilities: string[];
  address: string;
  locationUrl: string;
  coordinates: string;
}

export interface RouteStop {
  step: string;
  markerNumber: number;
  destinationId: number;
  title: string;
  area: string;
  timeWindow: string;
  transitNote: string;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  role: 'start' | 'stop' | 'end';
}

export interface Story {
  id: string;
  indexLabel: string;
  kicker: string;
  readTime: string;
  title: string;
  excerpt: string;
  image?: string;
  pullQuote: string;
  paragraphs: string[];
  relatedDestinationIds: number[];
}

export const CATEGORIES: Category[] = ['Semua', 'Alam', 'Kuliner', 'Budaya', 'Tersembunyi'];

export const MOODS: { label: Mood; hint: string }[] = [
  { label: 'Tenang', hint: 'Jalan pelan di bawah kanopi hijau' },
  { label: 'Segar', hint: 'Udara pagi dan ruang terbuka' },
  { label: 'Teduh', hint: 'Sudut sunyi untuk membaca atau berteduh' },
  { label: 'Berisi', hint: 'Arsip sains dan koleksi bersejarah' },
  { label: 'Hening', hint: 'Ruang kontemplasi sejarah kota' },
  { label: 'Santai', hint: 'Kopi sore dan obrolan tanpa buru-buru' },
];

export const HERO_IMAGE = '/src/assets/images/hero_bogor_rainforest_1797564605503.jpg';

export const FULL_ROUTE_MAPS_URL =
  'https://www.google.com/maps/dir/?api=1&origin=Stasiun+Bogor&destination=Kopi+Nako+Kuntum%2C+Jl.+Raya+Tajur+No.+291%2C+Kota+Bogor&waypoints=Taman+Heulang%2C+Kota+Bogor%7CMuseum+PETA%2C+Bogor%7CKebun+Raya+Bogor';

export const DESTINATIONS: Destination[] = [
  {
    id: 1,
    title: 'Kebun Raya Bogor',
    area: 'Bogor Tengah',
    category: 'Alam',
    mood: 'Tenang',
    duration: '2–3 jam',
    durationHours: 2.5,
    price: 'Rp 16K',
    description: 'Teduh, luas, dan selalu punya sudut baru untuk berjalan pelan.',
    detail:
      'Mulai dari gerbang utama, ikuti jalur kanopi dan sisakan waktu untuk duduk di dekat kolam Victoria. Datang pagi untuk udara paling segar sebelum kabut naik dari permukaan air.',
    image: '/src/assets/images/dest_kebun_raya_1797564605840.jpg',
    photoCredit: 'Foto kurasi · Kawasan Kolam Victoria',
    routes: [
      'Stasiun Bogor → Jalan Ir. H. Juanda → Pintu 1 Kebun Raya',
      'Terminal Baranangsiang → Jalan Pajajaran → Pintu 1',
      'Tol Jagorawi → Exit Bogor → Jalan Pajajaran',
    ],
    transport: ['KRL Commuter Line', 'Angkot 03 / 13', 'Ojek online atau taksi'],
    facilities: ['Toilet umum', 'Musala', 'Pusat informasi', 'Area makan & kios', 'Parkir'],
    address: 'Jl. Ir. H. Juanda No. 13, Paledang, Bogor Tengah, Kota Bogor 16122',
    locationUrl: 'https://www.google.com/maps/place/Kebun+Raya+Bogor/@-6.597629,106.799568,17z/',
    coordinates: '06°35′51″S 106°47′58″E',
  },
  {
    id: 2,
    title: 'Taman Heulang',
    area: 'Tanah Sareal',
    category: 'Alam',
    mood: 'Segar',
    duration: '1–2 jam',
    durationHours: 1.5,
    price: 'Gratis',
    description: 'Ruang hijau kota untuk jogging pagi, duduk teduh, dan jeda yang sederhana.',
    detail:
      'Datang saat pagi ketika jalur jogging belum terlalu ramai. Taman ini cocok untuk mengawali perjalanan kota dengan ritme yang ringan dan udara bersih.',
    image: '/src/assets/images/dest_taman_heulang_1797564606704.jpg',
    photoCredit: 'Foto kurasi · Jalur Pagi Tanah Sareal',
    routes: [
      'Stasiun Bogor → Jalan Kebon Pedes → Jalan Heulang',
      'Kebun Raya → Jalan Pajajaran → Jalan Ahmad Yani → Jalan Heulang',
      'Tol Jagorawi → Exit Bogor → Tanah Sareal → Jalan Heulang',
    ],
    transport: ['Angkot 03 / 07', 'Ojek online atau taksi', 'Sepeda atau jalan kaki dari area sekitar'],
    facilities: ['Jogging track', 'Taman bermain', 'Toilet umum', 'Bangku & area teduh', 'Parkir tepi jalan'],
    address: 'Jl. Heulang, Tanah Sareal, Kota Bogor, Jawa Barat 16161',
    locationUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Heulang+Bogor',
    coordinates: '06°34′41″S 106°47′49″E',
  },
  {
    id: 3,
    title: 'Taman Kencana',
    area: 'Bogor Tengah',
    category: 'Tersembunyi',
    mood: 'Teduh',
    duration: '1 jam',
    durationHours: 1,
    price: 'Gratis',
    description: 'Taman kecil di tengah kota untuk membaca, mengobrol, atau menunggu hujan reda.',
    detail:
      'Sisipkan Taman Kencana di antara agenda pusat kota. Jalurnya singkat, suasananya pelan, dan deretan rumah berarsitektur lama serta kedai di sekitarnya menjadi penutup yang hangat.',
    image: '/src/assets/images/dest_taman_kencana_1797564605737.jpg',
    photoCredit: 'Foto kurasi · Selepas Gerimis Babakan',
    routes: [
      'Stasiun Bogor → Jalan Pajajaran → Jalan Taman Kencana',
      'Kebun Raya → Jalan Pajajaran → Taman Kencana',
      'Tol Jagorawi → Exit Bogor → Jalan Pajajaran → Babakan',
    ],
    transport: ['KRL Commuter Line + jalan kaki', 'Angkot 03 / 13', 'Ojek online atau taksi'],
    facilities: ['Bangku taman', 'Jalur pejalan kaki', 'Ruang hijau', 'Kedai di sekitar taman', 'Parkir tepi jalan'],
    address: 'Jl. Taman Kencana, Babakan, Bogor Tengah, Kota Bogor 16129',
    locationUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Kencana+Bogor',
    coordinates: '06°35′16″S 106°48′11″E',
  },
  {
    id: 4,
    title: 'Museum Zoologi',
    area: 'Bogor Tengah',
    category: 'Budaya',
    mood: 'Berisi',
    duration: '1–2 jam',
    durationHours: 1.5,
    price: 'Rp 16K',
    description: 'Koleksi fauna Nusantara dan jejak sains yang tersimpan di kawasan Kebun Raya.',
    detail:
      'Berdiri sejak 1894, Museum Zoologi menyimpan ratusan spesimen fauna Indonesia termasuk kerangka paus biru ikonik. Jadikan kunjungan ini pasangan yang pas setelah berjalan di Kebun Raya Bogor.',
    image: '/src/assets/images/dest_museum_zoologi_1797564604440.jpg',
    photoCredit: 'Foto kurasi · Beranda Kolonial Paledang',
    routes: [
      'Stasiun Bogor → Jalan Ir. H. Juanda → Pintu 1 Kebun Raya',
      'Kebun Raya Bogor → Jalur dalam menuju Museum Zoologi',
      'Terminal Baranangsiang → Jalan Pajajaran → Jalan Ir. H. Juanda',
    ],
    transport: ['KRL Commuter Line + jalan kaki', 'Angkot 03 / 13', 'Ojek online atau taksi'],
    facilities: ['Ruang pamer fauna', 'Toilet kawasan Kebun Raya', 'Pusat informasi', 'Area istirahat', 'Akses Pintu 1'],
    address: 'Jl. Ir. H. Juanda No. 9, Paledang, Bogor Tengah, Kota Bogor 16122',
    locationUrl: 'https://www.google.com/maps/search/?api=1&query=Museum+Zoologi+Bogor',
    coordinates: '06°36′12″S 106°47′49″E',
  },
  {
    id: 5,
    title: 'Museum PETA',
    area: 'Bogor Tengah',
    category: 'Budaya',
    mood: 'Hening',
    duration: '1 jam',
    durationHours: 1,
    price: 'Rp 5K',
    description: 'Ruang bersejarah yang menyimpan potongan penting perjalanan kota dan kemerdekaan.',
    detail:
      'Menempati bangunan kolonial abad ke-18 yang tenang, museum ini menghadirkan diorama dan arsip Pembela Tanah Air. Kunjungan singkat yang memberi konteks mendalam tentang wajah kota Bogor.',
    plateCode: 'ARSIP PLATE 05 · GEDUNG 1745',
    photoCredit: 'Ilustrasi arsitektur · Fasad Jl. Jend. Sudirman',
    routes: [
      'Stasiun Bogor → Jalan Jenderal Sudirman → Museum PETA',
      'Terminal Baranangsiang → Jalan Pajajaran → Jalan Sudirman',
      'Tol Jagorawi → Exit Bogor → Pusat Kota',
    ],
    transport: ['KRL Commuter Line + ojek/jalan kaki', 'Angkot 03 / 07', 'Taksi atau ojek online'],
    facilities: ['Ruang pamer diorama', 'Toilet', 'Area parkir terbatas', 'Pemandu museum', 'Halaman rindang'],
    address: 'Jl. Jenderal Sudirman No. 35, Bogor Tengah, Kota Bogor 16121',
    locationUrl: 'https://www.google.com/maps/@-6.582809,106.796351,17z',
    coordinates: '06°34′58″S 106°47′46″E',
  },
  {
    id: 6,
    title: 'Kopi Nako',
    area: 'Bogor Timur',
    category: 'Kuliner',
    mood: 'Santai',
    duration: '1–2 jam',
    durationHours: 1.5,
    price: 'Rp 35K',
    description: 'Kopi, cahaya sore menembus kaca, dan obrolan panjang tanpa perlu tergesa.',
    detail:
      'Datang menjelang sore saat cahaya hangat masuk melalui dinding kaca dan bayangan rumpun bambu memanjang. Pesan kopi susu dan temani dengan kudapan hangat selepas hujan.',
    image: '/src/assets/images/dest_kopi_nako_1797564607074.jpg',
    photoCredit: 'Foto kurasi · Paviliun Kaca Kuntum',
    routes: [
      'Stasiun Bogor → Jalan Pajajaran → Tajur → Kopi Nako Kuntum',
      'Kebun Raya → Jalan Pajajaran arah Tajur',
      'Tol Jagorawi → Exit Bogor → Jalan Pajajaran',
    ],
    transport: ['Ojek online atau taksi', 'Angkot arah Tajur', 'Kendaraan pribadi'],
    facilities: ['Toilet bersih', 'Wi-Fi', 'Stopkontak', 'Area parkir luas', 'Ruang indoor & outdoor'],
    address: 'Jl. Raya Tajur No. 291, Bogor Timur, Kota Bogor 16144',
    locationUrl:
      'https://www.google.com/maps/place/Kopi+Nako+Kuntum/@-6.6426179,106.8364629,17z',
    coordinates: '06°38′33″S 106°50′11″E',
  },
];

export const ROUTE_STOPS: RouteStop[] = [
  {
    step: '01',
    markerNumber: 1,
    destinationId: 2,
    title: 'Taman Heulang',
    area: 'Tanah Sareal',
    timeWindow: '07.00 — 08.30',
    transitNote: 'Mulai hari dengan jalan pagi di lintasan batu Taman Heulang sebelum kota ramai.',
    cx: 48,
    cy: 42,
    labelX: 30,
    labelY: 22,
    role: 'start',
  },
  {
    step: '02',
    markerNumber: 2,
    destinationId: 5,
    title: 'Museum PETA',
    area: 'Bogor Tengah',
    timeWindow: '09.00 — 10.15',
    transitNote: 'Sekitar 8 menit berkendara ke selatan menyusuri Jalan Jenderal Sudirman yang teduh.',
    cx: 162,
    cy: 102,
    labelX: 122,
    labelY: 130,
    role: 'stop',
  },
  {
    step: '03',
    markerNumber: 3,
    destinationId: 1,
    title: 'Kebun Raya Bogor',
    area: 'Bogor Tengah',
    timeWindow: '10.30 — 13.30',
    transitNote: 'Masuk dari Pintu 1, susuri Museum Zoologi hingga kolam teratai Victoria.',
    cx: 282,
    cy: 76,
    labelX: 256,
    labelY: 54,
    role: 'stop',
  },
  {
    step: '04',
    markerNumber: 4,
    destinationId: 6,
    title: 'Kopi Nako',
    area: 'Bogor Timur',
    timeWindow: '15.30 — selesai',
    transitNote: 'Tutup perjalanan di sisi timur kota sambil menanti langit senja di paviliun kaca.',
    cx: 382,
    cy: 136,
    labelX: 334,
    labelY: 162,
    role: 'end',
  },
];

export const STORIES: Story[] = [
  {
    id: 'jeda-bogor',
    indexLabel: '01',
    kicker: 'Catatan Kota',
    readTime: '6 menit baca',
    title: 'Kenapa Bogor selalu terasa seperti jeda?',
    excerpt:
      'Tentang pepohonan tua yang menahan terik, bau tanah basah setelah pukul dua siang, dan ritme jalan yang melambat dengan sendirinya.',
    image: '/src/assets/images/dest_kebun_raya_1797564605840.jpg',
    pullQuote:
      'Di kota ini, hujan tidak datang untuk menghentikan langkah—ia hanya mengajak kita duduk sebentar dan memperhatikan suara daun.',
    paragraphs: [
      'Begitu keluar dari peron Stasiun Bogor di pagi hari, hal pertama yang terasa berbeda bukanlah jaraknya dari ibu kota, melainkan suhunya. Ada lapisan udara lembap yang langsung menurunkan tempo langkah siapa saja yang baru turun dari kereta.',
      'Kanopi pohon kenari dan beringin tua di sekitar Kebun Raya bekerja layaknya payung alami yang menjaga kota tetap teduh bahkan di tengah hari. Jalanan melingkar yang mengikuti kontur halaman istana membuat perjalanan kaki terasa mengalir, tanpa garis lurus yang tergesa-gesa.',
      'Menjelang pukul dua atau tiga sore, awan gelap hampir selalu berkumpul di kaki Gunung Salak. Alih-alih menjadi gangguan, gerimis sore menjadi penanda jeda: saat yang tepat untuk menepi ke beranda kedai kopi, memesan minuman hangat, dan membiarkan jadwal sore bergeser dengan ramah.',
    ],
    relatedDestinationIds: [1, 3],
  },
  {
    id: 'menikmati-hujan',
    indexLabel: '02',
    kicker: 'Panduan Lokal',
    readTime: '4 menit baca',
    title: 'Empat cara menikmati hujan di Bogor.',
    excerpt:
      'Alih-alih berteduh tanpa rencana, simpan daftar ruang dalam ruangan, teras teduh, dan sudut hangat untuk menemani gerimis.',
    pullQuote:
      'Hujan paling pas dinikmati dari balik jendela kaca yang berembun atau beranda museum yang hening.',
    paragraphs: [
      'Pertama, siapkan tujuan dalam ruangan sebelum pukul dua siang. Museum Zoologi di dalam kompleks Kebun Raya atau galeri diorama di Museum PETA menawarkan ketenangan tersendiri ketika rintik hujan memukul genteng terakota di atas kepala.',
      'Kedua, bawa payung lipat yang ringan dan alas kaki tahan air. Banyak jalur taman seperti Taman Kencana memiliki perkerasan batu yang justru memantulkan warna hijau dedaunan paling pekat sesaat setelah hujan reda.',
      'Ketiga, pilih tempat duduk yang menghadap ke luar, seperti paviliun kaca di Bogor Timur. Keempat, jangan terburu-buru mengejar jadwal pulang—sering kali cahaya paling lembut di Bogor muncul lima belas menit sebelum matahari terbenam setelah hujan berhenti.',
    ],
    relatedDestinationIds: [4, 5, 6],
  },
  {
    id: 'koridor-rasa',
    indexLabel: '03',
    kicker: 'Catatan Rasa',
    readTime: '5 menit baca',
    title: 'Berjalan pelan dari pagi hijau ke kopi senja.',
    excerpt:
      'Bagaimana merangkai ruang terbuka, arsip sejarah, dan secangkir kopi sore dalam satu garis perjalanan yang tidak melelahkan.',
    pullQuote:
      'Kunci perjalanan satu hari di Bogor bukanlah seberapa banyak titik yang disinggahi, melainkan jeda di antara dua tujuan.',
    paragraphs: [
      'Kesalahan paling umum saat berkunjung ke Bogor adalah mencoba mendatangi terlalu banyak tempat dalam satu hari. Padahal lalu lintas lingkar kota punya ritme tersendiri, terutama di akhir pekan.',
      'Dengan memusatkan pagi hari di sisi utara dan tengah—mulai dari Taman Heulang hingga kawasan Kebun Raya—kamu menghemat energi untuk menikmati setiap tempat secara utuh. Baru di sore hari perjalanan bergeser ke timur menuju Tajur.',
      'Saat sore meredup, secangkir kopi susu dingin maupun seduhan manual hangat menjadi penanda bahwa kota ini paling nikmat dirasakan tanpa daftar target yang kaku.',
    ],
    relatedDestinationIds: [2, 1, 6],
  },
];
