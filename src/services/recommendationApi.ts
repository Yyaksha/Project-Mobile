// Definisi tipe data untuk rekomendasi
export interface RecommendationData {
  foods: string[];
  exercises: string[];
  tips: string;
}

// Database sederhana untuk rekomendasi
const RECOMMENDATIONS_DB: Record<string, RecommendationData> = {
  UNDERWEIGHT: {
    foods: [
      'Kacang-kacangan dan selai kacang',
      'Alpukat dan minyak zaitun sehat',
      'Daging merah tanpa lemak',
      'Susu full-cream dan yogurt',
      'Nasi, kentang, dan karbohidrat kompleks',
    ],
    exercises: [
      'Latihan kekuatan (angkat beban) fokus repetisi rendah beban berat',
      'Compound movements (Squat, Deadlift, Bench Press)',
      'Kurangi kardio intensitas tinggi berlebihan',
    ],
    tips: 'Fokus pada surplus kalori sehat. Makan lebih sering dengan porsi yang sedikit lebih besar dari biasanya.',
  },
  NORMAL: {
    foods: [
      'Perbanyak sayuran hijau dan buah-buahan',
      'Protein seimbang (ayam, ikan, telur)',
      'Biji-bijian utuh (quinoa, beras merah)',
      'Cukupi kebutuhan air putih harian',
    ],
    exercises: [
      'Kombinasi kardio (jogging, renang) 3x seminggu',
      'Latihan kekuatan ringan untuk menjaga massa otot 2x seminggu',
      'Yoga atau pilates untuk fleksibilitas',
    ],
    tips: 'Pertahankan gaya hidup Anda saat ini. Fokus pada konsistensi pola makan dan aktivitas fisik agar tetap bugar.',
  },
  OVERWEIGHT: {
    foods: [
      'Sayuran berserat tinggi (brokoli, bayam)',
      'Protein tanpa lemak (dada ayam, putih telur)',
      'Kurangi gula, minuman manis, dan makanan olahan',
      'Ganti karbohidrat putih dengan karbohidrat kompleks',
    ],
    exercises: [
      'Kardio intensitas sedang (jalan cepat, bersepeda) minimal 30 menit/hari',
      'HIIT (High-Intensity Interval Training) untuk pembakaran lemak efektif',
      'Latihan beban ringan untuk meningkatkan metabolisme',
    ],
    tips: 'Ciptakan defisit kalori moderat. Jangan diet ekstrem, tapi fokus pada perubahan kebiasaan kecil yang berkelanjutan.',
  },
  OBESE: {
    foods: [
      'Fokus utama pada sayuran non-pati di setiap porsi makan',
      'Hindari total makanan cepat saji dan minuman bergula',
      'Konsumsi protein tinggi untuk menjaga rasa kenyang lebih lama',
      'Minum air putih 30 menit sebelum makan',
    ],
    exercises: [
      'Aktivitas low-impact (berenang, jalan kaki) untuk melindungi sendi',
      'Senam aerobik ringan secara rutin',
      'Tingkatkan aktivitas harian non-olahraga (misal: naik tangga daripada lift)',
    ],
    tips: 'Konsultasikan dengan dokter atau ahli gizi untuk rencana yang aman. Mulai perlahan dan konsisten adalah kunci utama.',
  },
};

// Fungsi simulasi API Call (Asynchronous)
export const fetchRecommendations = async (status: string): Promise<RecommendationData | null> => {
  return new Promise((resolve) => {
    // Simulasi network delay selama 1.5 detik agar terlihat seperti loading dari internet
    setTimeout(() => {
      const key = status.toUpperCase();
      // Jika status tidak dikenali (misal unknown), kembalikan data NORMAL sebagai default
      const data = RECOMMENDATIONS_DB[key] || RECOMMENDATIONS_DB.NORMAL;
      resolve(data);
    }, 1500);
  });
};