import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran IPAS
 * Lingkup Materi: Keanekaragaman Hayati
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 32 butir soal Kurikulum Merdeka (20 PG, 3 PGK, 9 PGK Kategori)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian keanekaragaman hayati sebagai kekayaan makhluk hidup di bumi.',
    indikatorSoal:
      'Disajikan definisi variasi makhluk hidup di suatu wilayah beserta lingkungannya, peserta didik dapat mengidentifikasi istilah keanekaragaman hayati dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menyebutkan tiga tingkatan keanekaragaman hayati.',
    indikatorSoal:
      'Disajikan pertanyaan tentang pengelompokan keanekaragaman hayati, peserta didik dapat menentukan tiga tingkatan utama (gen, jenis, ekosistem).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi keanekaragaman tingkat ekosistem perairan laut.',
    indikatorSoal:
      'Disajikan ilustrasi gambar ekosistem bawah laut yang dihuni koral, penyu, dan ikan karang, peserta didik dapat mengidentifikasi nama ekosistem terumbu karang.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan contoh keanekaragaman hayati tingkat gen dalam satu spesies.',
    indikatorSoal:
      'Disajikan contoh variasi beberapa varietas mangga dengan rasa dan aroma berbeda, peserta didik dapat menentukan tingkatan keanekaragaman gen.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan contoh keanekaragaman hayati tingkat jenis (spesies).',
    indikatorSoal:
      'Disajikan deskripsi kemiripan ciri fisik antara kelapa, aren, pinang, dan lontar, peserta didik dapat menyimpulkan keanekaragaman tingkat jenis.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan faktor alam penyebab tingginya keanekaragaman hayati di Indonesia.',
    indikatorSoal:
      'Disajikan pernyataan Indonesia sebagai negara megabiodiversitas, peserta didik dapat menentukan faktor iklim tropis dan letak geografis yang memengaruhinya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh fauna Indonesia bagian barat (tipe Asiatis).',
    indikatorSoal:
      'Disajikan ilustrasi gambar orangutan di hutan hujan tropis Kalimantan, peserta didik dapat menentukan zona persebaran fauna tipe Asiatis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi garis pembatas wilayah persebaran fauna di Indonesia.',
    indikatorSoal:
      'Disajikan penjelasan pembagian tiga zona fauna di Indonesia, peserta didik dapat menentukan nama Garis Wallace sebagai pemisah zona Asiatis dan Peralihan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali contoh fauna khas Indonesia bagian timur (tipe Australis).',
    indikatorSoal:
      'Disajikan contoh satwa seperti burung cenderawasih, kasuari, dan kanguru pohon, peserta didik dapat mengidentifikasi kelompok fauna tipe Australis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan faktor yang memengaruhi perbedaan persebaran flora di Indonesia.',
    indikatorSoal:
      'Disajikan perbandingan tumbuhan khas wilayah timur (sagu, kayu putih) dan wilayah barat (meranti, rotan), peserta didik dapat menyimpulkan faktor penyebab perbedaan persebarannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian spesies endemik di Indonesia.',
    indikatorSoal:
      'Disajikan definisi makhluk hidup yang hanya hidup secara alami di suatu wilayah tertentu, peserta didik dapat menentukan istilah spesies endemik.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi fauna endemik Indonesia bagian tengah (zona Peralihan).',
    indikatorSoal:
      'Disajikan ilustrasi gambar komodo di savana Pulau Komodo NTT, peserta didik dapat mengidentifikasi zona persebaran fauna Peralihan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi manfaat keanekaragaman hayati sebagai sumber obat-obatan.',
    indikatorSoal:
      'Disajikan contoh pemanfaatan tanaman kunyit, jahe, temulawak, dan daun sirih, peserta didik dapat menentukan kategori manfaat hayati di bidang kesehatan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan manfaat ekologis keanekaragaman hayati hutan bagi lingkungan.',
    indikatorSoal:
      'Disajikan peran pepohonan di hutan selain penghasil kayu dan buah, peserta didik dapat menjelaskan fungsi hutan sebagai penyerap CO2, penghasil oksigen, dan penyimpan air tanah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi aktivitas manusia yang mengancam keanekaragaman hayati laut.',
    indikatorSoal:
      'Disajikan empat pilihan perilaku penangkapan ikan, peserta didik dapat mengidentifikasi tindakan yang merusak kelestarian hayati laut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dampak kerusakan habitat hutan terhadap kelangsungan hidup satwa liar.',
    indikatorSoal:
      'Disajikan kasus penebangan hutan tropis secara liar, peserta didik dapat menganalisis dampaknya terhadap hilangnya habitat dan ancaman kepunahan satwa.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi flora langka endemik Indonesia berdasarkan ciri dan gambarnya.',
    indikatorSoal:
      'Disajikan ilustrasi gambar bunga raksasa merah berbintik di hutan Sumatra beserta ciri baunya, peserta didik dapat mengidentifikasi nama Rafflesia arnoldii.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan metode pelestarian in situ dan ek situ.',
    indikatorSoal:
      'Disajikan deskripsi pelestarian makhluk hidup langka di luar habitat aslinya seperti kebun raya dan kebun binatang, peserta didik dapat menentukan istilah pelestarian ek situ.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi contoh kawasan konservasi in situ di Provinsi Bali.',
    indikatorSoal:
      'Disajikan informasi upaya perlindungan burung jalak bali di habitat aslinya, peserta didik dapat menentukan Taman Nasional Bali Barat sebagai kawasan konservasinya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dampak ketidakseimbangan populasi terhadap rantai makanan ekosistem sawah.',
    indikatorSoal:
      'Disajikan kasus berkurangnya populasi ular akibat perburuan di sawah, peserta didik dapat memprediksi ledakan populasi hama tikus yang merusak padi.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi fungsi ekologis hutan mangrove bagi wilayah pesisir.',
    indikatorSoal:
      'Disajikan ilustrasi gambar ekosistem mangrove beserta tiga pernyataan pilihan ganda kompleks, peserta didik dapat memilih seluruh pernyataan yang benar tentang manfaat mangrove.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan karakteristik fauna tipe Asiatis dan tipe Australis di Indonesia.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang ciri fisik dan wilayah hidup fauna Asiatis serta Australis, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi perilaku pemanfaatan keanekaragaman hayati secara bijak dan berkelanjutan.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai tebang pilih, budidaya toga, dan alat tangkap ikan ramah lingkungan, peserta didik dapat memilih seluruh pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan contoh keanekaragaman hayati tingkat gen, jenis, dan ekosistem.',
    indikatorSoal:
      'Disajikan tiga pernyataan contoh keanekaragaman gen, jenis, dan ekosistem, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi manfaat kegiatan reboisasi dalam menjaga keanekaragaman hayati.',
    indikatorSoal:
      'Disajikan gambar siswa SD menanam bibit pohon di perbukitan beserta tiga pernyataan terkait reboisasi, peserta didik dapat menentukan Benar atau Salah untuk tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi persebaran fauna Indonesia pada zona Asiatis, Peralihan, dan Australis.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang habitat anoa, badak bercula satu, dan fungsi Garis Weber, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi peran keanekaragaman hayati sebagai sumber pangan dan sandang manusia.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai tanaman pangan, serat sandang alami, dan ketergantungan manusia pada alam, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan penerapan kawasan konservasi in situ dan ek situ di Indonesia.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang Taman Nasional, Kebun Raya/Kebun Binatang, dan penangkaran satwa langka, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi dampak aktivitas manusia terhadap kelestarian ekosistem pesisir dan laut.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang sampah plastik di laut, pengambilan karang hidup, dan pelestarian penyu, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis peran produsen, konsumen, dan pengurai dalam menjaga keseimbangan ekosistem.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai peran tumbuhan hijau, dampak kepunahan spesies, dan fungsi dekomposer, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  31: {
    elemen: 'Pemahaman IPAS (Sosial & Wilayah)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi flora endemik bernilai ekonomi dan ekologis di Indonesia.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kayu cendana, anggrek hitam Kalimantan, dan bunga bangkai raksasa, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  32: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat merefleksikan peran aktif pelajar dalam melestarikan keanekaragaman hayati sehari-hari.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai hemat kertas, merawat taman sekolah, dan tanggung jawab konservasi, peserta didik dapat menentukan Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam kehidupan sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (
    t.includes('pelestarian') ||
    t.includes('ancaman') ||
    t.includes('dampak') ||
    t.includes('reboisasi') ||
    t.includes('konservasi') ||
    t.includes('berkelanjutan')
  ) {
    return 'Keterampilan Proses';
  }
  if (
    t.includes('persebaran') ||
    t.includes('asiatis') ||
    t.includes('australis') ||
    t.includes('peralihan') ||
    t.includes('wallace') ||
    t.includes('wilayah') ||
    t.includes('faktor') ||
    t.includes('kearifan')
  ) {
    return 'Pemahaman IPAS (Sosial & Wilayah)';
  }
  return 'Pemahaman IPAS (Sains)';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
