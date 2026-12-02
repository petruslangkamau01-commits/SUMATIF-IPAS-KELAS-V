import { Question } from '../types';
import imgTerumbuKarang from '../assets/images/terumbu_karang_laut_1796193451812.jpg';
import imgOrangutanKalimantan from '../assets/images/orangutan_hutan_kalimantan_1796193451862.jpg';
import imgKomodoSavana from '../assets/images/komodo_savana_indonesia_1796193452581.jpg';
import imgRafflesiaArnoldii from '../assets/images/bunga_rafflesia_arnoldii_1796193453437.jpg';
import imgHutanMangrove from '../assets/images/hutan_mangrove_pantai_1796193453377.jpg';
import imgMenanamPohon from '../assets/images/siswa_menanam_pohon_1796193454465.jpg';

/**
 * Bank Soal Resmi Tes Sumatif IPAS Kelas 5
 * Lingkup Materi: Keanekaragaman Hayati
 * Komposisi: 20 Pilihan Ganda (PG), 3 Pilihan Ganda Kompleks (PGK - 3 opsi), 9 PGK Kategori (Benar/Salah - 3 pernyataan)
 * Total: 32 Butir Soal (6 di antaranya dilengkapi ilustrasi gambar kontekstual)
 */
export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // BAGIAN A: PILIHAN GANDA (20 SOAL: No. 1 - 20)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Pengertian Keanekaragaman Hayati',
    difficulty: 'Mudah',
    text: 'Berbagai macam variasi atau keberagaman makhluk hidup yang ada di suatu wilayah, baik tumbuhan, hewan, maupun mikroorganisme beserta lingkungannya disebut...',
    options: [
      { id: 'A', text: 'Keanekaragaman hayati (biodiversitas)' },
      { id: 'B', text: 'Pencemaran lingkungan' },
      { id: 'C', text: 'Pertumbuhan penduduk' },
      { id: 'D', text: 'Erosi dan pelapukan batuan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Keanekaragaman hayati (biodiversitas) adalah keseluruhan variasi makhluk hidup di muka bumi, meliputi variasi gen, variasi jenis (spesies), dan variasi ekosistem.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Tingkatan Keanekaragaman Hayati',
    difficulty: 'Mudah',
    text: 'Dalam ilmu pengetahuan alam, keanekaragaman hayati dikelompokkan menjadi tiga tingkatan utama, yaitu keanekaragaman tingkat...',
    options: [
      { id: 'A', text: 'Air, tanah, dan udara' },
      { id: 'B', text: 'Gen, jenis (spesies), dan ekosistem' },
      { id: 'C', text: 'Akar, batang, dan daun' },
      { id: 'D', text: 'Produsen, konsumen, dan cahaya' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tiga tingkatan keanekaragaman hayati adalah keanekaragaman tingkat gen (variasi dalam satu spesies), tingkat jenis/spesies (perbedaan antarspesies), dan tingkat ekosistem.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Keanekaragaman Ekosistem Laut (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgTerumbuKarang,
    imageAlt: 'Ilustrasi ekosistem terumbu karang tropis di perairan Indonesia yang dihuni penyu dan berbagai ikan karang',
    text: 'Perhatikan gambar di atas! Ekosistem bawah laut seperti yang tampak pada gambar memiliki peran sangat penting sebagai tempat hidup, mencari makan, dan berlindung bagi ribuan jenis ikan serta biota laut. Ekosistem tersebut adalah...',
    options: [
      { id: 'A', text: 'Ekosistem padang pasir' },
      { id: 'B', text: 'Ekosistem terumbu karang' },
      { id: 'C', text: 'Ekosistem tundra kutub' },
      { id: 'D', text: 'Ekosistem hutan pinus pegunungan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan ekosistem terumbu karang tropis yang menjadi rumah bagi penyu, ikan badut, ikan karang, dan beragam koral di perairan Indonesia.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Keanekaragaman Tingkat Gen',
    difficulty: 'Sedang',
    text: 'Di kebun buah terdapat tanaman mangga gadung, mangga harum manis, dan mangga manalagi. Meskipun berasal dari satu jenis yang sama, buahnya memiliki rasa, ukuran, dan aroma yang berbeda. Peristiwa ini menunjukkan adanya keanekaragaman hayati tingkat...',
    options: [
      { id: 'A', text: 'Ekosistem' },
      { id: 'B', text: 'Gen' },
      { id: 'C', text: 'Bioma' },
      { id: 'D', text: 'Populasi abiotik' },
    ],
    correctAnswer: 'B',
    explanation:
      'Variasi atau perbedaan ciri yang terjadi pada makhluk hidup dalam satu spesies yang sama (seperti berbagai varietas mangga) disebut keanekaragaman tingkat gen.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Keanekaragaman Tingkat Jenis',
    difficulty: 'Sedang',
    text: 'Kelapa, pohon aren, pohon pinang, dan lontar termasuk tumbuhan yang berbeda jenis (spesies), tetapi memiliki kemiripan ciri fisik seperti batang tidak bercabang dan daun menyirip. Kelompok tumbuhan tersebut merupakan contoh keanekaragaman hayati tingkat...',
    options: [
      { id: 'A', text: 'Gen' },
      { id: 'B', text: 'Jenis (spesies)' },
      { id: 'C', text: 'Iklim' },
      { id: 'D', text: 'Lapisan tanah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Keanekaragaman tingkat jenis (spesies) tampak pada perbedaan antarjenis makhluk hidup yang masih berada dalam satu keluarga/famili yang sama, seperti famili palem-paleman.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Faktor Tingginya Biodiversitas Indonesia',
    difficulty: 'Sedang',
    text: 'Indonesia dikenal sebagai salah satu negara dengan keanekaragaman hayati tertinggi di dunia (megabiodiversitas). Salah satu faktor alam utama yang menyebabkan hal tersebut adalah...',
    options: [
      { id: 'A', text: 'Indonesia beriklim tropis dengan curah hujan dan sinar matahari melimpah sepanjang tahun' },
      { id: 'B', text: 'Indonesia hanya memiliki satu pulau besar tanpa lautan' },
      { id: 'C', text: 'Indonesia mengalami musim salju selama enam bulan setiap tahun' },
      { id: 'D', text: 'Seluruh wilayah Indonesia berupa gurun pasir yang tandus' },
    ],
    correctAnswer: 'A',
    explanation:
      'Letak astronomis di daerah khatulistiwa membuat Indonesia beriklim tropis dengan cahaya matahari dan curah hujan cukup sepanjang tahun, serta bentuk negara kepulauan yang mendukung terbentuknya spesies khas.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Fauna Indonesia Bagian Barat / Asiatis (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgOrangutanKalimantan,
    imageAlt: 'Ilustrasi orangutan bertengger di dahan pohon berlumut di hutan hujan tropis Kalimantan',
    text: 'Perhatikan gambar satwa endemik Indonesia di atas! Hewan tersebut hidup di hutan hujan tropis Sumatra dan Kalimantan serta termasuk ke dalam kelompok fauna Indonesia bagian barat yang bertipe...',
    options: [
      { id: 'A', text: 'Australis' },
      { id: 'B', text: 'Asiatis' },
      { id: 'C', text: 'Peralihan' },
      { id: 'D', text: 'Artik' },
    ],
    correctAnswer: 'B',
    explanation:
      'Orangutan merupakan satwa khas wilayah Indonesia bagian barat (Sumatra dan Kalimantan) yang termasuk zona fauna Asiatis bersama harimau sumatra, gajah, dan badak bercula satu.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Garis Wallace dan Garis Weber',
    difficulty: 'Sukar',
    text: 'Para ilmuwan membagi wilayah persebaran fauna di Indonesia menjadi tiga zona menggunakan dua garis khayal. Garis khayal yang memisahkan wilayah fauna Asiatis (Indonesia Barat) dengan wilayah fauna Peralihan (Indonesia Tengah) adalah...',
    options: [
      { id: 'A', text: 'Garis Khatulistiwa' },
      { id: 'B', text: 'Garis Wallace' },
      { id: 'C', text: 'Garis Bujur Timur' },
      { id: 'D', text: 'Garis Meridian Utama' },
    ],
    correctAnswer: 'B',
    explanation:
      'Garis Wallace memisahkan fauna Indonesia Barat (Asiatis) dengan fauna Indonesia Tengah (Peralihan), sedangkan Garis Weber memisahkan fauna Peralihan dengan fauna Indonesia Timur (Australis).',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Fauna Indonesia Bagian Timur / Australis',
    difficulty: 'Mudah',
    text: 'Burung cenderawasih yang berbulu indah, burung kasuari, dan kanguru pohon merupakan contoh fauna khas Indonesia bagian timur (Papua dan sekitarnya) yang termasuk kelompok fauna tipe...',
    options: [
      { id: 'A', text: 'Asiatis' },
      { id: 'B', text: 'Australis' },
      { id: 'C', text: 'Peralihan' },
      { id: 'D', text: 'Eropa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Fauna tipe Australis berada di bagian timur Indonesia (Papua dan Kepulauan Aru) yang ciri khasnya memiliki banyak burung berbulu indah dan hewan berkantung, seperti cenderawasih, kasuari, dan kanguru pohon.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Persebaran Flora Indonesia',
    difficulty: 'Sedang',
    text: 'Tumbuhan sagu dan kayu putih banyak tumbuh secara alami di wilayah Maluku dan Papua, sedangkan kayu meranti dan rotan banyak ditemukan di hutan hujan Kalimantan dan Sumatra. Hal ini membuktikan bahwa...',
    options: [
      { id: 'A', text: 'Persebaran flora di Indonesia dipengaruhi kondisi iklim, tanah, dan letak wilayahnya' },
      { id: 'B', text: 'Semua tumbuhan di Indonesia hanya bisa hidup di daerah pantai berpasir' },
      { id: 'C', text: 'Tumbuhan di Indonesia Timur tidak membutuhkan air sama sekali' },
      { id: 'D', text: 'Hutan di Kalimantan tidak memiliki tumbuhan berkayu' },
    ],
    correctAnswer: 'A',
    explanation:
      'Persebaran flora di Indonesia berbeda antara wilayah barat dan timur karena dipengaruhi oleh curah hujan, kesuburan tanah, ketinggian tempat, dan sejarah geologi kepulauan.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Pengertian Hewan & Tumbuhan Endemik',
    difficulty: 'Mudah',
    text: 'Makhluk hidup (hewan atau tumbuhan) yang secara alami hanya ditemukan hidup di satu wilayah atau pulau tertentu dan tidak terdapat di belahan dunia lain disebut spesies...',
    options: [
      { id: 'A', text: 'Invasif' },
      { id: 'B', text: 'Endemik' },
      { id: 'C', text: 'Domestik' },
      { id: 'D', text: 'Kosmo' },
    ],
    correctAnswer: 'B',
    explanation:
      'Spesies endemik adalah hewan atau tumbuhan asli yang habitat alaminya terbatas pada daerah tertentu saja, misalnya jalak bali di Bali atau komodo di Nusa Tenggara Timur.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Fauna Endemik Wilayah Peralihan (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgKomodoSavana,
    imageAlt: 'Ilustrasi komodo berjalan di padang savana Pulau Komodo Nusa Tenggara Timur dengan latar pohon lontar',
    text: 'Perhatikan gambar di atas! Reptil purba terbesar di dunia yang hanya hidup secara alami di Taman Nasional Komodo, Nusa Tenggara Timur tersebut termasuk fauna Indonesia bagian tengah atau zona...',
    options: [
      { id: 'A', text: 'Asiatis' },
      { id: 'B', text: 'Peralihan' },
      { id: 'C', text: 'Australis' },
      { id: 'D', text: 'Subtropis' },
    ],
    correctAnswer: 'B',
    explanation:
      'Komodo merupakan satwa endemik Indonesia yang hidup di wilayah Peralihan (Indonesia Tengah: Sulawesi, Maluku, dan Nusa Tenggara) bersama anoa dan babirusa.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Manfaat Keanekaragaman Hayati (Pangan & Obat)',
    difficulty: 'Mudah',
    text: 'Masyarakat Indonesia memanfaatkan kunyit, jahe, temulawak, dan daun sirih sebagai bahan jamu tradisional untuk menjaga kesehatan tubuh. Hal tersebut menunjukkan manfaat keanekaragaman hayati sebagai sumber...',
    options: [
      { id: 'A', text: 'Bahan tambang dan energi fosil' },
      { id: 'B', text: 'Obat-obatan dan kesehatan' },
      { id: 'C', text: 'Bahan bangunan beton' },
      { id: 'D', text: 'Limbah industri rumah tangga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Keanekaragaman tumbuhan berkhasiat obat (tanaman obat keluarga/toga) memberikan manfaat besar sebagai bahan obat-obatan alami dan jamu tradisional.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Manfaat Ekologis Keanekaragaman Hayati',
    difficulty: 'Sedang',
    text: 'Selain menghasilkan buah dan kayu, keberadaan hutan dengan berbagai jenis pepohonan sangat penting bagi keseimbangan lingkungan karena berfungsi untuk...',
    options: [
      { id: 'A', text: 'Menghasilkan gas karbon dioksida dalam jumlah besar' },
      { id: 'B', text: 'Menyerap karbon dioksida, menghasilkan oksigen, dan menyimpan cadangan air tanah' },
      { id: 'C', text: 'Mempercepat terjadinya tanah longsor saat musim hujan' },
      { id: 'D', text: 'Mengurangi kesuburan lapisan humus tanah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Secara ekologis, hutan berfungsi sebagai paru-paru dunia yang menyerap CO2 dan menghasilkan oksigen melalui fotosintesis, sekaligus menahan air hujan agar tidak terjadi banjir dan erosi.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Ancaman terhadap Keanekaragaman Hayati',
    difficulty: 'Mudah',
    text: 'Berikut ini merupakan tindakan manusia yang dapat mengancam kelestarian keanekaragaman hayati di laut adalah...',
    options: [
      { id: 'A', text: 'Menangkap ikan menggunakan bom ikan dan pukat harimau' },
      { id: 'B', text: 'Melakukan transplantasi karang di pesisir pantai' },
      { id: 'C', text: 'Menangkap ikan secukupnya menggunakan pancing tradisional' },
      { id: 'D', text: 'Menetapkan kawasan taman nasional laut yang dilindungi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Penggunaan bom ikan, racun sianida, dan pukat harimau merusak terumbu karang serta membunuh ikan kecil sehingga mengancam keanekaragaman hayati laut.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Dampak Kerusakan Habitat pada Rantai Makanan',
    difficulty: 'Sukar',
    text: 'Apabila kawasan hutan tropis banyak ditebangi secara liar untuk dijadikan lahan kosong, dampak yang paling mungkin terjadi pada ekosistem setempat adalah...',
    options: [
      { id: 'A', text: 'Populasi satwa liar meningkat pesat karena tempat tinggalnya bertambah luas' },
      { id: 'B', text: 'Satwa kehilangan habitat dan sumber makanan sehingga terancam punah atau masuk ke pemukiman warga' },
      { id: 'C', text: 'Kualitas udara menjadi semakin sejuk dan kaya oksigen' },
      { id: 'D', text: 'Terumbu karang di laut menjadi tumbuh lebih subur secara tiba-tiba' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kerusakan hutan menghilangkan tempat tinggal (habitat) dan sumber pangan satwa liar, yang memicu penurunan populasi menuju kepunahan serta konflik antara satwa dan manusia.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Flora Endemik Langka Indonesia (Bergambar)',
    difficulty: 'Sedang',
    imageUrl: imgRafflesiaArnoldii,
    imageAlt: 'Ilustrasi bunga raksasa Rafflesia arnoldii berwarna merah kecokelatan berbintik putih yang mekar di lantai hutan Sumatra',
    text: 'Perhatikan gambar bunga raksasa di atas! Tumbuhan langka khas hutan Sumatra yang mengeluarkan bau menyengat seperti bangkai untuk menarik serangga penyerbuk ini bernama...',
    options: [
      { id: 'A', text: 'Anggrek hitam (Coelogyne pandurata)' },
      { id: 'B', text: 'Padma raksasa (Rafflesia arnoldii)' },
      { id: 'C', text: 'Edelweis jawa (Anaphalis javanica)' },
      { id: 'D', text: 'Kantong semar (Nepenthes)' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan Rafflesia arnoldii (padma raksasa), bunga terbesar di dunia yang merupakan flora endemik langka di hutan Sumatra (terutama Bengkulu).',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Pelestarian In Situ dan Ek Situ',
    difficulty: 'Sedang',
    text: 'Pelestarian tumbuhan dan hewan langka yang dilakukan di luar habitat aslinya, seperti di kebun raya, kebun binatang, atau taman safari, disebut pelestarian...',
    options: [
      { id: 'A', text: 'In situ' },
      { id: 'B', text: 'Ek situ' },
      { id: 'C', text: 'Eksploitasi' },
      { id: 'D', text: 'Reboisasi laut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pelestarian ek situ dilakukan di luar habitat asli (seperti Kebun Raya Bogor, kebun binatang, penangkaran), sedangkan pelestarian in situ dilakukan langsung di habitat aslinya (seperti taman nasional dan cagar alam).',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Kawasan Konservasi In Situ di Indonesia',
    difficulty: 'Sukar',
    text: 'Salah satu contoh kawasan pelestarian in situ di Provinsi Bali yang bertujuan melindungi burung jalak bali (Leucopsar rothschildi) di habitat hutan alaminya adalah...',
    options: [
      { id: 'A', text: 'Taman Nasional Bali Barat' },
      { id: 'B', text: 'Kebun Raya Bogor' },
      { id: 'C', text: 'Taman Nasional Komodo' },
      { id: 'D', text: 'Taman Nasional Lorentz' },
    ],
    correctAnswer: 'A',
    explanation:
      'Taman Nasional Bali Barat merupakan kawasan pelestarian in situ di Pulau Bali yang menjadi habitat alami sekaligus pusat konservasi burung endemik jalak bali.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Ketidakseimbangan Ekosistem akibat Spesies Invasif',
    difficulty: 'Sukar',
    text: 'Di sebuah ekosistem sawah, populasi ular pemakan tikus berkurang drastis akibat perburuan manusia. Dampak lanjutan yang akan dialami oleh petani dan ekosistem sawah tersebut adalah...',
    options: [
      { id: 'A', text: 'Populasi katak menjadi musnah karena tidak ada tikus' },
      { id: 'B', text: 'Populasi tikus meningkat tidak terkendali sehingga merusak tanaman padi' },
      { id: 'C', text: 'Hasil panen padi meningkat dua kali lipat karena sawah lebih aman' },
      { id: 'D', text: 'Populasi burung elang meningkat pesat karena ular berkurang' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ular adalah predator alami tikus dalam rantai makanan sawah. Jika ular punah, tikus berkembang biak cepat tanpa pemangsa sehingga menjadi hama yang merusak tanaman padi.',
  },

  // =========================================================================
  // BAGIAN B: PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: No. 21 - 23)
  // Ketentuan: Kemungkinan > 1 jawaban benar, setiap soal memiliki 3 pilihan jawaban
  // =========================================================================
  {
    id: 21,
    type: 'pgk',
    topic: 'Fungsi Ekosistem Hutan Mangrove (Bergambar)',
    difficulty: 'Sedang',
    imageUrl: imgHutanMangrove,
    imageAlt: 'Ilustrasi ekosistem hutan mangrove di pesisir pantai dengan akar tunjang, ikan kecil, kepiting, dan burung bangau',
    text: 'Perhatikan gambar ekosistem hutan mangrove di pesisir pantai di atas! Pilihlah SEMUA pernyataan yang BENAR mengenai manfaat keanekaragaman hayati pada gambar tersebut! (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Akar pohon mangrove yang rapat membantu menahan ombak laut dan mencegah pengikisan pantai (abrasi)' },
      { id: 'B', text: 'Perairan di sela akar mangrove menjadi tempat berlindung dan berkembang biak bagi ikan kecil, udang, dan kepiting' },
      { id: 'C', text: 'Hutan mangrove sebaiknya ditebang seluruhnya agar gelombang pasang laut masuk lebih cepat ke daratan' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Hutan mangrove berfungsi sebagai benteng alami pencegah abrasi pantai (A benar) serta menjadi habitat penting bagi biota laut seperti ikan, kepiting, dan burung air (B benar). Menebang mangrove justru merusak pesisir (C salah).',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Perbedaan Fauna Asiatis & Australis',
    difficulty: 'Sukar',
    text: 'Indonesia memiliki persebaran fauna yang unik karena terbagi atas zona Asiatis, Peralihan, dan Australis. Manakah dari pernyataan-pernyataan berikut yang bernilai BENAR? (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Fauna tipe Asiatis di Indonesia Barat bercirikan banyak mamalia berukuran besar seperti gajah, harimau, dan badak' },
      { id: 'B', text: 'Burung cenderawasih dan kanguru pohon merupakan hewan asli yang hidup alami di Pulau Jawa dan Sumatra' },
      { id: 'C', text: 'Fauna tipe Australis di Indonesia Timur banyak memiliki burung berbulu warna-warni dan mamalia berkantung' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Fauna Asiatis bercirikan mamalia besar seperti gajah dan harimau (A benar). Fauna Australis di Papua bercirikan burung berbulu indah serta hewan berkantung (C benar). Cenderawasih dan kanguru pohon berasal dari Indonesia Timur, bukan Jawa/Sumatra (B salah).',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Pemanfaatan Keanekaragaman Hayati Berkelanjutan',
    difficulty: 'Sedang',
    text: 'Keanekaragaman hayati memberikan banyak manfaat bagi kehidupan manusia, namun pemanfaatannya harus dilakukan secara bijak dan berkelanjutan. Manakah dari tindakan berikut yang termasuk pemanfaatan sumber daya hayati secara bijak? (Pilihan benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Menerapkan sistem tebang pilih dan menanam kembali bibit pohon setelah menebang kayu hutan' },
      { id: 'B', text: 'Membudidayakan tanaman obat keluarga (toga) dan sayuran di pekarangan rumah atau sekolah' },
      { id: 'C', text: 'Menggunakan jaring dengan ukuran mata jaring standar agar ikan-ikan kecil tetap bisa lolos dan tumbuh dewasa' },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      'Tebang pilih disertai penanaman kembali (A), budidaya tanaman pekarangan (B), serta penggunaan alat tangkap ikan ramah lingkungan (C) semuanya merupakan bentuk pemanfaatan hayati yang lestari dan bijak.',
  },

  // =========================================================================
  // BAGIAN C: PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: No. 24 - 32)
  // Ketentuan: Pilihan Benar/Salah, setiap soal memiliki 3 deskripsi pernyataan
  // =========================================================================
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Tingkat Keanekaragaman Hayati',
    difficulty: 'Sedang',
    text: 'Keanekaragaman hayati terbagi menjadi tingkat gen, tingkat jenis, dan tingkat ekosistem. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Perbedaan warna bunga mawar (merah, putih, dan kuning) pada satu spesies mawar termasuk keanekaragaman tingkat gen.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Perbedaan antara harimau, kucing, dan singa termasuk keanekaragaman tingkat ekosistem karena hidup di laut.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Hutan hujan tropis, padang rumput savana, dan terumbu karang merupakan contoh keanekaragaman tingkat ekosistem.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Variasi warna dalam satu spesies mawar adalah keanekaragaman gen (BENAR).\n2. Harimau, kucing, dan singa berbeda spesies namun satu famili, sehingga termasuk keanekaragaman tingkat jenis, bukan ekosistem (SALAH).\n3. Hutan tropis, savana, dan terumbu karang adalah contoh perbedaan ekosistem (BENAR).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Upaya Pelestarian Alam & Reboisasi (Bergambar)',
    difficulty: 'Mudah',
    imageUrl: imgMenanamPohon,
    imageAlt: 'Ilustrasi siswa SD berseragam merah putih bekerja sama menanam dan menyiram bibit pohon di perbukitan hijau',
    text: 'Perhatikan gambar siswa-siswi SD yang sedang menanam bibit pohon bersama di perbukitan pada gambar di atas! Tentukan kebenaran dari masing-masing pernyataan berikut berdasarkan kegiatan tersebut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kegiatan menanam pohon kembali pada lahan terbuka atau gundul disebut reboisasi dan bermanfaat menjaga keanekaragaman hayati.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Penanaman pohon justru membuat air tanah cepat habis dan meningkatkan risiko tanah longsor.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Merawat tanaman dengan menyiram dan menjaganya hingga tumbuh besar merupakan tanggung jawab bersama demi kelestarian alam.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Menanam pohon di lahan gundul adalah reboisasi yang memulihkan habitat makhluk hidup (BENAR).\n2. Akar pohon justru mengikat tanah untuk mencegah longsor dan membantu menyerap air hujan ke dalam tanah (SALAH).\n3. Menjaga dan merawat tanaman hasil penanaman adalah langkah penting agar pohon tumbuh lestari (BENAR).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Persebaran Fauna Indonesia',
    difficulty: 'Sedang',
    text: 'Indonesia memiliki kekayaan fauna yang tersebar di wilayah Barat (Asiatis), Tengah (Peralihan), dan Timur (Australis). Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Anoa, babirusa, dan burung maleo di Sulawesi merupakan satwa endemik Indonesia bagian tengah (zona Peralihan).',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Badak bercula satu di Taman Nasional Ujung Kulon Banten termasuk fauna tipe Asiatis.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Garis Weber merupakan garis batas yang memisahkan fauna Indonesia Barat dengan fauna Benua Afrika.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Anoa, babirusa, dan maleo adalah fauna endemik Sulawesi pada zona Peralihan (BENAR).\n2. Badak jawa bercula satu di Banten termasuk fauna wilayah barat/Asiatis (BENAR).\n3. Garis Weber memisahkan wilayah Peralihan dan wilayah Australis di Indonesia, bukan dengan Benua Afrika (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Manfaat Keanekaragaman Hayati bagi Manusia',
    difficulty: 'Mudah',
    text: 'Manusia sangat bergantung pada keanekaragaman hayati untuk memenuhi berbagai kebutuhan hidup sehari-hari. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Padi, jagung, sagu, ubi kayu, dan ikan laut merupakan contoh manfaat keanekaragaman hayati sebagai sumber pangan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Serat kapas dan kepompong ulat sutera dimanfaatkan manusia sebagai bahan baku sandang (pakaian).',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika seluruh tumbuhan dan hewan di bumi punah, manusia tetap dapat memproduksi makanan alami tanpa gangguan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Tanaman pangan dan hewan ternak/ikan memenuhi kebutuhan pangan manusia (BENAR).\n2. Kapas dan sutera merupakan serat alami pembuat kain/pakaian (BENAR).\n3. Manusia sangat bergantung pada tumbuhan dan hewan sebagai sumber makanan dan oksigen (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Pelestarian In Situ dan Ek Situ',
    difficulty: 'Sedang',
    text: 'Untuk mencegah kepunahan flora dan fauna langka, pemerintah membangun kawasan pelestarian in situ dan ek situ. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Taman Nasional, Cagar Alam, dan Suaka Margasatwa adalah contoh pelestarian in situ karena melindungi makhluk hidup di habitat aslinya.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kebun Binatang dan Kebun Raya Bogor termasuk contoh pelestarian in situ karena berada di hutan belantara asli.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Penangkaran jalak bali dan taman safari membantu memperbanyak populasi satwa langka di luar habitat aslinya (ek situ).',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Taman Nasional, Cagar Alam, dan Suaka Margasatwa melindungi satwa/tumbuhan di habitat aslinya atau in situ (BENAR).\n2. Kebun Binatang dan Kebun Raya adalah contoh pelestarian ek situ (di luar habitat asli), bukan in situ (SALAH).\n3. Penangkaran dan taman safari adalah upaya ek situ untuk menyelamatkan satwa terancam punah (BENAR).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Pelestarian Ekosistem Perairan & Pantai',
    difficulty: 'Sedang',
    text: 'Wilayah pesisir Indonesia memiliki keanekaragaman hayati laut yang tinggi, termasuk di sekitar pantai Kabupaten Jembrana, Bali. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Membuang sampah plastik ke sungai dan laut dapat membahayakan penyu serta biota laut yang mengiranya sebagai makanan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Mengambil batu karang hidup di laut untuk hiasan akuarium rumah tidak memengaruhi kehidupan ikan karang.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Menjaga kebersihan pantai dan melestarikan penyu yang bertelur membantu mempertahankan keanekaragaman hayati laut.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Sampah plastik di laut sering tertelan penyu dan mencemari ekosistem perairan (BENAR).\n2. Mengambil karang hidup merusak rumah dan tempat mencari makan ikan karang (SALAH).\n3. Konservasi penyu dan pantai bersih mendukung kelestarian hayati pesisir (BENAR).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Keseimbangan Rantai Makanan & Ekosistem',
    difficulty: 'Sukar',
    text: 'Setiap makhluk hidup dalam suatu ekosistem saling terhubung melalui rantai makanan dan jaring-jaring makanan. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Tumbuhan hijau berperan sebagai produsen karena mampu membuat makanan sendiri melalui proses fotosintesis.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jika salah satu jenis makhluk hidup dalam ekosistem punah, makhluk hidup lain tidak akan terpengaruh sama sekali.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Pengurai seperti bakteri dan jamur berperan menguraikan sisa makhluk hidup mati menjadi unsur hara yang menyuburkan tanah.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Tumbuhan hijau adalah produsen utama yang menghasilkan energi bagi makhluk hidup lain (BENAR).\n2. Kepunahan satu spesies akan mengganggu keseimbangan rantai makanan bagi pemangsa maupun mangsanya (SALAH).\n3. Pengurai (dekomposer) mengembalikan nutrisi ke tanah untuk dimanfaatkan kembali oleh tumbuhan (BENAR).',
  },
  {
    id: 31,
    type: 'pgk_kategori',
    topic: 'Flora Endemik & Kearifan Lokal',
    difficulty: 'Sedang',
    text: 'Indonesia kaya akan flora khas yang bernilai budaya, ekonomi, dan ekologis tinggi. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Kayu cendana dari Nusa Tenggara Timur memiliki aroma harum dan dimanfaatkan untuk bahan kerajinan serta minyak wangi.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Anggrek hitam (Coelogyne pandurata) merupakan flora langka khas Kalimantan yang harus dilindungi dari pengambilan liar.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Bunga bangkai raksasa (Amorphophallus titanum) tidak boleh dilestarikan karena tidak memiliki bunga berwarna cerah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kayu cendana adalah flora bernilai tinggi khas wilayah Nusa Tenggara (BENAR).\n2. Anggrek hitam adalah maskot flora Kalimantan Timur yang dilindungi (BENAR).\n3. Semua flora langka endemik, termasuk bunga bangkai, wajib dilestarikan sebagai kekayaan hayati bangsa (SALAH).',
  },
  {
    id: 32,
    type: 'pgk_kategori',
    topic: 'Peran Pelajar dalam Konservasi Hayati',
    difficulty: 'Sukar',
    text: 'Sebagai siswa kelas 5 SDN 1 Airkuning yang peduli terhadap lingkungan, kita dapat ikut menjaga keanekaragaman hayati mulai dari hal sederhana. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Menghemat penggunaan kertas berarti turut mengurangi penebangan pohon di hutan sebagai bahan baku kertas.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Merawat taman sekolah dan tidak menangkap burung liar dengan ketapel membantu menjaga kelestarian satwa sekitar.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pelestarian hewan dan tumbuhan langka hanya merupakan tugas polisi hutan, sedangkan siswa tidak bisa berperan apa pun.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Kertas berasal dari serat kayu pohon; menghemat kertas membantu menyelamatkan hutan (BENAR).\n2. Menanam tanaman di sekolah dan tidak memburu burung menjaga keseimbangan alam sekitar (BENAR).\n3. Pelestarian keanekaragaman hayati adalah tanggung jawab seluruh masyarakat termasuk pelajar (SALAH).',
  },
];
