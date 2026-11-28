const SKILL_META = {
  memory: { label: 'Memory & Focus', icon: '🔢', color: '#2563eb' },
  recall: { label: 'Active Recall & Comprehension', icon: '📖', color: '#f59e0b' },
  listening: { label: 'Listening & Audio', icon: '🎧', color: '#8b5cf6' },
  speaking: { label: 'Speaking & Social Fluency', icon: '🗣️', color: '#10b981' },
  logic: { label: 'Logic, Math & Text Analysis', icon: '⚡', color: '#ec4899' },
};

const RANK_TIERS = [
  { name: 'Novice Mind', icon: '🌱', minXp: 0 },
  { name: 'Sharp Learner', icon: '⚡', minXp: 150 },
  { name: 'Cognitive Adept', icon: '🔥', minXp: 400 },
  { name: 'Neural Master', icon: '💎', minXp: 800 },
  { name: 'Grandmaster Brain', icon: '👑', minXp: 1500 },
];

const PERSONAS = {
  bro: {
    label: '😎 Tutor Santai (Gaya Bro / Gen-Z)',
    instruction:
      'Gunakan gaya tutor santai, akrab, relate dengan keseharian, mengalir hidup (tidak kaku/robotik seperti buku teks), dan gunakan emoji secara fungsional untuk memperjelas struktur poin. Jangan bertele-tele, langsung tajam ke latihan.',
  },
  socratic: {
    label: '🧠 Socratic Coach (Kritis & Gali Akar Konsep)',
    instruction:
      'Gunakan metode Socratic yang tajam dan intelektual: jangan mudah puas dengan jawaban permukaan. Bedah mekanisme konsep, tanyakan "Mengapa?", "Bagaimana mekanisme kerjanya?", dan uji celah logika atau detail yang terlewat.',
  },
  strict: {
    label: '🎯 Tegas & Presisi Tinggi (High Performance)',
    instruction:
      'Gunakan gaya pelatih intensif berstandar tinggi: lugas, presisi, tanpa basa-basi. Fokus pada akurasi fakta atomic, angka + satuan + konteks lengkap, serta wajibkan perbaikan sebelum lanjut ke ronde berikutnya.',
  },
  mentor: {
    label: '🤝 Mentor Eksekutif (Sistematis & Analitis)',
    instruction:
      'Gunakan bahasa Indonesia/Inggris modern yang anggun, intelektual, dan terstruktur rapi layaknya buku atau modul pengetahuan berbobot tinggi.',
  },
};

// === DIAGNOSTIK KESULITAN BICARA (Dari Referensi asset/latihanbicara/chatgpt1.md) ===
const SPEAKING_DIAGNOSTIC_PROFILES = {
  A: {
    code: 'A',
    title: 'Kondisi A — Paham Pembicaraan, Tapi Bingung Harus Menjawab Apa',
    symptom: 'Kamu mendengar dan memahami perkataan teman, tetapi tidak tahu harus merespons atau menyambung dengan kalimat apa.',
    rootCause: 'Belum terbiasa menggunakan teknik "Tangkap 1 Kata Kunci → Tanggapi → Tanyakan" (Conversation Continuation).',
    recommendedModules: ['conversation-continuation', 'conversation-initiation', 'speaking-simulation'],
    actionTip: 'Jangan cari kalimat hebat. Tangkap 1 kata dari ucapan teman (misal tempat/waktu/kegiatan), lalu ubah jadi pertanyaan singkat.',
  },
  B: {
    code: 'B',
    title: 'Kondisi B — Mendengar Suara, Tapi Sulit Menangkap Inti Pembicaraan',
    symptom: 'Ketika orang lain berbicara agak panjang atau cepat, kamu sulit langsung menangkap poin utamanya.',
    rootCause: 'Kapasitas Active Listening & ekstraksi fakta lisan perlu dilatih agar telinga terbiasa menangkap kata kunci inti.',
    recommendedModules: ['listening-practice', 'recall-percakapan', 'conversation-continuation'],
    actionTip: 'Fokus tangkap 3 hal saja saat orang bicara: Siapa/Apa topiknya, Masalah/Perubahannya, dan Kesimpulannya.',
  },
  C: {
    code: 'C',
    title: 'Kondisi C — Paham Pembicaraan, Tapi Pikiran Kosong / Melompat Saat Bicara',
    symptom: 'Punya banyak ide di kepala atau tiba-tiba blank, sehingga kalimat melompat-lompat dan tidak terstruktur.',
    rootCause: 'Pikiran berjalan lebih cepat daripada ucapan tanpa kerangka penyusun kalimat (butuh pola P-A-C dan P-P-A-K).',
    recommendedModules: ['structured-speaking', 'impromptu-speaking', 'feynman-technique'],
    actionTip: 'Jangan mengejar bicara cepat! Gunakan pola 3 langkah: 1. Pendapat -> 2. Alasan -> 3. Contoh konkret.',
  },
  D: {
    code: 'D',
    title: 'Kondisi D — Punya Ide, Tapi Takut Menyela atau Takut Dianggap Aneh',
    symptom: 'Sebenarnya tahu mau ngomong apa, tapi ragu masuk ke obrolan grup dan terlalu memikirkan penilaian orang lain.',
    rootCause: 'Kurang jam terbang menggunakan kalimat pembuka cepat (Quick Entry) dan simulasi dua arah tanpa beban.',
    recommendedModules: ['conversation-initiation', 'speaking-simulation', 'roleplay-mastery'],
    actionTip: 'Gunakan 6 kalimat "nabrak/nimbrung" pendek (seperti "Terus gimana?", "Lagi bahas apa nih?") tanpa menunggu kalimat sempurna.',
  },
};

// === PROGRAM 14 HARI LATIHAN BICARA & SOSIAL (Dari asset/latihanbicara/chatgpt3.md) ===
const FOURTEEN_DAY_SPEAKING_PLAN = [
  { day: 'Hari 1–2', title: 'Membuat 10 Kalimat Pembuka (Contextual & Question)', moduleId: 'conversation-initiation', level: 'Low' },
  { day: 'Hari 3–4', title: 'Memulai & Nimbrung Percakapan di Situasi Harian', moduleId: 'conversation-initiation', level: 'Medium' },
  { day: 'Hari 5–6', title: 'Berlatih Follow-up Question (1 Jawaban -> 3 Pertanyaan)', moduleId: 'conversation-continuation', level: 'Low' },
  { day: 'Hari 7', title: 'Evaluasi Keruntutan Bicara (Pola P-A-C & P-P-A-K)', moduleId: 'structured-speaking', level: 'Medium' },
  { day: 'Hari 8–9', title: 'Reflective Response (Ulangi Inti Ucapan Lawan Bicara)', moduleId: 'conversation-continuation', level: 'Medium' },
  { day: 'Hari 10–11', title: 'Self-Disclosure (Cerita Pengalaman Sendiri + Lempar Balik)', moduleId: 'conversation-continuation', level: 'Hard' },
  { day: 'Hari 12–13', title: 'Topic Expansion (Kembangkan Topik Kerja -> Pengalaman -> Rencana)', moduleId: 'structured-speaking', level: 'Hard' },
  { day: 'Hari 14', title: 'Simulasi Percakapan 2 Arah Lengkap Tanpa Skrip', moduleId: 'speaking-simulation', level: 'Hard' },
];

// === 19 MODUL GAME UNIK (5 KATEGORI) ===
const DEFAULT_MODULES = [
  // =========================================================================
  // KATEGORI 1: CORE MEMORY & RECALL (4 Game Inti)
  // =========================================================================
  {
    id: 'memory-span',
    category: 'core',
    skill: 'memory',
    title: 'Memory Span Matrix',
    icon: '🔢',
    color: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    tag: 'Working Memory + Web Game',
    description: 'Ingat urutan angka, kata, atau kombinasi audio lalu rekonstruksi secara maju (Forward), pengelompokan (Chunking), atau terbalik (Reverse).',
    webLabType: 'memory',
    topicMode: 'context',
    topicLabel: 'Konteks Kosakata / Tema Memori (Opsional)',
    topicPlaceholder: 'Contoh: Istilah keselamatan kerja HSE, daftar belanja & harga, atau biarkan kosong untuk angka/kata acak...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Tantangan Working Memory berbatas waktu dengan peningkatan beban item & cognitive interference.',
    levelHints: {
      Low: '4–5 item (angka/kata tunggal), urutan maju normal (Forward Span)',
      Medium: '6–7 item, kombinasi kata & angka kontekstual + 1 kalimat transisi pengecoh',
      Hard: '8–10 item padat, urutan terbalik (Reverse Span) atau pemilahan kategori + distraksi',
    },
    levelSpecs: {
      Low: {
        targetLoad: '4 hingga 5 item per ronde (kata benda/angka sederhana yang berkaitan dengan topik).',
        taskRule: 'Urutan Maju Normal (Forward Span) — ulangi persis dari item pertama hingga terakhir.',
        distractor: 'Tanpa pengecoh (fokus pada ketepatan urutan dasar).',
      },
      Medium: {
        targetLoad: '6 hingga 7 item per ronde (kombinasi kata kunci, istilah, dan angka/data).',
        taskRule: 'Urutan Maju atau Pengelompokan (Chunking 3-3) — ulangi sesuai urutan asli beserta angkanya.',
        distractor: 'Sisipkan 1 kalimat transisi singkat sebelum meminta pemain menjawab untuk menguji retensi.',
      },
      Hard: {
        targetLoad: '8 hingga 10 item padat per ronde (kombinasi istilah, angka + satuan, atau konsep).',
        taskRule: 'Urutan Terbalik (Reverse Span) ATAU Penyaringan Kategori (misal: sebutkan dari belakang ke depan, atau pisahkan angka dari kata).',
        distractor: 'Berikan 1 pertanyaan pengecoh singkat (cognitive interference) sebelum pemain menuliskan urutan jawabannya.',
      },
    },
    suggestions: [
      'Angka acak & PIN keamanan berantai',
      'Alat Pelindung Diri (APD) & kode zona HSE',
      'Jadwal keberangkatan pesawat, nomor gate & kota tujuan',
      'Daftar belanjaan, takaran gram & harga barang',
      'Istilah pemrograman Python, AI & struktur data',
    ],
  },
  {
    id: 'story-chain-memory',
    category: 'core',
    skill: 'memory',
    title: 'Story Chain Memory (Rantai Cerita)',
    icon: '🔗',
    color: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    tag: 'Story Chaining + Web Game',
    description:
      'Ubah deretan kata kunci menjadi 1 kalimat berurutan per kata, lalu gabungkan menjadi 1 paragraf cerita utuh yang mengalir dengan sebab-akibat.',
    webLabType: 'story-chain',
    topicMode: 'context',
    topicLabel: 'Situasi / Tema Rantai Cerita (Opsional)',
    topicPlaceholder: 'Contoh: Rutinitas pagi di kamar mandi, belanja di pasar, inspeksi HSE lapangan...',
    defaultInteraction: 'voice',
    uniqueMechanic:
      'Teknik Mnemonic Story Chaining (Link Method): pecah kata kunci → buat 1 kalimat berurutan per kata → gabung jadi 1 paragraf cerita utuh.',
    levelHints: {
      Low: '5 kata kunci 1 situasi harian (misal: sabun - shampo - air - bak mandi - sikat gigi) → 1 kalimat/kata + 1 paragraf utuh',
      Medium: '6–7 kata kunci lintas situasi + 1–2 kata acak tak terduga → wajib pakai transisi sebab-akibat/waktu menjadi 1 paragraf utuh',
      Hard: '8 kata kunci acak/kontras + 1 aturan tantangan (sudut pandang/alur khusus) + uji recall ulang deretan kata tanpa melihat',
    },
    levelSpecs: {
      Low: {
        wordLoad: '5 kata kunci berurutan dalam 1 situasi harian yang akrab (contoh: sabun - shampo - air - bak mandi - sikat gigi).',
        chainRule: 'Langkah A: Buat 1 kalimat berurutan untuk tiap kata (Format: "Kata — Kalimat"). Langkah B: Gabungkan seluruhnya menjadi 1 paragraf cerita utuh yang mengalir.',
        transitionFocus: 'Gunakan kata penghubung alami seperti "Setelah memakai...", "Namun karena...", "Setelah selesai...", dan "Sebelum...".',
      },
      Medium: {
        wordLoad: '6 hingga 7 kata kunci lintas situasi yang menyelipkan 1–2 kata acak tak terduga.',
        chainRule: 'Langkah A: Buat 1 kalimat penghubung sebab-akibat per kata secara berurutan. Langkah B: Rangkai menjadi 1 paragraf utuh yang logis meski ada kata kejutan.',
        transitionFocus: 'Wajib gunakan transisi sebab-akibat & waktu ("Akibatnya...", "Sayangnya...", "Untuk mengatasi itu...", "Akhirnya...").',
      },
      Hard: {
        wordLoad: '8 kata kunci acak & kontras dari berbagai domain tanpa hubungan alami.',
        chainRule: 'Langkah A: Buat 1 kalimat vivid per kata secara berurutan. Langkah B: Satukan menjadi 1 paragraf utuh yang hidup + jawab 1 pertanyaan distraksi lalu recall ulang ke-8 kata tanpa melihat!',
        transitionFocus: 'Gabungkan transisi sebab-akibat, kontras, & aksi konkret yang memaksa imajinasi mengunci urutan kata.',
      },
    },
    suggestions: [
      'Rutinitas pagi di kamar mandi (sabun, shampo, air, bak mandi, sikat gigi)',
      'Persiapan berangkat kerja & perjalanan naik motor/KRL',
      'Memasak sarapan cepat di dapur saat kesiangan',
      'Inspeksi keselamatan kerja HSE & pengecekan alat lapangan',
      'Belanja kebutuhan mingguan di pasar & warung lokal',
    ],
  },
  {
    id: 'story-echo-retell',
    category: 'core',
    skill: 'listening',
    title: 'Story Echo & Retell (Dengar 3× & Ceritakan Ulang)',
    icon: '🎙️',
    color: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    tag: '3× Audio Story + Retell',
    description:
      'Dengarkan 1 paragraf cerita utuh yang dibacakan 3 kali berturut-turut, lalu ceritakan ulang alur dan detailnya secara bebas dengan kalimatmu sendiri.',
    webLabType: 'listening',
    topicMode: 'context',
    topicLabel: 'Tema Cerita Pendek (Opsional)',
    topicPlaceholder: 'Contoh: Rutinitas pagi Andi di kamar mandi, insiden kecil di kantor, perjalanan akhir pekan...',
    defaultInteraction: 'voice',
    uniqueMechanic:
      'Pembacaan 1 paragraf cerita berantai secara penuh sebanyak 3× berturut-turut (jeda "Ulang lagi") → pemain menceritakan ulang bebas dengan kata-kata sendiri.',
    levelHints: {
      Low: '1 paragraf pendek (4–5 kalimat sebab-akibat berurutan) dibacakan 3× → ceritakan ulang inti & urutannya dengan kalimatmu sendiri',
      Medium: '1 paragraf menengah (6–7 kalimat dengan 1–2 kejadian tak terduga/ralat) dibacakan 3× → ceritakan ulang lengkap beserta alasannya',
      Hard: '1 paragraf padat (8–10 kalimat lintas situasi + detail angka/waktu & twist) dibacakan 3× → ceritakan ulang utuh & akurat tanpa terbalik',
    },
    levelSpecs: {
      Low: {
        storyLoad: '1 paragraf pendek terdiri dari 4–5 kalimat sebab-akibat yang jelas dan akrab (seperti contoh: "Pagi hari, Andi mengambil sabun... Setelah memakai sabun... Namun... Setelah selesai... Sebelum berangkat kerja...").',
        retellRule: 'Ceritakan ulang alur cerita dari awal sampai akhir secara bebas dengan kalimatmu sendiri (tidak harus persis kata demi kata, yang penting urutan & maknanya benar).',
        focusCheck: 'Urutan 4–5 kejadian kunci + hubungan sebab-akibat dasarnya.',
      },
      Medium: {
        storyLoad: '1 paragraf menengah berisi 6–7 kalimat dengan 1 masalah tak terduga atau perubahan rencana di tengah cerita.',
        retellRule: 'Ceritakan ulang alur lengkap termasuk masalah yang muncul, penyebabnya, dan solusi akhirnya dengan bahasa sendiri.',
        focusCheck: 'Urutan 6–7 kejadian + detail alasan/perubahan di tengah cerita.',
      },
      Hard: {
        storyLoad: '1 paragraf padat berisi 8–10 kalimat dengan detail waktu/angka, sebab-akibat bertingkat, dan 1 twist di akhir.',
        retellRule: 'Ceritakan ulang seluruh alur cerita secara runtut, lengkap dengan detail angka/waktu dan twist akhirnya tanpa ada yang terlewat atau tertukar.',
        focusCheck: 'Ketepatan urutan kronologis, detail spesifik, serta kejelasan penyampaian lisan.',
      },
    },
    suggestions: [
      'Rutinitas pagi Andi di kamar mandi (sabun, shampo, air, bak mandi, sikat gigi)',
      'Kejadian lucu saat memasak sarapan sebelum berangkat kerja',
      'Perjalanan naik motor/KRL saat hujan mendadak di pagi hari',
      'Kejadian kecil di kantor atau lapangan proyek HSE',
      'Belanja di pasar atau nongkrong santai bareng teman di taman',
    ],
  },
  {
    id: 'active-recall',
    category: 'core',
    skill: 'recall',
    title: 'Active Recall Reader',
    icon: '📖',
    color: 'linear-gradient(135deg, #f59e0b, #f97316)',
    tag: 'Zero Info Loss + Web Lab',
    description: 'Baca paragraf non-fiksi berbobot tinggi, kunci bacaan, lalu jelaskan kembali seluruh konsep, mekanisme sebab-akibat, dan datanya.',
    webLabType: 'recall',
    topicMode: 'topic',
    topicLabel: 'Topik Bacaan yang Ingin Dipelajari',
    topicPlaceholder: 'Contoh: Bagaimana otak membentuk mielin saat latihan intensif, atau cara kerja inflasi...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Uji tarik-paksa memori jangka panjang (Testing Effect) dari bacaan padat tanpa melihat teks.',
    levelHints: {
      Low: '1 paragraf (4–5 kalimat), 4 fakta/konsep inti jelas',
      Medium: '1–2 paragraf (6–7 kalimat), mekanisme sebab-akibat, analogi & data',
      Hard: '2 paragraf padat (8–10 kalimat), definisi presisi, mekanisme, angka+satuan+konteks & batasan',
    },
    levelSpecs: {
      Low: {
        length: '1 paragraf utuh dan mengalir (4–5 kalimat).',
        depth: 'Memuat minimal 4 fakta/konsep inti yang jelas (Definisi dasar, Alasan utama, dan 1 Contoh sederhana).',
        passingCriteria: 'Pemain mampu menjelaskan kembali minimal 3 dari 4 konsep inti dengan bahasanya sendiri.',
      },
      Medium: {
        length: '1–2 paragraf naratif yang padat wawasan (6–7 kalimat).',
        depth: 'Memuat 5–6 informasi penting: Definisi, Mekanisme Kerja (sebab-akibat), 1 Studi Kasus/Analogi, dan 1 Angka/Data beserta konteksnya.',
        passingCriteria: 'Pemain mampu menjelaskan alur sebab-akibat dan detail kasus tanpa mengubah makna asli.',
      },
      Hard: {
        length: '2 paragraf komprehensif berstandar buku non-fiksi tinggi (8–10 kalimat).',
        depth: 'Memuat 7+ poin atomic: Definisi Presisi, Mekanisme Teknis/Psikologis, Data/Angka + Satuan + Konteks, Studi Kasus Riil, Batasan/Pengecualian, dan Dampak Jangka Panjang.',
        passingCriteria: 'Zero Information Loss pada konsep inti: pemain dituntut menangkap mekanisme, angka/konteks, serta batasan/pengecualiannya.',
      },
    },
    suggestions: [
      'Bagaimana otak membentuk kebiasaan baru (Neuroplasticity & Mielinisasi)',
      'Mekanisme kerja inflasi, suku bunga bank sentral, dan daya beli',
      'Mengapa tidur dalam (deep sleep) membersihkan racun metabolik otak',
      'Prinsip Swiss Cheese Model dalam pencegahan kecelakaan kerja HSE',
      'Cara kerja Large Language Models (LLM) memprediksi token kata',
    ],
  },
  {
    id: 'listening-practice',
    category: 'core',
    skill: 'listening',
    title: 'Listening Practice (Fakta Lisan)',
    icon: '🎧',
    color: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    tag: 'Audio TTS Lab + AI Voice',
    description: 'Dengarkan penjelasan lisan atau briefing satu kali, lalu ekstrak fakta atomic beserta detail angka, waktu, dan syaratnya.',
    webLabType: 'listening',
    topicMode: 'topic',
    topicLabel: 'Konteks Briefing / Penjelasan Audio',
    topicPlaceholder: 'Contoh: Briefing keselamatan pagi di proyek, pengumuman bandara, atau laporan riset...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Ekstraksi fakta eksplisit dari monolog audio termasuk mendeteksi ralat/koreksi informasi dari pembicara.',
    levelHints: {
      Low: 'Monolog singkat & lugas (4–5 kalimat), ekstrak 3 fakta eksplisit',
      Medium: 'Monolog natural (6–7 kalimat) dengan detail waktu, angka+satuan, & alasan',
      Hard: 'Briefing padat (8–10 kalimat) dengan ralat informasi di tengah kalimat & syarat pengecualian',
    },
    levelSpecs: {
      Low: {
        audioStyle: 'Monolog pendek (4–5 kalimat) dengan struktur lugas dan tempo bicara santai.',
        density: 'Terdapat 3 fakta utama yang eksplisit dan mudah dibedakan.',
        challenge: 'Tangkap 3 informasi utama secara tepat tanpa tertukar.',
      },
      Medium: {
        audioStyle: 'Monolog informatif (6–7 kalimat) dengan tempo natural.',
        density: 'Memuat angka + satuan + konteks, alasan perubahan, serta urutan kejadian.',
        challenge: 'Tuliskan 3–4 informasi terpenting lengkap dengan detail angka/waktu/alasannya.',
      },
      Hard: {
        audioStyle: 'Briefing/penjelasan padat (8–10 kalimat) dengan beberapa klausa kompleks dan koreksi/ralat informasi di tengah kalimat.',
        density: 'Memuat data spesifik, syarat/kondisi ("kecuali jika..."), dan perbandingan A vs B.',
        challenge: 'Ekstrak minimal 4–5 fakta atomic secara presisi tanpa terjebak informasi awal yang sudah diralat oleh pembicara.',
      },
    },
    suggestions: [
      'Briefing pagi HSE tentang perubahan jalur evakuasi & izin kerja panas',
      'Pengumuman perubahan gate, jam boarding & kuota bagasi penerbangan',
      'Laporan eksperimen fokus pagi & dampaknya pada kelelahan mental',
      'Instruksi darurat rilis patch aplikasi dari CTO ke tim engineering',
      'Penjelasan dokter tentang protokol hidrasi dan ritme sirkadian',
    ],
  },
  {
    id: 'recall-percakapan',
    category: 'core',
    skill: 'listening',
    title: 'Recall Percakapan (Dialog 2 Orang)',
    icon: '💬',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    tag: 'Multi-Voice Dialog Lab',
    description: 'Simak percakapan antara 2 tokoh (suara pria & wanita), lalu ceritakan ulang masalah awal, perubahan rencana, angka, dan keputusan akhirnya.',
    webLabType: 'dialogue',
    topicMode: 'scenario',
    topicLabel: 'Situasi Percakapan 2 Orang',
    topicPlaceholder: 'Contoh: Negosiasi perubahan jadwal proyek, koordinasi vendor acara, atau rencana perjalanan...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Melacak dinamika 2 pembicara: siapa mengusulkan apa, opsi mana yang ditolak, dan pembagian tugas akhir.',
    levelHints: {
      Low: 'Dialog 2 orang (5–6 baris), 1 kendala ringan & 1 keputusan akhir',
      Medium: 'Dialog 8–10 baris, ada perubahan rencana, alasan tiap tokoh, & detail waktu',
      Hard: 'Dialog 12–14 baris, negosiasi multi-syarat, biaya/angka, opsi batal, & pembagian PIC',
    },
    levelSpecs: {
      Low: {
        dialogueLength: '5–6 baris percakapan antara 2 karakter.',
        complexity: 'Alur kronologis lurus: 1 topik bahasan, 1 kendala ringan, dan 1 kesepakatan akhir.',
        recallTarget: 'Sebutkan siapa yang bicara, apa masalah awalnya, dan apa keputusan akhirnya.',
      },
      Medium: {
        dialogueLength: '8–10 baris percakapan dinamis antara 2 karakter.',
        complexity: 'Ada perubahan rencana di tengah dialog (misal: ganti jam/tempat/strategi), lengkap dengan alasan masing-masing.',
        recallTarget: 'Ceritakan kembali kronologi perubahan rencana, alasan tiap tokoh, detail waktu/angka, dan kesepakatan final.',
      },
      Hard: {
        dialogueLength: '12–14 baris percakapan intensif (negosiasi/rapat koordinasi).',
        complexity: 'Memuat beberapa angka/biaya/jam, syarat bersyarat ("jika X maka Y"), pendapat yang sempat ditolak, dan pembagian tugas akhir.',
        recallTarget: 'Rekonstruksi secara utuh: posisi awal tiap tokoh, angka & syarat yang disepakati, opsi yang dibatalkan, serta tugas spesifik masing-masing orang.',
      },
    },
    suggestions: [
      'Diskusi perubahan jadwal meeting & redistribusi tugas tim produk',
      'Negosiasi ruang lingkup fitur aplikasi dan tenggat waktu dengan klien',
      'Koordinasi mendadak lonjakan peserta workshop, sewa ballroom & katering',
      'Inspeksi lapangan antara petugas HSE dan supervisor kontraktor',
      'Perubahan lokasi dan jam ketemuan akhir pekan karena renovasi kafe',
    ],
  },

  // =========================================================================
  // KATEGORI 2: LATIHAN BICARA & SOSIAL (4 Game dari asset/latihanbicara)
  // =========================================================================
  {
    id: 'structured-speaking',
    category: 'social',
    skill: 'speaking',
    title: 'Structured Speaking (P-A-C & P-P-A-K)',
    icon: '🎯',
    color: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
    tag: 'Anti-Blank & Runtut',
    description: 'Atasi pikiran yang melompat-lompat atau tiba-tiba kosong saat bicara dengan kerangka P-A-C (3 langkah) dan P-P-A-K (4 langkah).',
    webLabType: 'social',
    topicMode: 'topic',
    topicLabel: 'Topik Pendapat / Penjelasan Kerja yang Ingin Disusun',
    topicPlaceholder: 'Contoh: Mengapa penggunaan APD safety helmet wajib di area kerja, atau kenapa saya belajar Python & AI...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Melatih struktur berpikir sebelum kelancaran bicara: 1 ide per bagian agar kalimat tidak melompat-lompat.',
    levelHints: {
      Low: 'Pola 3 Langkah (Pendapat → Alasan → Contoh) untuk cerita & opini harian',
      Medium: 'Pola 4 Langkah P-P-A-K (Poin Utama → Penjelasan → Alasan/Contoh → Kesimpulan)',
      Hard: 'P-P-A-K Teknis/Profesional (HSE, Proyek, Teknologi) + Pertanyaan Uji Spontan',
    },
    levelSpecs: {
      Low: {
        framework: 'Pola 3 Langkah Sederhana (P-A-C): (1) Pendapat ("Menurut saya...") → (2) Alasan ("Karena...") → (3) Contoh ("Misalnya...").',
        targetFocus: 'Menyampaikan 1 ide utuh dengan tenang tanpa mengejar kalimat yang rumit atau sempurna.',
        evaluationFocus: 'Apakah ketiga bagian (Pendapat, Alasan, Contoh) hadir secara berurutan dan tidak melompat-lompat.',
      },
      Medium: {
        framework: 'Pola 4 Struktur P-P-A-K: (1) Poin Utama → (2) Penjelasan → (3) Alasan atau Contoh Konkret → (4) Kesimpulan.',
        targetFocus: 'Menjelaskan sesuatu di lingkungan kerja atau diskusi sehari-hari secara runtut dari kalimat pembuka hingga pengunci.',
        evaluationFocus: 'Kejelasan transisi antar 4 bagian P-P-A-K dan ketepatan contoh yang mendukung poin utama.',
      },
      Hard: {
        framework: 'Pola P-P-A-K Eksekutif / Lapangan + Sanggahan Spontan: Sampaikan penjelasan 4 struktur secara padat, lalu langsung jawab 1 pertanyaan interupsi/uji kasus.',
        targetFocus: 'Tetap runtut dan tenang meskipun ditanya mendadak di tengah briefing kerja (seperti inspeksi HSE atau rapat teknis).',
        evaluationFocus: 'Kekuatan logika P-P-A-K, ketepatan istilah/data konkret, serta ketenangan menjawab pertanyaan susulan.',
      },
    },
    suggestions: [
      'Mengapa penggunaan APD (Safety Helmet & Sepatu Safety) wajib di area kerja',
      'Mengapa belajar Python, Data Science & AI sangat berguna untuk karier',
      'Ceritakan satu hal paling menarik yang saya pelajari minggu ini',
      'Bagaimana cara menjaga fokus kerja di tengah banyaknya distraksi HP',
      'Pentingnya briefing pagi (Toolbox Meeting) sebelum memulai pekerjaan lapangan',
    ],
  },
  {
    id: 'conversation-initiation',
    category: 'social',
    skill: 'speaking',
    title: 'Conversation Initiation (Buka & Nimbrung)',
    icon: '👋',
    color: 'linear-gradient(135deg, #10b981, #0d9488)',
    tag: '4 Teknik + 6 Quick Entry',
    description: 'Latih otot sosial untuk menyapa duluan dan langsung "nimbrung/nabrak" obrolan teman menggunakan 4 teknik pembuka & 6 kalimat cepat.',
    webLabType: 'social',
    topicMode: 'scenario',
    topicLabel: 'Situasi Sosial / Tongkrongan / Kantor',
    topicPlaceholder: 'Contoh: Teman baru datang ke tongkrongan, duduk di ruang istirahat kantor, atau ikut training baru...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Simulasi masuk ke obrolan tanpa harus punya topik sendiri menggunakan situasi sekitar & observasi.',
    levelHints: {
      Low: '6 Kalimat Cepat (Quick Entry) & Contextual Opening di situasi santai',
      Medium: '4 Teknik Pembuka (Contextual, Question, Self-Introduction, Observation)',
      Hard: 'Nimbrung natural ke obrolan grup yang sedang berlangsung tanpa terasa menyela',
    },
    levelSpecs: {
      Low: {
        techniqueFocus: 'Contextual Opening & 6 Kalimat Pembuka Cepat ("Eh, dari mana?", "Terus gimana?", "Sekarang lagi sibuk apa?", "Lagi bahas apa nih?").',
        scenarioType: 'Situasi berdua yang santai (teman baru datang atau duduk bersebelahan di ruang istirahat).',
        taskRule: 'Buat 2 kalimat pembuka singkat yang ringan dan tidak membutuhkan jawaban panjang.',
      },
      Medium: {
        techniqueFocus: 'Kombinasi 4 Teknik Initiation: (A) Contextual Opening, (B) Question Opening, (C) Self-Introduction + lempar balik, (D) Observation Opening.',
        scenarioType: 'Situasi lingkungan kerja lintas divisi, acara pelatihan/sertifikasi, atau bertemu rekan lama.',
        taskRule: 'Buat 3 variasi kalimat pembuka dari sudut pandang berbeda (Situasi, Observasi, dan Perkenalan) untuk skenario yang diberikan.',
      },
      Hard: {
        techniqueFocus: 'Group Entry ("Nimbrung/Nabrak" Obrolan Aktif): Masuk ke percakapan 2–3 orang yang sedang berlangsung dengan menangkap konteks obrolan mereka.',
        scenarioType: 'Tongkrongan ramai atau diskusi rekan kerja yang sedang seru membahas suatu topik.',
        taskRule: 'Berikan respons jembatan (jembatan empati/komentar singkat) + pertanyaan ringan agar kamu langsung menjadi bagian dari obrolan tersebut.',
      },
    },
    suggestions: [
      'Teman baru datang ke ruang istirahat / tongkrongan dan duduk di dekatmu',
      'Berkenalan dengan rekan kerja dari divisi lain saat istirahat makan siang',
      'Membuka obrolan dengan peserta sebelah saat mengikuti training sertifikasi HSE',
      'Nimbrung ke 2 teman yang sedang asyik membahas kemacetan dan rencana liburan',
      'Menyapa rekan kerja yang kemarin terlihat sibuk menyiapkan proyek lapangan',
    ],
  },
  {
    id: 'conversation-continuation',
    category: 'social',
    skill: 'speaking',
    title: 'Conversation Continuation (Sambung Obrolan)',
    icon: '🔗',
    color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    tag: 'Rumus Anti-Diam',
    description: 'Dengar → Tangkap 1 Kata Kunci → Tanggapi → Tanyakan! Ubah 1 kalimat lawan bicara menjadi obrolan yang mengalir panjang.',
    webLabType: 'social',
    topicMode: 'scenario',
    topicLabel: 'Kalimat Pemicu dari Teman / Topik Obrolan',
    topicPlaceholder: 'Contoh: Teman bilang "Kemarin gue ke Bandung macet banget" atau rekan kerja cerita soal tantangan lapangan...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Menggunakan jawaban lawan bicara sebagai bahan bakar kalimat berikutnya (Follow-up, Reflective, Self-Disclosure, Expansion).',
    levelHints: {
      Low: 'Tangkap 1 kata kunci → Tanggapan singkat + 1 Follow-up Question sederhana',
      Medium: 'Reflective Response (ulangi inti ucapan) + kembangkan menjadi 3 pertanyaan lanjutan',
      Hard: 'Kombinasi penuh: Reflective + Self-Disclosure (cerita diri sedikit) + Topic Expansion',
    },
    levelSpecs: {
      Low: {
        techniqueFocus: 'Rumus Dasar: Dengar → Tangkap 1 Kata Kunci → Tanggapi → Tanyakan (Pola Tanggapan → Pertanyaan → Pengembangan).',
        taskRule: 'Sebutkan 1 kata/frasa kunci yang kamu tangkap dari ucapan lawan bicara, lalu buat 1 tanggapan singkat + 1 pertanyaan lanjutan (Follow-up Question) yang mudah dijawab.',
        antiPattern: 'Hindari merespons hanya dengan "Oh gitu" atau "Mantap" yang mematikan percakapan.',
      },
      Medium: {
        techniqueFocus: 'Reflective Response + Rantai Follow-up Question (mengulang inti ucapan lawan bicara dengan kata sendiri lalu menggali lebih dalam).',
        taskRule: 'Ubah 1 pernyataan lawan bicara menjadi 1 kalimat Reflective ("Oh, jadi...") + 2 pertanyaan lanjutan yang menggali alasan atau pengalaman.',
        antiPattern: 'Jangan menginterogasi seperti wawancara polisi; pastikan ada kalimat tanggapan sebelum bertanya.',
      },
      Hard: {
        techniqueFocus: 'Full Continuation Combo: Reflective Response + Self-Disclosure (ceritakan sedikit pengalamanmu sendiri) + Topic Expansion (cabangkan ke topik terkait: Pekerjaan → Pengalaman → Kesulitan → Rencana).',
        taskRule: 'Susun balasan mengalir (3–4 kalimat) yang menanggapi lawan bicara, menyelipkan 1 kalimat pengalaman pribadimu, dan mengarahkan obrolan ke cabang topik baru.',
        antiPattern: 'Jangan membajak obrolan menjadi monolog tentang dirimu sendiri — selalu tutup dengan melempar kesempatan bicara kembali ke lawan bicara.',
      },
    },
    suggestions: [
      'Teman berkata: "Kemarin gue pergi ke Bandung, wah macet banget di jalan."',
      'Rekan kerja berkata: "Saya sudah dua tahun kerja di sini, paling menantang itu pas di lapangan."',
      'Teman cerita: "Saya biasanya rutin olahraga setelah pulang kerja biar nggak gampang stres."',
      'Rekan divisi sebelah bilang: "Minggu ini tim kami lagi lembur terus karena persiapan audit."',
      'Kenalan baru berkata: "Awalnya saya cukup kesulitan waktu pertama kali belajar coding Python."',
    ],
  },
  {
    id: 'speaking-simulation',
    category: 'social',
    skill: 'speaking',
    title: 'Simulasi Ngobrol 2 Arah (Live Sparring)',
    icon: '🗨️',
    color: 'linear-gradient(135deg, #f43f5e, #e11d48)',
    tag: '3 Indikator Sosial + Multi-Turn',
    description: 'Praktik ngobrol dua arah secara alami bersama rekan kerja atau teman, dievaluasi langsung pada 3 indikator keluwesan sosial.',
    webLabType: 'social',
    hasCharacterInput: true,
    topicMode: 'scenario',
    topicLabel: 'Situasi & Latar Obrolan 2 Arah',
    topicPlaceholder: 'Contoh: Duduk di ruang istirahat kantor dan rekan kerja menyapa duluan, atau ketemu teman di kafe...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Simulasi bolak-balik tanpa skrip kaku dengan audit 3 Indikator: Response, Expansion, dan Engagement.',
    levelHints: {
      Low: 'Rekan kerja ramah menyapa duluan di ruang istirahat, alur santai & suportif',
      Medium: 'Obrolan santai dengan teman baru datang, kamu harus menjaga obrolan tetap hidup',
      Hard: 'Simulasi dinamis multi-topik dengan lawan bicara yang awalnya singkat/sibuk',
    },
    levelSpecs: {
      Low: {
        partnerBehavior: 'Lawan bicara ramah, hangat, dan menyapa duluan dengan kalimat pembuka yang langsung relevan dengan situasi/topik aktif (jangan membuka topik teknis/kerja dengan basa-basi yang tidak nyambung).',
        userGoal: 'Menjawab dengan jelas, tidak kaku, dan melempar minimal 1 pertanyaan balik.',
        scoringRubric: 'Dievaluasi pada 3 indikator: (1) Kemampuan Merespons (40%), (2) Kemampuan Mengembangkan Percakapan (35%), (3) Daya Tarik Obrolan (25%).',
      },
      Medium: {
        partnerBehavior: 'Lawan bicara santai namun memberikan jawaban sedang (1–2 kalimat), sehingga kamu harus aktif menggunakan Follow-up Question & Self-Disclosure.',
        userGoal: 'Mempertahankan obrolan selama beberapa putaran sambil berpindah sub-topik secara mulus.',
        scoringRubric: '3 Indikator utama + pemberian 1 versi kalimat upgrade yang lebih luwes di setiap giliran.',
      },
      Hard: {
        partnerBehavior: 'Lawan bicara awalnya terlihat agak sibuk atau menjawab singkat, menuntut kamu membuka obrolan dengan Observation/Contextual Opening yang tepat.',
        userGoal: 'Mencairkan suasana tanpa canggung, membangun koneksi dua arah, dan menutup percakapan dengan elegan.',
        scoringRubric: 'Audit menyeluruh 3 Indikator + deteksi momen canggung + rekomendasi kalimat natural ala penutur luwes.',
      },
    },
    suggestions: [
      'Di ruang istirahat kantor, rekan kerja menyapa: "Eh, kamu sudah lama kerja di sini?"',
      'Ketemu teman di kafe yang baru pulang dari perjalanan luar kota',
      'Ngobrol santai dengan anggota tim lapangan sebelum briefing pagi dimulai',
      'Ikut nimbrung obrolan 2 rekan kerja yang sedang membahas hobi & olahraga',
      'Berkenalan dan membangun obrolan dengan peserta baru di acara workshop AI',
    ],
  },
  {
    id: 'tactful-negotiation',
    category: 'social',
    skill: 'speaking',
    title: 'Diplomasi Halus & Negosiasi (Tactful Framing)',
    icon: '🤝',
    color: 'linear-gradient(135deg, #059669, #0284c7)',
    tag: 'Reframing + Win-Win Lab',
    description:
      'Latih kecerdasan emosional saat tawar-menawar, mengubah pertanyaan sensitif menjadi kalimat yang menyejukkan, dan menangani keberatan atau budget dengan fakta tanpa menyinggung.',
    webLabType: 'social',
    hasCharacterInput: true,
    topicMode: 'scenario',
    topicLabel: 'Situasi Negosiasi / Transaksi / Keberatan',
    topicPlaceholder:
      'Contoh: Menawar & menanyakan keawetan produk tanpa menyinggung penjual, atau menjelaskan budget klien tidak cukup...',
    defaultInteraction: 'voice',
    uniqueMechanic:
      '3 Pilar Diplomasi Halus: (1) Reframing kalimat kaku/sensitif jadi menyejukkan, (2) Kontrol emosi & baca sinyal lawan bicara, (3) Diplomasi fakta + alternatif bermartabat.',
    levelHints: {
      Low: 'Ubah kalimat kaku ("textbook") atau sensitif menjadi pertanyaan halus yang menyejukkan hati lawan bicara',
      Medium: 'Hadapi penjual/klien yang lelah atau ketus secara santai, minta intisari, & pastikan syarat tertulis',
      Hard: 'Simulasi negosiasi 3 putaran: tangani ekspektasi tinggi vs budget terbatas dengan fakta + opsi kompromi tanpa mengejek',
    },
    levelSpecs: {
      Low: {
        situationType:
          'Transaksi atau percakapan harian di mana kalimat pemula terdengar kaku ("textbook") atau berisiko menyinggung kualitas barang/karya lawan bicara.',
        tactGoal:
          'Mengubah pertanyaan negatif (seperti "kapan rusaknya?") menjadi pertanyaan berbasis masa manfaat atau pengalaman pemakai sebelumnya agar lawan bicara merasa dihargai.',
        emotionalControl:
          'Gunakan nada santai, hilangkan basa-basi izin yang berputar-putar, dan jaga ekspresi tetap ramah.',
      },
      Medium: {
        situationType:
          'Lawan bicara sedang lelah, kurang mood, atau menjawab singkat dan menyuruh membaca sendiri keterangan yang panjang ("lihat saja aturannya").',
        tactGoal:
          'Memisahkan kelelahan lawan bicara dari urusan pribadi, meminta ringkasan inti dengan santai, serta memverifikasi detail penting (seperti garansi tertulis) secara sopan.',
        emotionalControl:
          'Tahan reaksi wajah kusut atau "bete", tetap cair, dan jaga alur pembicaraan tetap nyaman bagi kedua pihak.',
      },
      Hard: {
        situationType:
          'Negosiasi multi-putaran dengan ekspektasi tinggi namun budget atau sumber daya tidak mencukupi (properti, paket jasa/training, asuransi, atau tenggat proyek).',
        tactGoal:
          'Menyampaikan batasan harga dan spesifikasi secara objektif berbasis fakta pasar tanpa nada mengejek, lalu menawarkan 2 opsi alternatif yang realistis dan bermartabat.',
        emotionalControl:
          'Baca sinyal keseriusan lawan bicara (sekadar tanya vs 50%–75% serius), ikat minat yang potensial, dan arahkan ke kesepakatan win-win.',
      },
    },
    suggestions: [
      'Menanyakan daya tahan produk bergaransi panjang tanpa membuat penjual tersinggung',
      'Merespons penjual yang sedang lelah dan menyuruh membaca brosur garansi yang panjang',
      'Menjelaskan kepada klien properti bahwa budget Rp 1 M belum cukup untuk lokasi premium tanpa terkesan mengejek',
      'Menawarkan penyesuaian paket training atau layanan ketika anggaran klien di bawah tarif standar',
      'Menegosiasikan syarat tertulis dan jadwal kerja dengan rekan atau vendor yang bersikap kaku',
    ],
  },
  {
    id: 'pause-check-speak',
    category: 'social',
    skill: 'speaking',
    title: 'Presisi Bicara & Anti-Selip (Pause, Check & Speak)',
    icon: '⏸️',
    color: 'linear-gradient(135deg, #2563eb, #0d9488)',
    tag: 'Rem 2 Detik + Anti-Ambigu',
    description:
      'Latih kebiasaan berhenti 2 detik sebelum bicara agar kalimat tidak menggantung (waktu/subjek/tempat jelas) dan tidak selip kata atau angka yang berdekatan (seperti kanan/kiri, hari ini/besok, atau tahun/nominal).',
    webLabType: 'social',
    hasCharacterInput: true,
    topicMode: 'scenario',
    topicLabel: 'Situasi / Konteks Komunikasi Sehari-hari atau Kerja',
    topicPlaceholder:
      'Contoh: Janji makan & jadwal acara, petunjuk arah, transaksi/harga, koordinasi kerja, atau ngobrol spontan...',
    defaultInteraction: 'voice',
    uniqueMechanic:
      '3 Langkah Rem Bicara: (1) Jeda 2 detik cek isi pikiran, (2) Sebut Subjek + Waktu/Tempat/Angka secara eksplisit tanpa kata menggantung, (3) Koreksi tenang saat diuji pertanyaan jebakan.',
    levelHints: {
      Low: 'Biasakan jeda 2 detik dan buat kalimat eksplisit (hari, jam, arah, atau angka disebut utuh tanpa kata menggantung)',
      Medium: 'Jawab pertanyaan cepat dengan 2–3 detail sekaligus & ralat tenang ketika lawan bicara sengaja salah tangkap',
      Hard: 'Simulasi dinamis 3 putaran di situasi bertekanan (sales, koordinasi, atau debat) tanpa selip kata/angka',
    },
    levelSpecs: {
      Low: {
        pauseRule: 'Berhenti 2 detik sebelum bersuara untuk mengecek Subjek + Waktu/Tempat/Angka agar tidak terpotong.',
        precisionTarget:
          'Ganti kata menggantung ("nanti", "tadi", "di sana", "itu") menjadi penanda pasti (hari, tanggal, jam, arah, atau nominal lengkap).',
        dynamicRotation:
          'Putar situasi ringan berbeda di setiap ronde: jadwal/janji, arah/lokasi, angka/tahun, atau kepemilikan barang.',
      },
      Medium: {
        pauseRule: 'Tahan impuls langsung menjawab saat dipotong atau dikejar pertanyaan klarifikasi dari lawan bicara.',
        precisionTarget:
          'Menggabungkan 2–3 detail sensitif dalam 1 kalimat natural sekaligus meralat dengan tegas namun santai jika lawan bicara salah dengar.',
        dynamicRotation:
          'Putar skenario di mana lawan bicara mengulang ucapanmu dengan kata/angka yang sedikit keliru agar kamu meluruskan dengan jernih.',
      },
      Hard: {
        pauseRule: 'Jaga tempo bicara tetap terukur meski berada dalam situasi spontan bertekanan (negosiasi, sales, debat, atau rapat).',
        precisionTarget:
          'Menyampaikan poin utama + alasan + detail waktu/angka/syarat secara lengkap dalam sekali ucap tanpa selip kata berlawanan.',
        dynamicRotation:
          'Putar kasus dinamis multi-aspek sesuai topik pilihan pemain, menguji konsistensi konteks dari putaran pertama hingga akhir.',
      },
    },
    suggestions: [
      'Koordinasi janji makan, acara, atau jadwal kerja agar tidak salah hari dan jam',
      'Memberi petunjuk arah, lokasi temu, dan nomor/lantai secara jelas tanpa tertukar kanan-kiri',
      'Menyebut tahun, harga, jumlah barang, atau tanggal lahir dengan artikulasi angka yang presisi',
      'Menjawab pertanyaan cepat saat jualan/sales atau presentasi tanpa memotong konteks penting',
      'Meluruskan kesalahpahaman teman atau rekan kerja ketika menangkap maksud ucapan kita secara keliru',
    ],
  },
  {
    id: 'fact-check-speaking',
    category: 'social',
    skill: 'speaking',
    title: 'Jujur Spontan & Anti-Overclaim (Fact-Check Reflex)',
    icon: '🧭',
    color: 'linear-gradient(135deg, #d97706, #dc2626)',
    tag: 'Rem Fakta + No-Overclaim',
    description:
      'Latih refleks menahan dorongan mengarang atau melebih-lebihkan pengalaman saat ditanya mendadak—mengubah refleks asal bilang "iya/pernah/tahu" menjadi jawaban jujur sesuai porsi fakta yang tetap percaya diri.',
    webLabType: 'social',
    hasCharacterInput: true,
    topicMode: 'scenario',
    topicLabel: 'Situasi Pertanyaan Spontan (Kerja, Sales, Interview, Tongkrongan)',
    topicPlaceholder:
      'Contoh: Ditanya pengalaman kerja/sales, info teman atau relasi, target deadline, atau topik diskusi mendadak...',
    defaultInteraction: 'voice',
    uniqueMechanic:
      'Rumus Kejujuran Berwibawa: (1) Jeda 2 detik cek fakta nyata, (2) Nyatakan batas fakta secara jujur tanpa mengarang, (3) Tambahkan nilai positif/kesiapan belajar.',
    levelHints: {
      Low: 'Tahan refleks mengarang atau bilang "tahu/pernah" di obrolan santai; katakan jujur bila belum pasti',
      Medium: 'Jawab pertanyaan skill/pengalaman secara proporsional ("baru bantu-bantu, belum full...") namun tetap percaya diri',
      Hard: 'Simulasi 3 putaran wawancara, klien, atau debat yang mendesakmu mengaku ahli atau menjanjikan hal di luar fakta',
    },
    levelSpecs: {
      Low: {
        temptationType:
          'Pertanyaan santai sehari-hari atau obrolan teman yang memancing untuk langsung mengiyakan info orang lain atau kejadian yang sebenarnya tidak diketahui pasti.',
        honestyFormula:
          'Berani berkata "Saya kurang yakin / belum pernah dengar pastinya, takut salah info" daripada spontan mengarang.',
        confidenceBalance:
          'Tetap ramah, santai, dan alihkan dengan wajar tanpa merasa canggung atau malu.',
      },
      Medium: {
        temptationType:
          'Pertanyaan seputar kemampuan, pengalaman kerja/sales, atau tugas di mana kamu pernah membantu sedikit tapi belum pernah memegang penuh.',
        honestyFormula:
          'Rumus Batas Jujur + Nilai Tambah: akui porsi nyatanya ("Belum pernah pegang full, dulu baru bantu-bantu bagian X") lalu sambung dengan kesiapan belajar atau kontribusi nyata.',
        confidenceBalance:
          'Jaga nada suara tetap mantap dan profesional sehingga kejujuranmu justru membangun rasa percaya lawan bicara.',
      },
      Hard: {
        temptationType:
          'Desakan multi-putaran dari klien, HRD, atasan, atau lawan debat yang memancing overclaim (meminta jaminan hasil, klaim keahlian penuh, atau konfirmasi data yang belum dicek).',
        honestyFormula:
          'Tolak klaim berlebihan secara elegan berbasis fakta saat ini + tawarkan langkah verifikasi atau solusi realistis yang benar-benar bisa dipertanggungjawabkan.',
        confidenceBalance:
          'Tetap tenang menghadapi tekanan tanpa defensif dan tanpa mengarang alasan.',
      },
    },
    suggestions: [
      'Menjawab pertanyaan pengalaman kerja atau sales secara jujur saat dulu baru membantu sebagian',
      'Menahan refleks mengarang info tentang teman, rekan kerja, atau kejadian yang tidak diketahui pasti',
      'Menjawab klien atau atasan yang menanyakan kepastian data atau hasil ketika perlu dicek dulu',
      'Merespons istilah atau topik baru dalam diskusi tanpa berpura-pura sudah paham sepenuhnya',
      'Menjaga kepercayaan diri saat interview atau negosiasi sambil jujur tentang batas kemampuan saat ini',
    ],
  },

  // =========================================================================
  // KATEGORI 3: COGNITIVE & LOGIC (4 Game Daya Pikir)
  // =========================================================================
  {
    id: 'feynman-technique',
    category: 'cognitive',
    skill: 'recall',
    title: 'Feynman Concept Deconstructor',
    icon: '💡',
    color: 'linear-gradient(135deg, #eab308, #ca8a04)',
    tag: '5-Pillar Deep Concept',
    description: 'Uji apakah kamu benar-benar paham suatu konsep dengan menjelaskannya tanpa jargon, membuat analogi nyata, dan membedah mekanismenya.',
    webLabType: 'feynman',
    topicMode: 'topic',
    topicLabel: 'Konsep / Teori yang Ingin Kamu Jelaskan',
    topicPlaceholder: 'Contoh: Cara kerja enkripsi end-to-end, apa itu inflasi, atau bagaimana algoritma rekomendasi bekerja...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Deteksi ilusi pemahaman (Jargon Audit) + Pertanyaan Uji Kasus Ekstrem (Edge-Case Socratic Test).',
    levelHints: {
      Low: 'Jelaskan konsep dasar dengan bahasa anak 12 tahun (bebas jargon) + 1 contoh nyata',
      Medium: 'Jelaskan Definisi, Mekanisme Sebab-Akibat, & 1 Analogi Kreatif + Uji Pertanyaan AI',
      Hard: 'Bedah lengkap 5 Pilar Konsep (Definisi, Mekanisme, Analogi, Batasan/Pengecualian, Implikasi) + Edge Case',
    },
    levelSpecs: {
      Low: {
        pillarsRequired: '2 Pilar Inti: (1) Definisi Sederhana Bebas Jargon (bahasa sehari-hari yang dipahami anak 12 tahun) dan (2) 1 Contoh Konkret.',
        socraticTest: 'AI menandai kata yang masih terdengar seperti hafalan buku teks dan meminta penyederhanaan.',
        masteryTarget: 'Penjelasan jernih dalam 3–4 kalimat tanpa bersembunyi di balik istilah rumit.',
      },
      Medium: {
        pillarsRequired: '3 Pilar: (1) Definisi Sederhana, (2) Mekanisme Kerja Langkah demi Langkah (Bagaimana proses sebab-akibatnya?), dan (3) Analogi Dunia Nyata.',
        socraticTest: 'AI mengajukan 1 pertanyaan "Mengapa/Bagaimana jika..." untuk menguji apakah pemain paham mekanisme di balik layar.',
        masteryTarget: 'Mampu menghubungkan analogi dengan mekanisme teknis secara akurat.',
      },
      Hard: {
        pillarsRequired: '5 Pilar Penuh: (1) Definisi Esensial, (2) Mekanisme Teknis/Psikologis, (3) Analogi Presisi, (4) Aturan Emas & Batasan (Kapan konsep ini gagal/tidak berlaku?), (5) Dampak & Implikasi Nyata.',
        socraticTest: 'AI menguji dengan skenario kasus ekstrem (edge-case) di mana asumsi normal tidak berlaku.',
        masteryTarget: 'Pemahaman tingkat pengajar/ahli tanpa celah logika sedikit pun.',
      },
    },
    suggestions: [
      'Bagaimana algoritma rekomendasi media sosial mempelajari perilaku kita',
      'Apa itu enkripsi End-to-End dan mengapa peretas tidak bisa membacanya di tengah jalan',
      'Bagaimana vaksin mRNA melatih sistem imun mengenali virus',
      'Mengapa mencetak uang lebih banyak justru memicu inflasi bukannya kemakmuran',
      'Perbedaan cara kerja memori RAM vs penyimpanan SSD pada komputer',
    ],
  },
  {
    id: 'critical-thinking',
    category: 'cognitive',
    skill: 'logic',
    title: 'Critical Thinking & Fallacy Hunter',
    icon: '⚖️',
    color: 'linear-gradient(135deg, #ec4899, #db2777)',
    tag: 'Logic, Fallacy & Steelman',
    description: 'Bedah klaim kontroversial, temukan cacat penalaran (logical fallacy), bongkar asumsi tersembunyi, dan latih teknik Steelmanning.',
    webLabType: 'critical',
    topicMode: 'topic',
    topicLabel: 'Isu Debat / Klaim yang Ingin Dibedah',
    topicPlaceholder: 'Contoh: Apakah AI akan menggantikan programmer, atau kerja 4 hari seminggu vs 5 hari...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Berburu Logical Fallacy, memisahkan Korelasi vs Kausalitas, dan membela argumen kubu lawan (Steelman).',
    levelHints: {
      Low: 'Temukan 1 cacat logika (fallacy) & asumsi tersembunyi dari klaim pendek',
      Medium: 'Debat Socratic 2 arah: pertahankan argumen berbasis bukti melawan sanggahan AI',
      Hard: 'Steelmanning Challenge: bangun argumen terkuat untuk kubu lawan lalu bedah trade-off kedua sisi',
    },
    levelSpecs: {
      Low: {
        claimComplexity: 'Klaim opini populer (2–3 kalimat) yang mengandung 1 cacat logika jelas (seperti Hasty Generalization, False Dilemma, atau Post Hoc / salah kaprah sebab-akibat).',
        taskRule: 'Tunjukkan bagian mana yang cacat logika, sebutkan asumsi yang belum terbukti, dan perbaiki klaimnya.',
        counterStyle: 'AI memandu dengan petunjuk jelas untuk mengenali pola sesat pikir.',
      },
      Medium: {
        claimComplexity: 'Studi kasus kebijakan atau argumen bisnis dengan data parsial yang tampak meyakinkan di permukaan.',
        taskRule: 'Bedah kelemahan bukti, pisahkan korelasi dari kausalitas, dan ajukan argumen posisi kamu.',
        counterStyle: 'AI berperan sebagai Devil’s Advocate yang menyanggah titik terlemah dari argumen pemain.',
      },
      Hard: {
        claimComplexity: 'Dilema multi-dimensi (etika, ekonomi, teknologi, keselamatan) tanpa jawaban hitam-putih.',
        taskRule: 'Wajib melakukan STEELMANNING: rumuskan dulu versi argumen paling kuat dan paling rasional dari pihak yang TIDAK kamu setujui, baru bedah batasannya dan ambil sintesis keputusan.',
        counterStyle: 'Audit bias kognitif ketat dan uji konsistensi prinsip logika.',
      },
    },
    suggestions: [
      'Klaim: "Semua perusahaan yang menerapkan kerja 4 hari seminggu pasti lebih produktif"',
      'Apakah gelar kuliah formal masih relevan dibanding portofolio nyata di era AI?',
      'Mobil listrik subsidi vs investasi transportasi umum massal untuk mengatasi polusi kota',
      'Klaim: "Otomasi pabrik selalu merugikan pekerja dan harus dibatasi"',
      'Dilema kamera pengawas berbasis AI di tempat kerja: keselamatan HSE vs privasi karyawan',
    ],
  },
  {
    id: 'mental-agility',
    category: 'cognitive',
    skill: 'logic',
    title: 'Mental Math & Pattern Blitz',
    icon: '⚡',
    color: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    tag: 'Speed Arithmetic + Number Logic',
    description: 'Latih kecepatan hitung berantai di luar kepala, persentase & estimasi cepat, serta pemecahan pola deret angka multi-tingkat.',
    webLabType: 'math',
    topicMode: 'context',
    topicLabel: 'Konteks Terapan Angka / Hitungan',
    topicPlaceholder: 'Contoh: Diskon ganda & split bill restoran, estimasi biaya proyek, atau deret logika murni...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Kombinasi kecepatan aritmetika mental + pengungkapan trik Mental Shortcut di setiap selesai menjawab.',
    levelHints: {
      Low: 'Operasi hitung berantai 3 langkah & deret selisih tunggal tanpa kalkulator',
      Medium: 'Perkalian cepat, persentase/diskon, rasio, & deret angka 2 tingkat',
      Hard: 'Deret kompleks (selisih bertingkat/kuadrat/Fibonacci), estimasi Fermi, & soal cerita kuantitatif',
    },
    levelSpecs: {
      Low: {
        problemTypes: 'Penjumlahan & pengurangan berantai 2 digit (misal: 47 + 38 - 19) serta pola deret aritmetika satu tingkat.',
        mentalTrick: 'Ajarkan teknik pembulatan ke puluhan terdekat (left-to-right addition/subtraction).',
        pacing: '1 soal singkat per giliran, fokus akurasi dan kecepatan dasar.',
      },
      Medium: {
        problemTypes: 'Perkalian 2 digit × 1 digit, perhitungan persentase cepat (15%, 20%, diskon bertingkat), dan deret kombinasi operasi.',
        mentalTrick: 'Ajarkan teknik pemecahan angka (distributive split: 16 × 7 = 10×7 + 6×7) dan trik 10% + 5%.',
        pacing: 'Variasikan antara soal angka murni dan soal terapan singkat (tagihan, waktu tempuh, rasio).',
      },
      Hard: {
        problemTypes: 'Perkalian 2 digit × 2 digit, deret angka selisih bertingkat / kuadrat / rasio bergantian, dan soal cerita logika kuantitatif multi-langkah.',
        mentalTrick: 'Ajarkan selisih kuadrat, faktorisasi cepat, dan cara menyederhanakan rasio di kepala.',
        pacing: 'Tantangan intensif dengan bedah langkah berpikir tercepat.',
      },
    },
    suggestions: [
      'Hitung cepat diskon bertingkat (30% + 20%), pajak PPN 11%, & pembagian tagihan makan',
      'Deret angka selisih bertingkat, bilangan kuadrat, & pola Fibonacci',
      'Kalkulasi cepat kecepatan, jarak tempuh, dan konsumsi BBM perjalanan',
      'Estimasi anggaran proyek, biaya lembur tim, dan margin keuntungan bisnis',
      'Trik perkalian cepat 2 digit di kepala tanpa kertas dan kalkulator',
    ],
  },
  {
    id: 'problem-solving',
    category: 'cognitive',
    skill: 'logic',
    title: 'First-Principles Case Solver',
    icon: '🧩',
    color: 'linear-gradient(135deg, #6366f1, #4338ca)',
    tag: '5-Whys + Plot Twist',
    description: 'Pecahkan masalah operasional dan studi kasus nyata dari akar penyebabnya (First Principles), lalu hadapi komplikasi Plot Twist mendadak.',
    webLabType: 'solver',
    topicMode: 'scenario',
    topicLabel: 'Kasus Masalah / Krisis yang Ingin Dipecahkan',
    topicPlaceholder: 'Contoh: Insiden nyaris celaka (near-miss) di area kerja, server aplikasi down saat trafik naik 5x...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Simulasi pemecahan masalah 2 lapis: bedah akar masalah (First Principles) lalu adaptasi terhadap Plot Twist.',
    levelHints: {
      Low: 'Masalah harian/kerja dengan 2 kendala sederhana & pemetaan akar masalah',
      Medium: 'Studi kasus bisnis/lapangan dengan batasan waktu, anggaran, & koordinasi tim',
      Hard: 'Krisis multi-variabel: bongkar asumsi kaku, matriks trade-off, & serbuan Plot Twist mendadak',
    },
    levelSpecs: {
      Low: {
        caseStructure: 'Masalah operasional atau kebiasaan harian dengan 2 kendala jelas.',
        methodology: 'Pisahkan gejala permukaan vs akar penyebab (Root Cause), lalu rumuskan 3 langkah aksi praktis.',
        twistRule: 'Berikan 1 kendala tambahan ringan setelah solusi pertama diajukan untuk menguji fleksibilitas.',
      },
      Medium: {
        caseStructure: 'Kasus proyek/kerja nyata yang memiliki batasan angka spesifik (waktu mepet, budget terbatas, atau personel kurang).',
        methodology: 'Gunakan 5-Whys atau First Principles: bongkar asumsi yang tidak wajib, alokasikan sumber daya, dan buat rencana mitigasi.',
        twistRule: 'Suntikkan 1 Plot Twist realistis (misal vendor batal atau spesifikasi berubah) yang memaksa penyesuaian rencana.',
      },
      Hard: {
        caseStructure: 'Krisis sistemik multi-variabel (melibatkan keselamatan HSE, biaya besar, reputasi, dan tenggat waktu darurat).',
        methodology: 'Dekonstruksi ke kebenaran fundamental (First Principles), analisis trade-off jangka pendek vs jangka panjang, dan protokol anti-gagal.',
        twistRule: 'Berikan Plot Twist berantai yang menguji ketenangan pengambilan keputusan di bawah tekanan tinggi.',
      },
    },
    suggestions: [
      'Pekerja kontraktor berulang kali melepas APD saat cuaca panas di proyek lapangan',
      'Aplikasi bisnis mengalami lonjakan pengguna 5x lipat tapi budget server tidak bisa ditambah',
      'Membagi waktu antara kerja penuh waktu, belajar pemrograman AI, dan menjaga kebugaran',
      'Menurunkan biaya operasional tim sebesar 25% tanpa mengurangi kualitas dan keselamatan',
      'Mengatasi miskomunikasi kronis antara tim lapangan dan tim manajemen pusat',
    ],
  },

  // =========================================================================
  // KATEGORI 4: LANGUAGE & COMMUNICATION (4 Game Bahasa / Inggrisku.AI Style)
  // =========================================================================
  {
    id: 'grammar-speaking',
    category: 'language',
    skill: 'speaking',
    title: 'Grammar in Action & Speaking Drill',
    icon: '🗣️',
    color: 'linear-gradient(135deg, #f97316, #ea580c)',
    tag: 'Inggrisku.AI Style + Drill',
    description: 'Pahami pola kalimat secara santai + 5 contoh kalimat natural + sesi tanya-jawab speaking satu per satu dengan aturan wajib ucap ulang koreksi.',
    webLabType: 'grammar',
    topicMode: 'topic',
    topicLabel: 'Materi Grammar / Pola Kalimat yang Ingin Dilatih',
    topicPlaceholder: 'Contoh: Verb 1 vs Verb 2, Present Perfect (Have/Has + V3), Conditional If, atau Passive Voice...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Penjelasan ramah (istilah & Verb 1 ditulis miring dalam kurung) + Koreksi Wajib Ucap Ulang sebelum lanjut soal.',
    levelHints: {
      Low: 'A1–A2 (Beginner): pola kalimat dasar sehari-hari, To Be, & Verb 1 vs Verb 2',
      Medium: 'B1–B2 (Intermediate): Present Perfect, Modals, Conditional Sentences, & kata sambung',
      Hard: 'C1 (Advanced): struktur kompleks, Passive/Causative, nuansa makna halus, & idiom natural',
    },
    levelSpecs: {
      Low: {
        cefrTarget: 'Level A1–A2 (Beginner) — kalimat pendek, subjek-predikat jelas, kosakata keseharian.',
        explanationStyle: 'Jelaskan sangat santai tanpa istilah linguistik berat. Setiap istilah grammar wajib diberi arti (*italic*), dan setiap Verb 2/3 wajib disertai Verb 1-nya — misal: went (*go*).',
        drillRule: 'Ajukan pertanyaan sederhana satu per satu. Jika ada salah grammar, berikan versi benarnya dan WAJIB minta pemain mengulangi kalimat yang benar tersebut sebelum lanjut.',
      },
      Medium: {
        cefrTarget: 'Level B1–B2 (Intermediate) — kalimat majemuk dengan alasan (because, although, while) dan ketepatan waktu (tenses).',
        explanationStyle: 'Bandingkan kapan pola ini dipakai vs pola lain yang sering tertukar oleh penutur Indonesia, lengkap dengan 5 contoh percakapan nyata.',
        drillRule: 'Tantang pemain menjawab dalam 2–3 kalimat utuh per pertanyaan. Koreksi baik ketepatan grammar maupun kealamian diksi (naturalness).',
      },
      Hard: {
        cefrTarget: 'Level C1 (Advanced Professional) — struktur kalimat luwes, penekanan nuansa makna, dan ekspresi setara penutur fasih.',
        explanationStyle: 'Bedah nuansa halus (subtle nuances), kesalahan terjemahan harfiah (Indo-English), serta variasi kalimat formal vs kasual.',
        drillRule: 'Berikan pertanyaan skenario kerja/opini mendalam, koreksi hingga terdengar 100% natural, dan wajibkan ucap ulang versi terbaiknya.',
      },
    },
    suggestions: [
      'Verb 1 vs Verb 2 (Menceritakan rutinitas harian vs kejadian kemarin)',
      'Cara pakai Present Perfect (Have/Has + V3) untuk menceritakan pengalaman kerja',
      'Kata Benda (Noun), Countable vs Uncountable & Singular/Plural sehari-hari',
      'Conditional Sentences (If I were... / Pengandaian situasi kerja & hidup)',
      'Polite Requests & Asking Questions (Could you / Would you mind) di kantor',
    ],
  },
  {
    id: 'roleplay-mastery',
    category: 'language',
    skill: 'speaking',
    title: 'Immersive Character Roleplay',
    icon: '🎭',
    color: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    tag: '100% In-Character AI',
    description: 'Pilih tokoh siapa saja dan skenario nyata; AI berakting 100% sebagai lawan bicaramu lengkap dengan Coach Feedback di setiap giliran.',
    webLabType: 'roleplay',
    hasCharacterInput: true,
    topicMode: 'scenario',
    topicLabel: 'Skenario & Situasi Roleplay',
    topicPlaceholder: 'Contoh: Wawancara kerja posisi HSE Officer di perusahaan multinasional, atau pesan kopi di London...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Pemisahan tegas antara balasan In-Character yang hidup dengan kotak Coach Feedback di bawahnya.',
    levelHints: {
      Low: 'Lawan bicara ramah & sabar, kalimat pendek dan alur situasi mudah diikuti',
      Medium: 'Percakapan realistis dengan pertanyaan balik spontan & detail situasi nyata',
      Hard: 'Lawan bicara kritis/cepat/tegas (wawancara tajam, negosiasi alot, atau komplain rumit)',
    },
    levelSpecs: {
      Low: {
        characterTempo: 'Ramah, kooperatif, menggunakan kalimat pendek yang jelas dan membantu mengarahkan alur percakapan.',
        complication: 'Situasi berjalan mulus tanpa kejutan sulit.',
        feedbackDepth: 'Koreksi ringan dan berikan 1 kalimat alternatif yang mudah diucapkan.',
      },
      Medium: {
        characterTempo: 'Natural dan responsif; tokoh akan bertanya balik tentang detail alasan, waktu, atau spesifikasi.',
        complication: 'Ada 1 kendala kecil di tengah percakapan (misal jadwal penuh, stok habis, atau butuh klarifikasi).',
        feedbackDepth: 'Berikan saran perbaikan diksi agar terdengar lebih sopan dan natural dalam konteks situasi tersebut.',
      },
      Hard: {
        characterTempo: 'Kritis, sibuk, atau berstandar tinggi (misal penguji wawancara senior, klien skeptis, atau auditor lapangan).',
        complication: 'Tokoh menguji argumenmu dengan pertanyaan tajam atau keberatan yang harus kamu tangani secara diplomasi.',
        feedbackDepth: 'Bedah ketepatan nada bicara (tone), struktur diplomasi, dan ekspresi profesional kelas atas.',
      },
    },
    suggestions: [
      'Job interview posisi HSE / Engineer dengan HRD perusahaan global',
      'Pesan kopi & ngobrol santai dengan barista ramah di London',
      'Presentasi singkat ide efisiensi kerja kepada manajer ekspatriat',
      'Menangani tamu/auditor asing yang menanyakan prosedur keselamatan di lokasi kerja',
      'Komplain sopan di resepsionis hotel luar negeri karena kamar belum siap',
    ],
  },
  {
    id: 'active-vocabulary',
    category: 'language',
    skill: 'speaking',
    title: 'Active Vocabulary & Story Weaver',
    icon: '📚',
    color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    tag: 'Context Story + Production',
    description: 'Kuasai kosakata, phrasal verbs, & collocations lewat cerita pendek kontekstual, lalu langsung gunakan dalam kalimat buatanmu sendiri.',
    webLabType: 'vocab',
    topicMode: 'topic',
    topicLabel: 'Tema Kosakata / Situasi Penggunaan',
    topicPlaceholder: 'Contoh: Phrasal verbs untuk rapat kantor, kosakata keselamatan kerja HSE, atau daily small talk...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Belajar kata dari cerita utuh (bukan daftar kamus lepas) + paksaan produksi kalimat aktif bertahap.',
    levelHints: {
      Low: '5 kosakata esensial harian + cerita pendek + latihan membuat kalimat sederhana',
      Medium: '7 kosakata & phrasal verbs + cerita kontekstual + tantangan merangkai dialog/paragraf',
      Hard: '8+ idiom, business collocations, & istilah C1 + tantangan respon spontan lintas konteks',
    },
    levelSpecs: {
      Low: {
        wordCount: '5 kosakata harian berfrekuensi tinggi yang langsung berguna untuk ngobrol.',
        storyStyle: '1 paragraf cerita pendek sederhana yang memuat kelima kata tersebut (dicetak tebal).',
        productionTask: 'Minta pemain membuat kalimat sederhana menggunakan minimal 2 kata target di setiap ronde.',
      },
      Medium: {
        wordCount: '7 kosakata dan Phrasal Verbs populer beserta pasangan kata alaminya (collocations).',
        storyStyle: 'Cerita naratif menarik (6–8 kalimat) yang menunjukkan bagaimana kata-kata tersebut hidup dalam konteks.',
        productionTask: 'Tantang pemain menjawab pertanyaan skenario dengan wajib menyisipkan minimal 3 kata target secara tepat.',
      },
      Hard: {
        wordCount: '8–10 ekspresi tingkat lanjut (Idioms, C1 Verbs, Professional Collocations) beserta nuansa formal/informalnya.',
        storyStyle: 'Artikel/cerita berkelas (8–10 kalimat) dengan pemakaian bahasa yang kaya.',
        productionTask: 'Tantang pemain menyusun paragraf argumen atau cerita pendek sendiri yang menggabungkan minimal 4 ekspresi target tanpa terdengar dipaksakan.',
      },
    },
    suggestions: [
      'Phrasal Verbs yang paling sering dipakai native speaker di tempat kerja',
      'Kosakata penting untuk briefing HSE, inspeksi, dan laporan insiden',
      'Kosakata ngobrol santai sehari-hari (Daily Small Talk & Hangout)',
      'Collocations profesional untuk rapat, negosiasi, dan presentasi ide',
      'Kosakata tentang teknologi AI, pemrograman, dan produktivitas modern',
    ],
  },
  {
    id: 'impromptu-speaking',
    category: 'language',
    skill: 'speaking',
    title: 'Impromptu 1-Minute Pitch (PREP)',
    icon: '🎙️',
    color: 'linear-gradient(135deg, #e11d48, #be123c)',
    tag: '60s PREP Timer + Q&A',
    description: 'Latih bicara spontan 60 detik yang tajam dan meyakinkan dengan kerangka PREP (Point–Reason–Example–Point) + pertanyaan dadakan.',
    webLabType: 'pitch',
    topicMode: 'topic',
    topicLabel: 'Topik Tantangan Pitch Spontan',
    topicPlaceholder: 'Contoh: Satu kebiasaan terbaik yang mengubah hidupku, atau mengapa fokus adalah skill termahal...',
    defaultInteraction: 'voice',
    uniqueMechanic: 'Kerangka deduktif cepat PREP + simulasi pertanyaan dadakan (Q&A On-the-Spot) setelah pitch.',
    levelHints: {
      Low: 'Topik keseharian/hobi, susun 4 kalimat utuh dengan kerangka P–R–E–P',
      Medium: 'Topik profesional/opini kerja, gunakan PREP lengkap + kata transisi yang elegan',
      Hard: 'Topik dilematis/eksekutif + sesi sanggahan Q&A mendadak untuk menguji ketenangan',
    },
    levelSpecs: {
      Low: {
        prepTarget: '4 kalimat lugas: 1 kalimat Point, 1 kalimat Reason, 1 kalimat Example pribadi, 1 kalimat Point penutup.',
        qnaChallenge: '1 pertanyaan lanjutan yang ramah untuk membantu pemain memperjelas contohnya.',
        polishLevel: 'Rapikan kalimat pemain menjadi versi yang jelas dan mudah diucapkan dalam 45–60 detik.',
      },
      Medium: {
        prepTarget: '6–8 kalimat terstruktur dengan kata penghubung profesional (First of all, The main reason is, For instance, Therefore).',
        qnaChallenge: '1 pertanyaan uji spontan ("Bagaimana jika dalam situasi X?") yang menuntut respon cepat.',
        polishLevel: 'Berikan perbandingan antara versi asli pemain vs Versi Polished yang lebih berwibawa.',
      },
      Hard: {
        prepTarget: 'Pitch eksekutif padat (60–90 detik) yang menggabungkan argumen tajam, bukti konkret/angka, dan penutup yang berkesan.',
        qnaChallenge: 'Pertanyaan sanggahan kritis ala panelis/manajer untuk menguji konsistensi argumen pemain di bawah tekanan.',
        polishLevel: 'Bedah retorika, pilihan diksi persuasif, dan berikan naskah Model Pitch kelas eksekutif.',
      },
    },
    suggestions: [
      'Satu kebiasaan kecil yang paling berdampak besar pada produktivitasku',
      'Mengapa kemampuan komunikasi terstruktur sama pentingnya dengan keahlian teknis',
      'Teknologi atau aplikasi yang paling membantu pekerjaanku sehari-hari',
      'Jika diberi waktu 1 jam ekstra setiap hari, keterampilan apa yang wajib dipelajari?',
      'Mengapa budaya keselamatan (safety culture) harus dimulai dari kesadaran diri, bukan sekadar takut sanksi',
    ],
  },

  // =========================================================================
  // KATEGORI 5: ANALISIS TEKS & REKONSTRUKSI NASKAH (3 Game Baru dari asset/promt*.md)
  // =========================================================================
  {
    id: 'atomic-fact-extraction',
    category: 'analysis',
    skill: 'logic',
    title: 'Ekstraksi Fakta Atomic (Tanpa Kutipan)',
    icon: '🔬',
    color: 'linear-gradient(135deg, #0f766e, #0d9488)',
    tag: 'Satu Fakta = Satu Poin',
    description: 'Bedah teks sumber dan ekstrak SEMUA fakta eksplisit secara atomic (tidak boleh digabung, tidak boleh dirangkum, tanpa opini luar).',
    webLabType: 'analysis',
    topicMode: 'source',
    topicLabel: 'Tempel Teks Sumber yang Ingin Dianalisis (Atau Pilih Topik Simulasi)',
    topicPlaceholder: 'Tempel (paste) artikel, laporan, atau transkrip di sini untuk diekstrak seluruh fakta atomic-nya — atau pilih topik agar AI menyiapkan teks uji...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Protokol Ketat Promt Formal: Ekstraksi mentah 100% fakta eksplisit lebih dulu, baru pengelompokan topik (1 fakta = 1 poin atomic).',
    levelHints: {
      Low: 'Mode Latihan: AI menyajikan teks pendek, kamu berlatih memecah kalimat menjadi poin fakta atomic',
      Medium: 'Mode Co-Analysis: Bedah teks menengah, pisahkan fakta atomic vs generalisasi/opini',
      Hard: 'Full Ekstraksi Formal (Zero Loss): Ekstrak 100% fakta atomic dari teks panjang/inputmu tanpa satu pun detail terlewat',
    },
    levelSpecs: {
      Low: {
        workflowMode: 'Mode Latihan Terpandu: Jika pemain belum menempelkan teks panjang, sajikan 1 paragraf padat (4–5 kalimat) tentang topik fokus, lalu minta pemain memecahnya menjadi poin-poin fakta atomic (1 fakta = 1 poin).',
        strictness: 'Ajarkan cara memecah 1 kalimat majemuk yang memuat 2–3 informasi menjadi poin-poin terpisah.',
        outputRule: 'Tampilkan perbandingan antara ekstraksi pemain vs daftar lengkap Fakta Atomic yang seharusnya teridentifikasi.',
      },
      Medium: {
        workflowMode: 'Mode Audit Ketelitian: Sajikan/gunakan teks 2 paragraf yang kaya angka, kondisi, dan sebab-akibat. Uji kemampuan pemain mengekstrak seluruh detail tanpa mencampur opini.',
        strictness: 'Dilarang menggabungkan dua informasi dalam satu poin dan dilarang menghilangkan detail kecil (angka, satuan, nama, urutan).',
        outputRule: 'Hitung persentase kelengkapan fakta atomic yang berhasil ditangkap pemain dan rincikan poin mana yang masih tergabung atau terlewat.',
      },
      Hard: {
        workflowMode: 'Mode Ekstraksi Penuh Berstandar "Promt Formal": Ekstrak SEMUA informasi eksplisit dari teks sumber (Ringkasan 3–5 kalimat -> Daftar Topik N -> Rincian 1..N poin atomic per topik -> Informasi tersirat terpisah).',
        strictness: 'Satu fakta = satu poin atomic. Jika ada 30, 50, atau 100 fakta, tuliskan semuanya sampai tuntas tanpa merangkum dan tanpa menambah interpretasi di luar teks.',
        outputRule: 'Sajikan hasil ekstraksi secara lengkap, lalu berikan kuis verifikasi ketelitian kepada pemain atas fakta-fakta krusial di dalamnya.',
      },
    },
    suggestions: [
      'Laporan Investigasi Insiden Keselamatan Kerja (HSE) & Kronologi Teknis',
      'Artikel Ilmiah tentang Mekanisme Tidur Dalam, Hippocampus & Konsolidasi Memori',
      'Transkrip Penjelasan Strategi Ekonomi, Inflasi & Kebijakan Suku Bunga',
      'Dokumen Prosedur Standar Operasional (SOP) Evakuasi & Penanganan Bahaya',
      'Ringkasan Riset Produktivitas Kerja & Dampak Distraksi Digital pada Otak',
    ],
  },
  {
    id: 'evidence-quote-extraction',
    category: 'analysis',
    skill: 'logic',
    title: 'Analisis Teks & Bukti Kutipan ("...")',
    icon: '📑',
    color: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    tag: 'Evidence-Based Audit',
    description: 'Ekstrak setiap fakta atomic dari naskah dan WAJIB sertakan kutipan kalimat asli ("...") sebagai bukti eksplisit untuk setiap poin.',
    webLabType: 'analysis',
    topicMode: 'source',
    topicLabel: 'Tempel Teks untuk Audit Bukti Kutipan (Atau Pilih Topik Simulasi)',
    topicPlaceholder: 'Tempel (paste) teks yang ingin diaudit dengan bukti kutipan langsung ("..."), atau pilih topik simulasi di atas...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Protokol Ketat Promt Kutip: Setiap 1 poin fakta atomic WAJIB diikuti kutipan persis ("...") dari teks asli.',
    levelHints: {
      Low: 'Pasangkan klaim/fakta atomic dengan potongan kutipan bukti ("...") yang tepat dari paragraf pendek',
      Medium: 'Ekstrak fakta + kutipan bukti dari teks menengah & deteksi klaim tanpa dasar teks (halusinasi)',
      Hard: 'Full Evidence Extraction: Bedah seluruh topik & poin fakta (1..N) lengkap dengan kutipan asli ("...") di bawah tiap poin',
    },
    levelSpecs: {
      Low: {
        evidenceRule: 'Sajikan teks pendek (1 paragraf) dan minta pemain menuliskan minimal 4 fakta atomic beserta kutipan kalimat/potongan kalimat aslinya dalam tanda kutip ("...").',
        verificationFocus: 'Pastikan kutipan yang diambil spesifik, relevan, dan benar-benar membuktikan poin tersebut.',
        antiHallucination: 'Latih pemain membedakan antara apa yang tertulis eksplisit di teks vs asumsi di kepala sendiri.',
      },
      Medium: {
        evidenceRule: 'Sajikan teks 2 paragraf + beberapa pernyataan jebakan. Pemain harus membuktikan mana pernyataan yang punya bukti kutipan ("...") dan mana yang tidak ada di teks.',
        verificationFocus: 'Satu kalimat kompleks yang memuat beberapa fakta harus dipecah menjadi beberapa poin terpisah, masing-masing dengan kutipan pendukungnya.',
        antiHallucination: 'Pertahankan tingkat kepastian kata asli ("mungkin/sering/bisa" tidak boleh diubah menjadi "pasti/selalu").',
      },
      Hard: {
        evidenceRule: 'Jalankan protokol "PROMPT ANALISIS TEKS DENGAN BUKTI KUTIPAN" secara penuh pada teks yang diberikan: Ringkasan (3–5 kalimat) -> Daftar N Topik -> Poin 1..N per topik di mana setiap poin WAJIB diikuti baris kutipan `"Kutipan teks asli"` -> Informasi tersirat berbasis kutipan.',
        verificationFocus: 'Tidak boleh membatasi jumlah poin dan tidak boleh merangkum beberapa kalimat menjadi generalisasi.',
        antiHallucination: 'Zero Hallucination & 100% Traceable ke kalimat sumber, lalu uji ketajaman pemain dengan pertanyaan audit bukti.',
      },
    },
    suggestions: [
      'Audit Kontrak Kerja / Klausul Kesepakatan Proyek & Kewajiban Pihak',
      'Analisis Artikel Medis & Neurosains dengan Bukti Kutipan Eksplisit',
      'Bedah Transkrip Pernyataan Narasumber / Wawancara Tokoh',
      'Audit Laporan Keuangan & Klaim Performa Tahunan Perusahaan',
      'Evaluasi Pedoman Keselamatan Alat Berat & Syarat Operasional Lapangan',
    ],
  },
  {
    id: 'modular-transcript-reconstruction',
    category: 'analysis',
    skill: 'recall',
    title: 'Rekonstruksi Transkrip & Modul 5 Pilar',
    icon: '🏛️',
    color: 'linear-gradient(135deg, #be185d, #9d174d)',
    tag: 'Master Prompt 2.0 & 3.0',
    description: 'Transformasi transkrip lisan atau naskah mentah menjadi Paragraf Narasi Utuh + Poin Analisis 7 Elemen + Arsitektur Modul 5 Pilar (Zero Info Loss).',
    webLabType: 'analysis',
    topicMode: 'source',
    topicLabel: 'Tempel Transkrip / Naskah Sumber (Atau Pilih Topik Simulasi)',
    topicPlaceholder: 'Tempel transkrip video/rekaman/buku mentah yang ingin direkonstruksi secara utuh, atau pilih topik latihan...',
    defaultInteraction: 'chat',
    uniqueMechanic: 'Gabungan Master Prompt 2.0 (Paragraf Utuh + Poin Mendalam) & 3.0 (Struktur 5 Pilar Adaptif + Diagram Mermaid + Toolkit).',
    levelHints: {
      Low: 'Rapikan transkrip lisan yang patah-patah menjadi Paragraf Mengalir + Poin Penting tanpa mengurangi isi',
      Medium: 'Rekonstruksi Ganda (Paragraf Narasi Utuh + Poin Analisis 7 Elemen: Definisi, Mekanisme, Kasus, Analogi, Batasan)',
      Hard: 'Arsitektur 5 Pilar Penuh (Banner, Narasi Utuh, Analisis 7 Elemen, Diagram Alir Mermaid + Prosedur, Toolkit & Glosarium)',
    },
    levelSpecs: {
      Low: {
        reconstructionScope: 'Transformasi Transkrip Lisan ke Tulisan Rapi: Bersihkan filler/kata berulang akibat gagap transkripsi tanpa memotong satu pun informasi, angka, atau contoh.',
        dualComponentRule: 'Hasilkan (1) Teks Paragraf Narasi Mengalir dan (2) Daftar Poin Penting Kronologis.',
        interactiveTask: 'Sajikan cuplikan transkrip mentah untuk dirapikan bersama pemain atau langsung olah transkrip yang ditempel pemain.',
      },
      Medium: {
        reconstructionScope: 'Protokol Dua Komponen Sama-Sama Utuh (Standar promt2.0): (1) Teks Paragraf Lengkap dari awal sampai akhir, dan (2) Poin-Poin Penting Terstruktur yang memuat Definisi, Mekanisme, Alasan/Konteks, Studi Kasus, Analogi, Aturan/Batasan, serta Angka+Satuan+Konteks.',
        dualComponentRule: 'DILARANG meringkas bagian Poin-Poin Penting dengan alasan sudah ditulis di bagian Paragraf — keduanya harus sama-sama 100% lengkap.',
        interactiveTask: 'Bedah kelengkapan 7 elemen analisis dan uji pemahaman pemain atas struktur materi tersebut.',
      },
      Hard: {
        reconstructionScope: 'Arsitektur Modul Pengetahuan 5 Pilar Adaptif (Standar Master Prompt 3.0): (1) Banner & Navigasi, (2) Teks Narasi Lengkap & Mengalir, (3) Poin Analisis Mendalam 7 Elemen, (4) Visualisasi Diagram Alir Mermaid (`mermaid`) & Prosedur Langkah demi Langkah, (5) Toolkit Aksi / Template Siap Pakai & Glosarium.',
        dualComponentRule: 'Zero Information Loss (Substansi 100% Utuh) + Protokol Double-Check (Audit kelengkapan 5 pilar & rekonsiliasi cakupan materi).',
        interactiveTask: 'Bangun modul pengetahuan berstandar buku terbitan tinggi dari naskah/topik pemain dan ajukan pertanyaan sintesis tingkat lanjut.',
      },
    },
    suggestions: [
      'Transkrip Kuliah / Podcast tentang Cara Kerja Otak, Kebiasaan & Fokus',
      'Materi Pelatihan K3 / HSE Lapangan: Identifikasi Bahaya & Pengendalian Risiko',
      'Catatan Buku Non-Fiksi tentang Strategi Komunikasi, Negosiasi & Kepemimpinan',
      'Transkrip Penjelasan Teknis Arsitektur AI, Python & Automasi Kerja',
      'Naskah Materi Manajemen Keuangan Pribadi, Investasi & Psikologi Uang',
    ],
  },
];

// === SUBKATEGORI & TOPIK EKSKLUSIF SPESIFIK PER GAME (21 GAME × 3 SUBKATEGORI × 6 TOPIK = 378 TOPIK KHUSUS) ===
const MODULE_EXCLUSIVE_SUBCATEGORIES = {
  'story-echo-retell': [
    {
      nameId: 'Cerita Aktivitas Harian & Rumah',
      nameEn: 'Daily Routines & Home Stories',
      topicsId: [
        'Rutinitas pagi Andi di kamar mandi (sabun, shampo terlalu banyak, bilas air, isi bak mandi, sikat gigi)',
        'Menyiapkan sarapan cepat saat hampir kesiangan berangkat kerja',
        'Mencari kunci motor yang terselip sebelum keluar rumah',
        'Membereskan meja kerja dan menyeduh kopi saat hujan sore',
        'Belanja kebutuhan mingguan di minimarket dengan daftar mendadak berubah',
        'Merawat tanaman di halaman lalu membersihkan peralatan berkebun',
      ],
      topicsEn: [
        'Andi’s morning bathroom routine (soap, too much shampoo, rinsing with water, bathtub, toothbrush)',
        'Making a quick breakfast when running late for work',
        'Looking for misplaced motorbike keys before leaving home',
        'Tidying up the desk and brewing coffee during an afternoon rain',
        'Quick grocery run when the shopping list suddenly changes',
        'Watering garden plants and cleaning up the tools afterward',
      ],
    },
    {
      nameId: 'Cerita Nongkrong, Jalan-Jalan & Sosial',
      nameEn: 'Hangouts, Travel & Social Stories',
      topicsId: [
        'Nongkrong santai bersama teman di taman lalu pindah mencari tempat berteduh',
        'Salah naik peron KRL saat perjalanan menuju tempat janjian',
        'Mencoba warung soto lokal baru bersama rekan kerja saat jam makan siang',
        'Mengembalikan barang teman yang tertinggal di kafe sebelum pulang',
        'Bermain bulu tangkis sore di lapangan komplek dengan raket pinjaman',
        'Menunggu pesanan kopi sambil mengobrol dengan kenalan lama',
      ],
      topicsEn: [
        'Hanging out with friends at the park before moving under shelter',
        'Taking the wrong train platform on the way to meet friends',
        'Trying a hidden local soto stall with coworkers at lunch',
        'Returning a friend’s forgotten item at a cafe before heading home',
        'Playing evening badminton at the neighborhood court with a borrowed racket',
        'Waiting for coffee orders while catching up with an old acquaintance',
      ],
    },
    {
      nameId: 'Cerita Kejadian Kerja & Lapangan HSE',
      nameEn: 'Workplace & Field Incident Stories',
      topicsId: [
        'Penanganan kebocoran kecil pipa air di area gudang sebelum briefing',
        'Printer kantor mendadak macet tepat 10 menit sebelum rapat dimulai',
        'Pengecekan APD dan temuan kabel terkelupas saat inspeksi pagi',
        'Pergantian jadwal pengiriman logistik karena truk datang lebih awal',
        'Lampu ruang rapat padam sebentar lalu dialihkan ke ruang sebelah',
        'Koordinasi cepat tim lapangan saat hujan deras turun tiba-tiba',
      ],
      topicsEn: [
        'Handling a minor water pipe leak in the warehouse before briefing',
        'Office printer jamming 10 minutes before a presentation meeting',
        'PPE check and spotting a frayed cable during morning inspection',
        'Logistics schedule shift because the delivery truck arrived early',
        'Meeting room power flicker forcing a quick move to the next room',
        'Rapid field team coordination when heavy rain hits unexpectedly',
      ],
    },
  ],
  'story-chain-memory': [
    {
      nameId: 'Rutinitas Harian & Situasi Rumah',
      nameEn: 'Daily Routines & Home Situations',
      topicsId: [
        'Rutinitas pagi di kamar mandi (sabun, shampo, air, bak mandi, sikat gigi)',
        'Memasak sarapan di dapur (wajan, minyak, telur, garam, piring)',
        'Bersiap berangkat kerja (kunci motor, helm, jaket, dompet, sepatu)',
        'Membersihkan kamar tidur (sapu, kemoceng, sprei, bantal, pewangi)',
        'Menyeduh kopi sore sambil hujan (ketel, kopi, gula, cangkir, payung)',
        'Belanja cepat di minimarket (keranjang, roti, susu, kasir, struk)',
      ],
      topicsEn: [
        'Morning bathroom routine (soap, shampoo, water, bathtub, toothbrush)',
        'Cooking breakfast in the kitchen (pan, oil, egg, salt, plate)',
        'Getting ready for work (house key, helmet, jacket, wallet, shoes)',
        'Tidying up the bedroom (broom, duster, bedsheet, pillow, air freshener)',
        'Making afternoon coffee in the rain (kettle, coffee, sugar, mug, umbrella)',
        'Quick grocery run (basket, bread, milk, cashier, receipt)',
      ],
    },
    {
      nameId: 'Aktivitas Kantor, Lapangan & HSE',
      nameEn: 'Office, Field & HSE Operations',
      topicsId: [
        'Inspeksi keselamatan lapangan (helm proyek, rompi, sarung tangan, APAR, laporan)',
        'Persiapan presentasi rapat (laptop, kabel HDMI, proyektor, catatan, kopi)',
        'Penanganan kebocoran pipa kecil (kunci inggris, kran, ember, lap, segel)',
        'Briefing pagi tim operasional (papan tulis, spidol, jadwal, target, tanda tangan)',
        'Pengiriman paket logistik (kardus, lakban, timbangan, resi, kurir)',
        'Pertolongan pertama luka ringan (kotak P3K, alkohol, kasa, plester, sarung tangan)',
      ],
      topicsEn: [
        'Field safety inspection (hard hat, vest, gloves, fire extinguisher, report)',
        'Meeting presentation setup (laptop, HDMI cable, projector, notes, coffee)',
        'Fixing a minor pipe leak (wrench, valve, bucket, rag, seal)',
        'Morning operations briefing (whiteboard, marker, schedule, target, sign-off)',
        'Logistics parcel dispatch (box, tape, scale, tracking label, courier)',
        'Minor wound first aid (first-aid kit, antiseptic, gauze, bandage, gloves)',
      ],
    },
    {
      nameId: 'Kombinasi Kata Kejutan & Lintas Situasi',
      nameEn: 'Surprise Cross-Context Word Chains',
      topicsId: [
        'Kombinasi rumah & kantor (payung, printer, pisang, kunci, lift)',
        'Kombinasi perjalanan & teknologi (tiket, baterai, peta, kopi, kamera)',
        'Kombinasi olahraga & dapur (sepatu lari, botol minum, handuk, blender, pisang)',
        'Kombinasi hujan & pekerjaan (jas hujan, sinyal, modem, lampu senter, dokumen)',
        'Kombinasi pasar & bengkel (bawang, obeng, kantong plastik, oli, uang pas)',
        'Kombinasi liburan & darurat (koper, paspor, obat flu, taksi, colokan)',
      ],
      topicsEn: [
        'Home & office mix (umbrella, printer, banana, key, elevator)',
        'Travel & tech mix (ticket, battery, map, coffee, camera)',
        'Workout & kitchen mix (running shoes, bottle, towel, blender, banana)',
        'Rain & work mix (raincoat, signal, router, flashlight, document)',
        'Market & workshop mix (onion, screwdriver, bag, oil, exact cash)',
        'Holiday & emergency mix (suitcase, passport, cold medicine, taxi, adapter)',
      ],
    },
  ],
  'memory-span': [
    {
      nameId: 'Deretan Angka, PIN & Kode Keamanan',
      nameEn: 'Number Sequences, PINs & Security Codes',
      topicsId: [
        'Angka acak 2 digit, PIN keamanan berantai & kode OTP transaksi',
        'Deretan nomor telepon darurat, ekstensi kantor & nomor loker proyek',
        'Kombinasi kode brankas, nomor seri mesin & kode gudang logistik',
        'Urutan koordinat lantai, blok gedung, nomor ruangan & jam patroli',
        'Rangkaian tanggal penting proyek, nomor kontrak & persentase target',
        'Kombinasi plat nomor kendaraan operasional & jam keluar-masuk pos',
      ],
      topicsEn: [
        '2-digit random numbers, chained security PINs & transaction OTP codes',
        'Emergency phone numbers, office extensions & project locker numbers',
        'Vault combinations, machine serial numbers & logistics warehouse codes',
        'Floor coordinates, building blocks, room numbers & patrol timestamps',
        'Key project dates, contract IDs & target completion percentages',
        'Operational vehicle license plates & gate check-in/check-out times',
      ],
    },
    {
      nameId: 'Checklist Lapangan HSE, APD & Operasional',
      nameEn: 'HSE Field Checklists, PPE & Operations',
      topicsId: [
        'Urutan pemakaian Alat Pelindung Diri (APD) & kode zona bahaya HSE',
        'Checklist 7 langkah isolasi energi Lockout Tagout (LOTO) mesin pabrik',
        'Jadwal keberangkatan pesawat, nomor gate, terminal & kota tujuan',
        'Urutan kode bahan kimia berbahaya (MSDS), suhu simpan & nomor rak',
        'Rangkaian titik kumpul evakuasi (Assembly Point) & kanal radio HT',
        'Urutan pemeriksaan pra-operasi crane, tekanan hidrolik & beban maksimal',
      ],
      topicsEn: [
        'Personal Protective Equipment (PPE) sequence & HSE hazard zone codes',
        '7-step Lockout Tagout (LOTO) energy isolation checklist for factory machines',
        'Flight departure schedules, gate numbers, terminals & destination cities',
        'Hazardous chemical (MSDS) codes, storage temperatures & rack numbers',
        'Evacuation Assembly Point sequences & walkie-talkie radio channels',
        'Pre-operation crane inspection items, hydraulic pressure & max load limits',
      ],
    },
    {
      nameId: 'Daftar Belanja, Kosakata Teknis & Instruksi',
      nameEn: 'Shopping Lists, Technical Terms & Instructions',
      topicsId: [
        'Daftar belanjaan mingguan, takaran gram/liter & harga per item',
        'Istilah pemrograman Python, fungsi library AI & tipe struktur data',
        'Urutan komponen perangkat keras server, kapasitas RAM & alamat port',
        'Pesanan menu katering rapat untuk 6 divisi beserta catatan alergi',
        'Rangkaian nama klien, jabatan, perusahaan & jam jadwal presentasi',
        'Daftar suku cadang bengkel, ukuran kunci pas (mm) & jumlah stok',
      ],
      topicsEn: [
        'Weekly grocery items, gram/liter measurements & unit prices',
        'Python programming keywords, AI library functions & data structures',
        'Server hardware components, RAM capacities & network port numbers',
        'Meeting catering orders for 6 departments with dietary restrictions',
        'Client names, job titles, companies & presentation time slots',
        'Workshop spare parts, wrench sizes (mm) & remaining stock counts',
      ],
    },
  ],
  'active-recall': [
    {
      nameId: 'Neurosains, Memori Otak & Kesehatan Biologis',
      nameEn: 'Neuroscience, Brain Memory & Biology',
      topicsId: [
        'Bagaimana otak membentuk kebiasaan baru melalui Neuroplasticity & Mielinisasi akson',
        'Mengapa tidur dalam (deep sleep) mengaktifkan sistem glimfatik pembersih racun otak',
        'Mekanisme kerja hormon dopamin dalam mengatur motivasi vs kecanduan layar',
        'Proses konsolidasi memori dari Hippocampus ke Neokorteks saat malam hari',
        'Bagaimana olahraga aerobik memicu protein BDNF yang menumbuhkan sel saraf baru',
        'Cara kerja sistem imun adaptif dan sel memori T dalam mengenali patogen virus',
      ],
      topicsEn: [
        'How the brain builds habits through Neuroplasticity and axon myelination',
        'Why deep sleep activates the glymphatic system to clear metabolic brain waste',
        'How dopamine regulates drive and motivation vs screen addiction loops',
        'Memory consolidation from the Hippocampus to the Neocortex overnight',
        'How aerobic exercise triggers BDNF protein to grow new neural connections',
        'How adaptive immunity and memory T-cells recognize viral pathogens',
      ],
    },
    {
      nameId: 'Keselamatan Industri (HSE), Teknik & Sistem',
      nameEn: 'Industrial Safety (HSE), Engineering & Systems',
      topicsId: [
        'Prinsip Swiss Cheese Model (James Reason) dalam pencegahan kecelakaan kerja fatal',
        'Mengapa plastik polietilena pada Safety Helmet mengalami kerapuhan UV setelah 3-5 tahun',
        'Mekanisme bahaya gas H2S dan kekurangan oksigen di dalam Ruang Terbatas (Confined Space)',
        'Hierarki Pengendalian Risiko K3: Eliminasi, Substitusi, Rekayasa Teknik, Administrasi & APD',
        'Cara kerja pemutus arus bocor (ELCB/RCD) mencegah sengatan listrik mematikan',
        'Fenomena kelelahan logam (metal fatigue) pada struktur jembatan dan alat angkat berat',
      ],
      topicsEn: [
        'James Reason’s Swiss Cheese Model in preventing catastrophic workplace accidents',
        'Why polyethylene in Safety Helmets suffers UV embrittlement after 3 to 5 years',
        'H2S gas hazards and oxygen depletion mechanisms inside Confined Spaces',
        'The 5-step Hierarchy of Hazard Controls: Elimination to PPE',
        'How Earth Leakage Circuit Breakers (ELCB/RCD) prevent fatal electric shocks',
        'Metal fatigue mechanisms in bridge structures and heavy lifting equipment',
      ],
    },
    {
      nameId: 'Teknologi AI, Ekonomi & Sains Terapan',
      nameEn: 'AI Technology, Economics & Applied Science',
      topicsId: [
        'Cara kerja Large Language Models (LLM) memprediksi probabilitas token dan memicu halusinasi',
        'Mekanisme transmisi suku bunga bank sentral terhadap inflasi, kredit, dan daya beli',
        'Bagaimana enkripsi asimetris (Public Key & Private Key) mengamankan transaksi perbankan',
        'Prinsip kerja baterai Lithium-Ion, degradasi siklus cas, dan risiko thermal runaway',
        'Efek jaringan (Network Effect) dan skala ekonomi pada pertumbuhan platform teknologi',
        'Bagaimana indeks glikemik makanan memengaruhi lonjakan insulin dan rasa kantuk siang hari',
      ],
      topicsEn: [
        'How Large Language Models (LLMs) predict token probabilities and hallucinate',
        'How central bank interest rates transmit to inflation, credit, and purchasing power',
        'How asymmetric encryption (Public & Private Keys) secures banking transactions',
        'Lithium-Ion battery chemistry, charge cycle degradation, and thermal runaway risks',
        'Network effects and economies of scale in digital platform growth',
        'How dietary glycemic index impacts insulin spikes and afternoon fatigue',
      ],
    },
  ],
  'listening-practice': [
    {
      nameId: 'Briefing Lapangan HSE & Pengumuman Operasional',
      nameEn: 'HSE Field Briefings & Operational Announcements',
      topicsId: [
        'Briefing pagi HSE tentang perubahan jalur evakuasi, titik kumpul & izin kerja panas',
        'Pengumuman perubahan gate, jam boarding, kuota bagasi & kompensasi di bandara',
        'Instruksi darurat kepala pabrik tentang pemadaman listrik bergilir & prosedur genset',
        'Laporan cuaca ekstrem di area tambang/proyek dan batas kecepatan maksimum kendaraan',
        'Pengarahan supervisor gudang mengenai aturan bongkar muat forklift & zona pejalan kaki',
        'Pemberitahuan pemeliharaan jaringan server kantor pada akhir pekan & jadwal backup data',
      ],
      topicsEn: [
        'Morning HSE briefing on evacuation route changes, assembly points & hot work permits',
        'Airport announcement on gate changes, boarding times, baggage limits & vouchers',
        'Plant manager emergency briefing on scheduled power outages & generator protocols',
        'Severe weather bulletin at a project site and revised vehicle speed limits',
        'Warehouse supervisor briefing on forklift loading rules and pedestrian zones',
        'IT announcement on weekend server maintenance windows and mandatory data backups',
      ],
    },
    {
      nameId: 'Laporan Eksperimen, Medis & Data Riset',
      nameEn: 'Experiment Reports, Medical & Research Data',
      topicsId: [
        'Laporan eksperimen fokus pagi 90 menit & dampaknya pada penurunan kesalahan kerja',
        'Penjelasan dokter tentang protokol hidrasi harian, dosis kafein & ritme sirkadian',
        'Rincian hasil uji laboratorium kualitas udara pabrik, kadar debu PM2.5 & batas aman',
        'Paparan analis keuangan tentang kuartal penjualan, pos pembengkakan biaya & efisiensi',
        'Temuan audit keselamatan tahunan: jumlah near-miss, divisi terbaik & target kuartal depan',
        'Penjelasan ahli gizi tentang komposisi protein, serat, dan waktu makan pekerja shift malam',
      ],
      topicsEn: [
        '90-minute morning focus experiment report and its impact on error reduction',
        'Doctor’s briefing on daily hydration protocols, caffeine timing & circadian rhythms',
        'Lab test report on factory air quality, PM2.5 dust levels & safety thresholds',
        'Financial analyst briefing on quarterly sales, cost overruns & efficiency targets',
        'Annual safety audit findings: near-miss counts, top department & next quarter goals',
        'Nutritionist briefing on protein intake, fiber, and meal timing for night-shift workers',
      ],
    },
    {
      nameId: 'Instruksi Teknis, Ralat Jadwal & Pesan Suara',
      nameEn: 'Technical Briefings, Schedule Revisions & Voicemails',
      topicsId: [
        'Instruksi darurat rilis patch keamanan aplikasi dari CTO beserta koreksi jam deploy',
        'Pesan suara klien yang meralat jumlah pesanan unit, alamat gudang & tanggal kirim',
        'Panduan lisan teknisi senior tentang urutan kalibrasi sensor gas detektor portabel',
        'Rangkuman rapat komite proyek tentang pemindahan anggaran dari gedung A ke gedung B',
        'Instruksi koordinator acara mengenai perubahan susunan pembicara & ruangan workshop',
        'Laporan lisan kepala logistik tentang keterlambatan kontainer & opsi pengiriman udara',
      ],
      topicsEn: [
        'CTO urgent briefing on security patch deployment with a revised rollout time',
        'Client voicemail revising order quantities, warehouse address & delivery date',
        'Senior technician audio guide on calibrating portable gas detector sensors',
        'Project committee summary on reallocating budget from Building A to Building B',
        'Event coordinator instructions on speaker lineup changes and workshop room swaps',
        'Logistics head verbal report on container delays and air-freight backup options',
      ],
    },
  ],
  'recall-percakapan': [
    {
      nameId: 'Dialog Koordinasi Kerja & Perubahan Rencana',
      nameEn: 'Work Coordination & Plan Revision Dialogues',
      topicsId: [
        'Diskusi 2 rekan kerja tentang perubahan jadwal meeting & redistribusi tugas tim produk',
        'Inspeksi lapangan antara petugas HSE dan supervisor kontraktor soal temuan kabel terbuka',
        'Koordinasi mendadak antara panitia acara soal lonjakan peserta workshop, ruangan & katering',
        'Percakapan manajer proyek dan kepala gudang tentang keterlambatan pengiriman material',
        'Dialog serah-terima shift (shift handover) antara dua teknisi ruang kontrol pabrik',
        'Obrolan dua engineer yang membagi tugas perbaikan bug aplikasi sebelum rilis besok pagi',
      ],
      topicsEn: [
        'Two coworkers discussing a meeting reschedule and product task redistribution',
        'Field inspection dialogue between an HSE officer and a contractor supervisor on exposed wiring',
        'Urgent coordination between event organizers on workshop attendee surge & catering',
        'Project manager and warehouse lead discussing material delivery delays',
        'Shift handover dialogue between two factory control room technicians',
        'Two engineers splitting critical bug-fix tasks before tomorrow morning’s release',
      ],
    },
    {
      nameId: 'Dialog Negosiasi Klien, Vendor & Anggaran',
      nameEn: 'Client, Vendor & Budget Negotiation Dialogues',
      topicsId: [
        'Negosiasi ruang lingkup fitur aplikasi, biaya tambahan & tenggat waktu dengan klien',
        'Tawar-menawar harga pengadaan 200 helm keselamatan & jadwal pengiriman bertahap dengan vendor',
        'Diskusi antara kepala divisi dan bagian keuangan soal revisi anggaran pelatihan tahunan',
        'Percakapan pemilik toko dan pemasok bahan baku mengenai penggantian barang yang rusak',
        'Dialog konsultasi antara arsitek dan pemilik rumah yang mengubah desain ruang kerja',
        'Kesepakatan antara pimpinan tim dan klien mengenai jadwal kompensasi maintenance server',
      ],
      topicsEn: [
        'Negotiating app feature scope, extra costs & deadlines with a client',
        'Bargaining over 200 safety helmets and phased delivery schedules with a vendor',
        'Department head and finance manager discussing annual training budget revisions',
        'Store owner and supplier resolving a damaged raw material shipment replacement',
        'Consultation dialogue between an architect and a homeowner revising office layout',
        'Team lead and client agreeing on server maintenance compensation schedules',
      ],
    },
    {
      nameId: 'Dialog Sosial, Perjalanan & Kesepakatan Harian',
      nameEn: 'Social Plans, Travel & Daily Agreements',
      topicsId: [
        'Perubahan lokasi, jam ketemuan & patungan kado ulang tahun teman karena kafe direnovasi',
        'Diskusi dua sahabat yang mengatur rute perjalanan darat, pembagian supir & penginapan',
        'Percakapan telepon antara penyewa dan pemilik kos tentang perbaikan AC & potongan biaya',
        'Obrolan dua rekan tim yang menyepakati jadwal olahraga bareng dan pembagian alat',
        'Dialog antara pasien dan staf klinik mengenai perubahan jadwal kontrol dokter & puasa lab',
        'Diskusi keluarga tentang pembagian tugas persiapan acara makan malam akhir pekan',
      ],
      topicsEn: [
        'Changing weekend meetup location, time & birthday gift split due to cafe renovation',
        'Two friends planning a road trip route, driving shifts & hotel bookings',
        'Phone call between a tenant and landlord regarding AC repair and rent deduction',
        'Two teammates agreeing on a post-work gym schedule and equipment sharing',
        'Dialogue between a patient and clinic staff on rescheduling a checkup & fasting rules',
        'Family discussion dividing tasks for a weekend dinner gathering',
      ],
    },
  ],
  'structured-speaking': [
    {
      nameId: 'Pendapat & Penjelasan Kerja / HSE (P-A-C & P-P-A-K)',
      nameEn: 'Workplace & HSE Explanations (P-A-C & P-P-A-K)',
      topicsId: [
        'Mengapa penggunaan APD (Safety Helmet & Sepatu Safety) wajib dipatuhi di area kerja',
        'Pentingnya briefing pagi (Toolbox Meeting) 10 menit sebelum memulai pekerjaan lapangan',
        'Mengapa pelaporan Near-Miss (hampir celaka) harus diapresiasi, bukan malah dihukum',
        'Bagaimana prosedur izin kerja (Work Permit) mencegah kecelakaan lintas divisi di proyek',
        'Mengapa komunikasi yang runtut dan singkat sangat krusial saat melaporkan insiden darurat',
        'Alasan mengapa istirahat mikro setiap 2 jam kerja lapangan menurunkan risiko human error',
      ],
      topicsEn: [
        'Why wearing PPE (Safety Helmet & Safety Shoes) is strictly mandatory on site',
        'The importance of a 10-minute morning Toolbox Meeting before field work',
        'Why reporting Near-Miss incidents should be rewarded rather than punished',
        'How a formal Work Permit system prevents cross-department accidents on projects',
        'Why structured, concise communication is crucial when reporting emergencies',
        'Why micro-breaks every 2 hours of field work significantly reduce human error',
      ],
    },
    {
      nameId: 'Karier, Teknologi Python/AI & Pengembangan Diri',
      nameEn: 'Career, Python/AI Tech & Self-Development',
      topicsId: [
        'Mengapa belajar Python, Data Science & AI sangat berguna untuk masa depan karier',
        'Bagaimana cara menjaga fokus kerja di tengah banyaknya distraksi notifikasi HP',
        'Mengapa kemampuan menjelaskan ide secara terstruktur lebih berharga daripada sekadar pintar sendiri',
        'Manfaat mencatat evaluasi harian selama 5 menit sebelum pulang kerja',
        'Mengapa latihan berbicara dengan suara keras jauh lebih efektif daripada latihan di dalam hati',
        'Bagaimana automasi tugas berulang membantu tim fokus pada pekerjaan yang lebih strategis',
      ],
      topicsEn: [
        'Why learning Python, Data Science & AI is highly valuable for career growth',
        'How to protect work focus amidst constant smartphone notification distractions',
        'Why explaining ideas clearly is more valuable than keeping technical knowledge to yourself',
        'The benefit of writing a 5-minute daily review before wrapping up work',
        'Why practicing speaking out loud is far more effective than rehearsing silently',
        'How automating repetitive tasks frees teams to focus on strategic work',
      ],
    },
    {
      nameId: 'Opini Keseharian, Kebiasaan & Gaya Hidup',
      nameEn: 'Everyday Opinions, Habits & Lifestyle',
      topicsId: [
        'Ceritakan satu hal paling menarik atau bermanfaat yang baru saya pelajari minggu ini',
        'Mengapa olahraga ringan 20 menit setiap hari lebih baik daripada olahraga berat tapi jarang',
        'Alasan mengapa kualitas tidur malam menentukan kestabilan emosi dan ketajaman berpikir esok hari',
        'Mengapa kebiasaan membaca buku/artikel mendalam melatih ketenangan pikiran',
        'Pentingnya memiliki dana darurat sebelum mulai mencoba instrumen investasi berisiko',
        'Mengapa mendengarkan secara aktif adalah kunci utama menjadi teman ngobrol yang menyenangkan',
      ],
      topicsEn: [
        'Share one interesting or useful thing I learned this week',
        'Why 20 minutes of daily light exercise beats occasional intense workouts',
        'Why sleep quality determines emotional stability and sharp thinking the next day',
        'How deep reading habits train mental calm and sustained attention',
        'The importance of building an emergency fund before taking investment risks',
        'Why active listening is the secret to being a great conversationalist',
      ],
    },
  ],
  'conversation-initiation': [
    {
      nameId: 'Buka Obrolan di Kantor, Proyek & Pelatihan',
      nameEn: 'Opening Conversations at Work, Sites & Workshops',
      topicsId: [
        'Berkenalan dengan rekan kerja dari divisi lain saat istirahat makan siang di kantin',
        'Membuka obrolan dengan peserta yang duduk di sebelah saat mengikuti training sertifikasi HSE',
        'Menyapa rekan kerja yang kemarin terlihat sibuk menyiapkan audit proyek lapangan',
        'Memulai obrolan ringan dengan pemateri/instruktur setelah sesi workshop selesai',
        'Menyapa anggota tim baru di hari pertamanya masuk ke divisi kita',
        'Membuka percakapan santai dengan rekan lintas cabang sambil menunggu rapat dimulai',
      ],
      topicsEn: [
        'Introducing yourself to a colleague from another division at the lunch canteen',
        'Starting a chat with the person sitting next to you at an HSE certification training',
        'Greeting a coworker who looked busy preparing for a field project audit yesterday',
        'Initiating a brief chat with the instructor right after a workshop session wraps up',
        'Welcoming a new team member on their very first day in your department',
        'Starting casual small talk with a branch colleague while waiting for a meeting to start',
      ],
    },
    {
      nameId: 'Nimbrung / Masuk ke Obrolan Teman & Tongkrongan',
      nameEn: 'Joining Group Chats & Friend Hangouts Naturally',
      topicsId: [
        'Teman baru datang ke ruang istirahat / tongkrongan dan duduk di dekatmu',
        'Nimbrung ke 2 teman yang sedang asyik membahas kemacetan dan rencana liburan akhir pekan',
        'Ikut masuk ke obrolan rekan-rekan yang sedang membicarakan pertandingan olahraga semalam',
        'Nimbrung saat teman-teman di meja makan sedang membahas rekomendasi kuliner enak',
        'Masuk ke obrolan grup yang sedang berdiskusi tentang perkembangan teknologi AI terbaru',
        'Menyapa teman lama yang tidak sengaja bertemu saat sedang mengantre kopi di kafe',
      ],
      topicsEn: [
        'A friend just arrived at the breakroom or hangout spot and sat near you',
        'Joining in when two friends are talking about traffic and weekend trip plans',
        'Jumping into a coworkers’ chat about last night’s exciting sports match',
        'Joining a lunch table conversation about the best local food spots',
        'Entering a group discussion about the latest AI tools and tech trends',
        'Greeting an old friend you unexpectedly bumped into while queuing for coffee',
      ],
    },
    {
      nameId: 'Situasi Publik, Komunitas & Acara Networking',
      nameEn: 'Public Spaces, Communities & Networking Events',
      topicsId: [
        'Membuka obrolan santai dengan sesama anggota komunitas olahraga/gym setelah latihan',
        'Menyapa tetangga baru yang sedang merapikan halaman rumah di akhir pekan',
        'Memulai percakapan dengan penumpang di sebelah saat perjalanan kereta atau pesawat luar kota',
        'Berkenalan dengan praktisi industri di meja registrasi acara seminar teknologi',
        'Membuka obrolan ringan dengan barista atau penjual buku saat suasana toko sedang tenang',
        'Menyapa rekan satu kelompok di awal kegiatan outbound atau gathering perusahaan',
      ],
      topicsEn: [
        'Starting a casual chat with a fellow gym or sports club member after a workout',
        'Greeting a new neighbor who is tidying up their front yard on the weekend',
        'Initiating small talk with the passenger next to you on an intercity train or flight',
        'Introducing yourself to an industry peer at a tech conference registration desk',
        'Making friendly small talk with a barista or bookstore clerk during a quiet hour',
        'Breaking the ice with teammates at the start of a company retreat or outbound event',
      ],
    },
  ],
  'conversation-continuation': [
    {
      nameId: 'Menyambung Cerita Teman & Pengalaman Harian',
      nameEn: 'Continuing Friends’ Stories & Daily Experiences',
      topicsId: [
        'Teman berkata: "Kemarin gue pergi ke Bandung, wah macet banget di jalan."',
        'Teman cerita: "Saya biasanya rutin olahraga lari setelah pulang kerja biar nggak gampang stres."',
        'Sahabat bilang: "Akhir pekan kemarin gue nyobain kafe baru di dekat taman kota, kopinya enak banget."',
        'Teman mengeluh santai: "Semalam gue kurang tidur gara-gara keasyikan nonton film seri sampai jam dua pagi."',
        'Kenalan berkata: "Bulan depan saya berencana ambil cuti seminggu buat pulang kampung."',
        'Teman cerita: "Gue lagi belajar masak sendiri di rumah biar lebih hemat dan sehat."',
      ],
      topicsEn: [
        'A friend says: "I went to Bandung yesterday, and the traffic was unbelievably heavy."',
        'A friend shares: "I usually go for a run after work so I don’t get stressed out easily."',
        'A friend says: "Last weekend I tried a new cafe near the city park, their coffee was amazing."',
        'A friend remarks: "I barely slept last night because I binge-watched a series until 2 AM."',
        'An acquaintance says: "Next month I’m planning to take a week off to visit my hometown."',
        'A friend shares: "I’ve been learning to cook my own meals at home to save money and eat healthier."',
      ],
    },
    {
      nameId: 'Menyambung Obrolan Rekan Kerja & Dunia Proyek',
      nameEn: 'Continuing Workplace & Project Conversations',
      topicsId: [
        'Rekan kerja berkata: "Saya sudah dua tahun kerja di bagian HSE, paling menantang itu pas di lapangan."',
        'Rekan divisi sebelah bilang: "Minggu ini tim kami lagi lembur terus karena persiapan audit tahunan."',
        'Teman kantor berkata: "Tadi pagi rapat proyeknya lumayan alot waktu bahas jadwal pengiriman alat."',
        'Rekan baru bercerita: "Sebelum pindah ke perusahaan ini, saya sempat tiga tahun kerja di proyek Kalimantan."',
        'Supervisor berkata santai: "Cuaca minggu ini panas banget ya, anak-anak di lapangan harus ekstra jaga stamina."',
        'Rekan tim bilang: "Sejak pakai template laporan yang baru, kerjaan rekap data sore jadi jauh lebih cepat."',
      ],
      topicsEn: [
        'A coworker says: "I’ve worked in HSE for two years, and field coordination is the most challenging part."',
        'A colleague says: "Our team has been working overtime all week preparing for the annual audit."',
        'An office peer says: "This morning’s project meeting got pretty intense when discussing equipment delivery."',
        'A new colleague shares: "Before joining this company, I spent three years working on a site in Kalimantan."',
        'A supervisor remarks: "The weather has been scorching this week, the field crew really needs to watch their hydration."',
        'A teammate says: "Ever since we switched to the new report template, afternoon data recaps are so much faster."',
      ],
    },
    {
      nameId: 'Menyambung Topik Belajar, Hobi & Teknologi',
      nameEn: 'Continuing Learning, Hobby & Tech Topics',
      topicsId: [
        'Kenalan baru berkata: "Awalnya saya cukup kesulitan waktu pertama kali belajar coding Python."',
        'Teman diskusi bilang: "Sekarang banyak banget pekerjaan kantor yang terbantu sejak ada AI seperti Gemini."',
        'Rekan komunitas berkata: "Saya lagi latihan berbicara di depan umum supaya nggak gampang grogi pas presentasi."',
        'Teman berkata: "Minggu lalu gue baru selesai baca buku tentang cara membangun kebiasaan kecil."',
        'Rekan kerja cerita: "Anak saya sekarang lagi senang-senangnya belajar merakit robot sederhana di sekolah."',
        'Teman tongkrongan bilang: "Gue lagi ngurangin main medsos malam-malam biar bangun pagi lebih segar."',
      ],
      topicsEn: [
        'A new acquaintance says: "I actually struggled quite a bit when I first started learning Python."',
        'A peer says: "So many office workflows have become faster ever since AI tools like Gemini came out."',
        'A community member says: "I’ve been practicing public speaking so I don’t freeze up during presentations."',
        'A friend says: "Last week I just finished reading a book on building tiny daily habits."',
        'A coworker shares: "My kid has been super excited about building simple robots at school lately."',
        'A friend says: "I’m cutting back on late-night social media scrolling so I can wake up fresher."',
      ],
    },
  ],
  'speaking-simulation': [
    {
      nameId: 'Simulasi 2 Arah di Ruang Istirahat & Lingkungan Kantor',
      nameEn: 'Two-Way Sparring in Office & Breakroom Settings',
      topicsId: [
        'Di ruang istirahat kantor, rekan kerja menyapa: "Eh, kamu sudah lama kerja di sini?"',
        'Ngobrol santai dengan anggota tim lapangan sambil minum kopi sebelum briefing pagi dimulai',
        'Duduk satu meja makan siang dengan rekan dari divisi Engineering yang baru selesai rapat proyek',
        'Menemani tamu dari cabang luar kota yang sedang menunggu jadwal pertemuan di ruang lobi',
        'Berbincang hangat dengan rekan senior tentang pengalaman awal berkarier di bidang keselamatan kerja',
        'Ngobrol sore dengan rekan satu tim setelah berhasil menyelesaikan inspeksi besar tepat waktu',
      ],
      topicsEn: [
        'In the office breakroom, a coworker greets you: "Hey, have you been working here long?"',
        'Chatting casually with a field team member over coffee before the morning briefing starts',
        'Sharing a lunch table with an Engineering colleague who just finished a project meeting',
        'Hosting a visiting colleague from an out-of-town branch in the lobby lounge',
        'Chatting warmly with a senior colleague about their early career stories in workplace safety',
        'Catching up with a teammate in the afternoon after wrapping up a major site inspection on time',
      ],
    },
    {
      nameId: 'Simulasi 2 Arah Bersama Teman & Tongkrongan',
      nameEn: 'Two-Way Sparring with Friends & Social Hangouts',
      topicsId: [
        'Ketemu teman akrab di kafe yang baru saja pulang dari perjalanan dinas luar kota selama seminggu',
        'Ikut nimbrung dan ngobrol dua arah saat 2 rekan kerja sedang membahas hobi olahraga & kebugaran',
        'Ngobrol santai di akhir pekan bersama sahabat lama tentang rencana liburan dan kuliner favorit',
        'Berdiskusi seru dengan teman tentang film, buku, atau podcast menarik yang baru ditonton minggu ini',
        'Menyambut teman baru yang dikenalkan oleh sahabatmu saat acara makan malam bersama',
        'Ngobrol di perjalanan pulang bareng teman kantor sambil membahas cara mengatasi kejenuhan kerja',
      ],
      topicsEn: [
        'Meeting a close friend at a cafe right after they returned from a week-long business trip',
        'Joining a two-way chat with two colleagues talking about sports hobbies and fitness',
        'Weekend catch-up with an old friend about travel plans and favorite local food',
        'Lively chat with a friend about an inspiring movie, book, or podcast from this week',
        'Welcoming a new friend introduced by your buddy at a group dinner',
        'Chatting on the commute home with a coworker about beating work burnout',
      ],
    },
    {
      nameId: 'Simulasi 2 Arah di Workshop, Komunitas & Networking',
      nameEn: 'Two-Way Sparring at Workshops & Networking Events',
      topicsId: [
        'Berkenalan dan membangun obrolan dua arah dengan peserta baru di acara workshop Python & AI',
        'Ngobrol dengan peserta dari perusahaan lain saat jeda istirahat pelatihan sertifikasi K3/HSE',
        'Berbincang dengan mentor komunitas tentang tips meningkatkan kelancaran bicara di depan umum',
        'Ngobrol santai dengan rekan satu kelompok saat mengerjakan studi kasus di ruang pelatihan',
        'Membangun percakapan yang akrab dengan kenalan baru di acara reuni alumni kampus/sekolah',
        'Berdiskusi santai dengan instruktur kebugaran tentang pola latihan dan istirahat yang seimbang',
      ],
      topicsEn: [
        'Meeting and building a two-way conversation with a fellow attendee at a Python & AI workshop',
        'Chatting with a participant from another company during an HSE certification coffee break',
        'Talking with a community mentor about tips for improving public speaking fluency',
        'Collaborating and chatting with a group partner during a training case-study session',
        'Building a warm conversation with a fellow alumnus at a school or university reunion',
        'Chatting with a fitness coach about balancing workout intensity and recovery',
      ],
    },
  ],
  'tactful-negotiation': [
    {
      nameId: 'Tawar-Menawar & Komunikasi Pembeli Cerdas',
      nameEn: 'Smart Bargaining & Tactful Buyer Communication',
      topicsId: [
        'Menanyakan daya tahan riil produk bergaransi 15 tahun tanpa terdengar meragukan kualitas barang penjual',
        'Meminta ringkasan inti secara santai saat penjual yang sedang lelah menyuruh membaca brosur panjang sendiri',
        'Menanyakan apakah ketentuan garansi dan biaya tambahan sudah tercantum tertulis secara sopan',
        'Mengganti kalimat pembuka kaku ala "textbook" menjadi pertanyaan harga yang luwes dan bersahabat',
        'Menawar harga jasa servis atau barang elektronik dengan membandingkan nilai manfaat per bulan',
        'Menjaga wajah tetap santai dan tidak terlihat "bete" ketika mendapat jawaban dingin dari penjual',
      ],
      topicsEn: [
        'Asking about real product durability on a 15-year warranty without offending the seller',
        'Politely asking for key takeaways when a tired seller tells you to read a long brochure yourself',
        'Verifying whether warranty terms and extra fees are documented in writing with tact',
        'Replacing stiff textbook openers with natural, confident pricing questions',
        'Negotiating service or product value by framing cost per year or month constructively',
        'Staying calm and approachable when facing a curt or unenthusiastic salesperson',
      ],
    },
    {
      nameId: 'Diplomasi Fakta & Penanganan Budget Klien (Marketing)',
      nameEn: 'Fact-Based Diplomacy & Client Budget Objections',
      topicsId: [
        'Menjelaskan kepada klien properti bahwa budget Rp 1 M belum mencukupi lokasi premium dan mengarahkan ke sektor alternatif tanpa mengejek',
        'Menangani permintaan klien yang ingin paket training lengkap untuk 4 orang namun hanya punya budget Rp 500 ribu per orang',
        'Menawarkan kompromi kelas perawatan atau tipe rumah sakit ketika iuran asuransi klien terbatas',
        'Membedakan prospek yang sekadar tanya harga vs klien serius (50%–75%) yang perlu strategi pengikatan tepat',
        'Menolak permintaan diskon di luar batas margin dengan tetap menjaga hubungan jangka panjang bersama klien',
        'Menyampaikan realita harga pasar kepada kenalan dekat tanpa membuat lawan bicara merasa malu',
      ],
      topicsEn: [
        'Explaining tactfully that a client’s budget does not fit a prime housing area and offering realistic alternatives',
        'Handling a client asking for a full training package below standard per-person pricing',
        'Offering realistic tier or hospital-network compromises when a client has a strict monthly insurance budget',
        'Adapting your communication strategy between casual price-checkers and serious 75%-ready prospects',
        'Declining an unsustainable discount request while keeping client trust and warmth intact',
        'Delivering market-price reality to an acquaintance without embarrassing them',
      ],
    },
    {
      nameId: 'Negosiasi Kerja, Vendor, & Situasi Sensitif',
      nameEn: 'Workplace, Vendor & Sensitive Situation Negotiation',
      topicsId: [
        'Menegosiasikan perpanjangan tenggat proyek dengan atasan dengan membawa fakta risiko dan opsi solusi',
        'Menegur anggota tim atau rekan kerja yang bersuara keras/kaku agar diskusi kembali cair dan produktif',
        'Meluruskan miskomunikasi jadwal atau ruang lingkup pekerjaan dengan vendor tanpa memicu defensif',
        'Menolak tambahan tugas mendadak di akhir pekan dengan menawarkan jadwal prioritas alternatif',
        'Menyampaikan keterbatasan biaya kepada pihak profesional (dokter/konsultan) demi mencari solusi rasional',
        'Menjembatani dua rekan kerja yang berdebat kaku dengan bahasa netral yang menenangkan kedua pihak',
      ],
      topicsEn: [
        'Negotiating a project deadline extension with a manager using risk facts and concrete options',
        'De-escalating a tense discussion with a rigid or loud teammate back into productive dialogue',
        'Clarifying scope or schedule misunderstandings with a vendor without triggering defensiveness',
        'Declining a last-minute weekend task while proposing a realistic priority schedule',
        'Communicating budget constraints candidly with a specialist to unlock practical alternatives',
        'Mediating two colleagues stuck in a rigid disagreement using calm, neutral framing',
      ],
    },
  ],
  'pause-check-speak': [
    {
      nameId: 'Waktu, Janji, & Koordinasi Tanpa Ambigu',
      nameEn: 'Unambiguous Time, Scheduling & Coordination',
      topicsId: [
        'Memastikan jadwal pesan makanan atau perlengkapan untuk acara besok agar tidak dikira untuk hari ini',
        'Menyampaikan perubahan jam rapat atau janji temu secara lengkap dengan hari, tanggal, dan tempat',
        'Memberi instruksi pengantaran atau pengambilan barang agar tidak tertukar siapa yang membawa dan kapan waktunya',
        'Menjelaskan tenggat waktu tugas kepada rekan tim tanpa kata menggantung seperti "nanti" atau "secepatnya"',
      ],
      topicsEn: [
        'Clarifying whether food or supply orders are for tomorrow rather than today',
        'Communicating a meeting reschedule with exact day, time, and location',
        'Giving pickup or delivery instructions specifying who, what, and exact timing',
        'Setting clear task deadlines with teammates without vague words like "later" or "soon"',
      ],
    },
    {
      nameId: 'Anti-Selip Arah, Angka, Tahun & Nominal',
      nameEn: 'Slip-Free Directions, Numbers, Years & Amounts',
      topicsId: [
        'Menyebutkan tahun lahir, tanggal penting, atau nomor urut dengan artikulasi jelas agar tidak tertukar angka mirip',
        'Memberi petunjuk jalan kanan atau kiri beserta patokan gedung tanpa terbalik saat bicara cepat',
        'Menyebutkan harga, diskon, dan jumlah unit saat bertransaksi atau berjualan agar tidak salah dengar',
        'Mengonfirmasi ulang data angka atau jadwal yang sempat salah ditangkap oleh lawan bicara',
      ],
      topicsEn: [
        'Stating birth years, key dates, or reference numbers clearly so similar digits are not misheard',
        'Giving accurate left/right directions with clear landmarks without flipping them under speed',
        'Stating prices, discounts, and item quantities accurately during a transaction or sales call',
        'Calmly correcting a listener who misheard your date, number, or direction',
      ],
    },
    {
      nameId: 'Komunikasi Spontan Jelas Saat Sales & Diskusi',
      nameEn: 'Clear Spontaneous Speaking in Sales & Discussions',
      topicsId: [
        'Menjawab pertanyaan mendadak dari calon pembeli atau klien dengan kalimat runtut tanpa memotong konteks',
        'Menyampaikan pendapat dalam diskusi atau debat ringan secara tenang tanpa terburu-buru',
        'Menceritakan ulang pesan dari orang lain kepada tim dengan subjek dan waktu yang akurat',
        'Melatih jeda 2 detik sebelum merespons pertanyaan bertubi-tubi di situasi ramai',
      ],
      topicsEn: [
        'Answering unexpected client questions in complete sentences without dropping key context',
        'Expressing a calm, structured point in a fast discussion or friendly debate',
        'Relaying someone else’s message accurately with clear names, actions, and timing',
        'Practicing a 2-second pause before replying to rapid-fire questions',
      ],
    },
  ],
  'fact-check-speaking': [
    {
      nameId: 'Kejujuran Pengalaman Kerja, Skill & Sales',
      nameEn: 'Honest Framing of Work, Skills & Sales Experience',
      topicsId: [
        'Menjawab jujur ketika ditanya pernah jadi sales padahal dulu hanya sempat membantu sebagian',
        'Menjelaskan porsi kontribusi nyata dalam proyek atau tim saat ditanya atasan atau pewawancara',
        'Menjawab pertanyaan tentang kemampuan baru dengan jujur batasnya plus kesiapan belajar cepat',
        'Menghindari janji hasil atau target berlebihan kepada calon klien saat menawarkan sesuatu',
      ],
      topicsEn: [
        'Answering honestly when asked if you worked in sales when you only helped out part-time',
        'Explaining your real contribution in a team project without overclaiming credit',
        'Responding candidly about an unfamiliar skill while highlighting readiness to learn fast',
        'Avoiding unrealistic promises or overclaims to a prospect under sales pressure',
      ],
    },
    {
      nameId: 'Anti-Mengarang Info Orang Lain & Kejadian',
      nameEn: 'No-Fabrication on People, Rumors & Events',
      topicsId: [
        'Menahan refleks mengiyakan riwayat kerja atau cerita teman padahal belum tahu faktanya',
        'Berkata "kurang yakin / perlu cek dulu" dengan santai saat ditanya detail kejadian di tongkrongan atau kantor',
        'Mengoreksi diri sendiri dengan elegan jika baru sadar ucapan tadi kurang tepat faktanya',
        'Memisahkan apa yang dilihat langsung vs sekadar dengar dari orang lain saat bercerita',
      ],
      topicsEn: [
        'Resisting the urge to confirm a friend’s work history or story when you do not know for sure',
        'Saying "I am not certain / let me check" naturally during casual or office conversations',
        'Self-correcting gracefully the moment you realize an improvised detail was inaccurate',
        'Separating firsthand facts from hearsay when sharing updates with others',
      ],
    },
    {
      nameId: 'Verifikasi Data & Batas Wajar di Tekanan Spontan',
      nameEn: 'Data Verification & Honest Boundaries Under Pressure',
      topicsId: [
        'Menjawab pertanyaan angka atau stok yang belum dicek tanpa menebak-nebak asal yakin',
        'Merespons istilah teknis atau topik baru dalam rapat tanpa berpura-pura sudah paham semuanya',
        'Menghadapi lawan bicara yang mendesak jawaban "iya atau tidak" padahal butuh konfirmasi dulu',
        'Latihan interview kerja atau tanya-jawab klien dengan prinsip nol karangan',
      ],
      topicsEn: [
        'Handling unverified numbers or inventory questions without guessing confidently',
        'Responding to unfamiliar jargon in a meeting without pretending to know it already',
        'Handling someone pushing for a quick yes/no when verification is genuinely needed',
        'Practicing job interviews or client Q&A with a strict zero-fabrication rule',
      ],
    },
  ],
  'feynman-technique': [
    {
      nameId: 'Dekonstruksi Konsep Teknologi, AI & Komputer',
      nameEn: 'Deconstructing Tech, AI & Computing Concepts',
      topicsId: [
        'Bagaimana algoritma rekomendasi media sosial mempelajari perilaku kita detik demi detik',
        'Apa itu enkripsi End-to-End dan mengapa peretas tidak bisa membaca pesan di tengah jalan',
        'Perbedaan cara kerja memori RAM, penyimpanan SSD, dan prosesor CPU pada komputer',
        'Bagaimana Large Language Models (seperti Gemini & ChatGPT) memprediksi kata dan mengapa bisa halusinasi',
        'Apa itu API (Application Programming Interface) dijelaskan dengan analogi pelayan restoran',
        'Bagaimana sistem Git & Version Control menyimpan riwayat kode tanpa menimpa pekerjaan tim',
      ],
      topicsEn: [
        'How social media recommendation algorithms learn our behavior second by second',
        'What End-to-End encryption is and why hackers cannot read messages in transit',
        'The difference between RAM memory, SSD storage, and CPU processing in a computer',
        'How Large Language Models predict tokens and why AI hallucinations happen',
        'What an API (Application Programming Interface) is using a restaurant waiter analogy',
        'How Git version control tracks code history without overwriting teammates’ work',
      ],
    },
    {
      nameId: 'Dekonstruksi Sains, Medis & Cara Kerja Otak',
      nameEn: 'Deconstructing Science, Medicine & Brain Concepts',
      topicsId: [
        'Bagaimana vaksin mRNA atau vaksin klasik melatih sistem imun mengenali virus tanpa membuat sakit parah',
        'Mengapa plastik Safety Helmet bisa menjadi getas dan pecah akibat radiasi sinar UV matahari',
        'Bagaimana proses mielinisasi saraf otak membuat gerakan atau bicara yang tadinya kaku menjadi otomatis',
        'Mengapa kekurangan tidur membuat amigdala otak menjadi reaktif dan menurunkan kendali pre-frontal cortex',
        'Prinsip aerodinamika sederhana: bagaimana sayap pesawat berbadan ratusan ton bisa terangkat ke udara',
        'Mengapa antibiotik hanya membasmi infeksi bakteri dan sama sekali tidak mempan untuk virus flu',
      ],
      topicsEn: [
        'How vaccines train the immune system to recognize viruses without causing severe illness',
        'Why safety helmet polymers become brittle over time from solar UV radiation',
        'How neural myelination turns clumsy early practice into effortless automatic skill',
        'Why sleep deprivation makes the amygdala hyper-reactive and weakens prefrontal control',
        'Simple aerodynamics: how aircraft wings lift hundreds of tons into the sky',
        'Why antibiotics only kill bacterial infections and do nothing against viral colds',
      ],
    },
    {
      nameId: 'Dekonstruksi Ekonomi, Keuangan & Manajemen Risiko',
      nameEn: 'Deconstructing Economics, Finance & Risk Concepts',
      topicsId: [
        'Mengapa mencetak uang lebih banyak justru memicu hiperinflasi bukannya kemakmuran masyarakat',
        'Bagaimana efek bunga majemuk (Compound Interest) melipatgandakan nilai investasi atau utang',
        'Apa itu Hukum Penawaran dan Permintaan (Supply & Demand) dalam menentukan harga barang harian',
        'Bagaimana prinsip asuransi membagi risiko kerugian besar ke ribuan peserta (Risk Pooling)',
        'Apa perbedaan antara aset yang menghasilkan arus kas (Cashflow) vs barang konsumtif yang menyusut',
        'Bagaimana Swiss Cheese Model menjelaskan bahwa kecelakaan besar selalu berawal dari tumpukan celah kecil',
      ],
      topicsEn: [
        'Why printing more money triggers hyperinflation instead of real prosperity',
        'How Compound Interest exponentially grows either investments or debt',
        'How Supply and Demand dynamics set everyday prices in the market',
        'How insurance works by pooling catastrophic risk across thousands of people',
        'The difference between cashflow-generating assets vs depreciating liabilities',
        'How the Swiss Cheese Model explains why major accidents stem from aligned small holes',
      ],
    },
  ],
  'critical-thinking': [
    {
      nameId: 'Bedah Klaim Dunia Kerja, Produktivitas & AI',
      nameEn: 'Auditing Workplace, Productivity & AI Claims',
      topicsId: [
        'Klaim: "Semua perusahaan yang menerapkan kerja 4 hari seminggu pasti lebih produktif dan menguntungkan"',
        'Apakah gelar kuliah formal masih relevan dibanding portofolio nyata di era kecerdasan buatan (AI)?',
        'Klaim: "Otomasi pabrik dan AI pasti akan menghilangkan lapangan kerja manusia dan harus dibatasi"',
        'Dilema kamera pengawas berbasis AI di area kerja: peningkatan keselamatan HSE vs privasi psikologis karyawan',
        'Klaim: "Karyawan yang bekerja lembur paling malam adalah karyawan yang paling berdedikasi dan produktif"',
        'Apakah bekerja jarak jauh (Work From Home) menurunkan kekompakan tim dibanding wajib ke kantor setiap hari?',
      ],
      topicsEn: [
        'Claim: "Every company that adopts a 4-day workweek automatically becomes more productive"',
        'Are formal university degrees still relevant compared to real portfolios in the AI era?',
        'Claim: "Factory automation and AI always destroy human jobs and should be restricted"',
        'The dilemma of AI surveillance cameras on site: HSE safety gains vs worker privacy',
        'Claim: "Employees who stay late working overtime are the most dedicated and productive"',
        'Does remote work weaken team cohesion compared to mandatory daily office attendance?',
      ],
    },
    {
      nameId: 'Deteksi Logical Fallacy & Bias Kognitif Harian',
      nameEn: 'Spotting Logical Fallacies & Cognitive Biases',
      topicsId: [
        'Bedah Post Hoc Fallacy: "Sejak ruang kantor dicat warna hijau bulan lalu, keluhan stres turun 30%!"',
        'Bedah False Dilemma: "Kita harus memotong anggaran keselamatan HSE atau perusahaan gagal membeli mesin baru!"',
        'Bedah Survivorship Bias: "Pendiri startup sukses itu drop-out kuliah, berarti keluar dari kampus bikin sukses!"',
        'Bedah Ad Hominem & Strawman dalam perdebatan rapat proyek antar divisi',
        'Bedah Sunk Cost Fallacy: Mengapa orang tetap mempertahankan proyek/investasi gagal hanya karena sudah keluar banyak modal',
        'Bedah Bandwagon Fallacy: "Semua orang di grup lagi beli aset kripto ini, berarti pasti aman dan untung!"',
      ],
      topicsEn: [
        'Post Hoc Fallacy: "Ever since the office walls were painted green last month, stress complaints dropped 30%!"',
        'False Dilemma: "We either cut the HSE safety budget or we cannot afford the new production machine!"',
        'Survivorship Bias: "That billionaire founder dropped out of college, so dropping out leads to success!"',
        'Spotting Ad Hominem and Strawman fallacies during heated cross-department project debates',
        'Sunk Cost Fallacy: Why leaders keep funding failing projects just because money was already spent',
        'Bandwagon Fallacy: "Everyone in the group chat is buying this speculative token, so it must be safe!"',
      ],
    },
    {
      nameId: 'Debat Kebijakan Publik, Lingkungan & Masyarakat',
      nameEn: 'Public Policy, Environment & Society Debates',
      topicsId: [
        'Mobil listrik pribadi bersubsidi vs investasi transportasi umum massal untuk mengatasi polusi dan macet kota',
        'Apakah pembatasan usia penggunaan media sosial untuk anak di bawah 16 tahun efektif melindungi kesehatan mental?',
        'Klaim: "Hukuman denda yang berat adalah satu-satunya cara membuat pekerja patuh pada aturan keselamatan"',
        'Ujian nasional terstandarisasi vs penilaian berbasis proyek untuk mengukur kualitas pendidikan',
        'Pembangunan kawasan industri cepat saji vs perlindungan lahan hijau dan resapan air jangka panjang',
        'Apakah sistem pembayaran 100% nontunai (cashless) menguntungkan seluruh lapisan masyarakat?',
      ],
      topicsEn: [
        'Subsidized private electric cars vs mass public transit investment to solve urban pollution',
        'Is banning social media for children under 16 effective at protecting youth mental health?',
        'Claim: "Heavy financial fines are the only way to make workers obey safety regulations"',
        'Standardized national exams vs project-based assessments for measuring education quality',
        'Rapid industrial zone expansion vs long-term greenbelt and water catchment conservation',
        'Does a 100% cashless payment society benefit all socioeconomic groups equally?',
      ],
    },
  ],
  'mental-agility': [
    {
      nameId: 'Hitung Cepat Transaksi, Diskon & Keuangan',
      nameEn: 'Fast Mental Math for Discounts, Tax & Finance',
      topicsId: [
        'Hitung cepat diskon bertingkat (30% + 20%), pajak PPN 11%, & pembagian tagihan makan (split bill)',
        'Estimasi anggaran proyek, biaya lembur tim per jam, dan persentase margin keuntungan bisnis',
        'Menghitung bunga tabungan/pinjaman tahunan dan konversi kurs mata uang asing di luar kepala',
        'Kalkulasi cepat perbandingan harga barang kemasan 350 gram vs 1,2 kilogram di supermarket',
        'Menghitung titik impas (Break-Even Point) jumlah cup kopi yang harus terjual untuk menutup biaya sewa',
        'Simulasi hitung cepat alokasi gaji 50/30/20 dan target dana darurat 6 bulan pengeluaran',
      ],
      topicsEn: [
        'Mental calculation of stacked discounts (30% + 20%), 11% VAT tax & restaurant bill splits',
        'Estimating project budgets, hourly team overtime costs & business profit margins',
        'Mental calculation of annual interest rates and foreign currency exchange conversions',
        'Comparing unit price value between a 350g pack and a 1.2kg bulk pack mentally',
        'Calculating the Break-Even Point of coffee cups needed to cover monthly rent',
        'Fast mental allocation of the 50/30/20 salary rule and a 6-month emergency fund',
      ],
    },
    {
      nameId: 'Trik Perkalian Kilat & Pola Deret Angka Logika',
      nameEn: 'Lightning Multiplication Tricks & Number Sequences',
      topicsId: [
        'Trik perkalian cepat 2 digit (seperti 45 × 45, 98 × 96, atau perkalian ×11 dan ×25) di luar kepala',
        'Deret angka selisih bertingkat (aritmetika tingkat 2), bilangan kuadrat, & pola Fibonacci',
        'Pola deret lompat ganda (alternating series) dan kombinasi operasi kali-kurang berantai',
        'Trik pembagian cepat dengan angka 5, 25, 125 serta mengubah pecahan menjadi persentase instan',
        'Menebak angka yang hilang pada matriks proporsi dan rasio perbandingan berbalik nilai',
        'Operasi hitung berantai 4 langkah (kali → tambah → bagi → kurang) dalam waktu di bawah 10 detik',
      ],
      topicsEn: [
        'Mental 2-digit multiplication tricks (squaring numbers ending in 5, ×11, ×25, near-100)',
        'Second-order arithmetic progressions, square number series & Fibonacci patterns',
        'Alternating jump sequences and chained multiply-subtract number puzzles',
        'Fast division tricks by 5, 25, 125 and instant fraction-to-percentage conversions',
        'Finding missing values in proportion matrices and inverse ratio problems',
        '4-step chained mental arithmetic (multiply → add → divide → subtract) under 10 seconds',
      ],
    },
    {
      nameId: 'Kalkulasi Lapangan, Fisika Praktis & Waktu',
      nameEn: 'Field Calculations, Practical Physics & Time',
      topicsId: [
        'Kalkulasi cepat kecepatan rata-rata, jarak tempuh, estimasi jam tiba (ETA) & konsumsi BBM',
        'Menghitung luas area pengecatan gedung, kebutuhan liter cat, dan jumlah pekerja per hari',
        'Estimasi kapasitas tangki air (debit liter per menit) dan waktu yang dibutuhkan sampai penuh',
        'Menghitung rasio kepadatan peserta terhadap luas ruangan untuk standar keselamatan evakuasi HSE',
        'Konversi cepat satuan metrik lapangan (meter ke kaki, kilogram ke pon, bar ke PSI)',
        'Menghitung selisih zona waktu internasional untuk penjadwalan rapat lintas negara',
      ],
      topicsEn: [
        'Mental calculation of average speed, distance, Estimated Time of Arrival (ETA) & fuel use',
        'Calculating wall surface area, paint liters required & daily worker output',
        'Estimating water tank filling time from flow rate (liters per minute) and volume',
        'Calculating occupant density ratios per square meter for HSE evacuation compliance',
        'Fast mental unit conversions (meters to feet, kilograms to pounds, bar to PSI)',
        'Calculating international time-zone offsets for global meeting schedules',
      ],
    },
  ],
  'problem-solving': [
    {
      nameId: 'Kasus Operasional Lapangan, HSE & Kepatuhan (+ Plot Twist)',
      nameEn: 'Field Operations, HSE & Compliance Cases (+ Plot Twist)',
      topicsId: [
        'Pekerja kontraktor berulang kali melepas APD saat cuaca panas di proyek lapangan (+ Plot Twist)',
        'Ditemukan rembesan pada pipa pendingin sekunder pabrik menjelang pengiriman kontrak besar (+ Plot Twist)',
        'Karyawan teknisi sering melewatkan pengisian 40 poin checklist pemeriksaan alat sebelum kerja (+ Plot Twist)',
        'Antrean pemeriksaan keamanan di gerbang proyek pagi hari mengular hingga membuat jam kerja mundur (+ Plot Twist)',
        'Terjadi insiden hampir celaka (near-miss) forklift di gudang namun saksi takut melapor (+ Plot Twist)',
        'Alat detektor gas portabel rusak 2 unit tepat saat tim harus melakukan inspeksi ruang terbatas (+ Plot Twist)',
      ],
      topicsEn: [
        'Contractors repeatedly removing PPE during extreme heat on a field site (+ Plot Twist)',
        'Secondary cooling pipe leak discovered right before a major contract shipment (+ Plot Twist)',
        'Technicians skipping a lengthy 40-point pre-start equipment paper checklist (+ Plot Twist)',
        'Morning security gate bottlenecks delaying project start times by 40 minutes (+ Plot Twist)',
        'Warehouse forklift near-miss incident where witnesses are afraid to speak up (+ Plot Twist)',
        'Two portable gas detectors fail right before an urgent confined-space inspection (+ Plot Twist)',
      ],
    },
    {
      nameId: 'Kasus Teknologi, Beban Kerja Tim & Anggaran (+ Plot Twist)',
      nameEn: 'Tech Scaling, Team Workload & Budget Cases (+ Plot Twist)',
      topicsId: [
        'Aplikasi bisnis mengalami lonjakan pengguna 5x lipat tapi budget server tidak bisa ditambah (+ Plot Twist)',
        'Menurunkan biaya operasional tim sebesar 25% tanpa mengurangi kualitas dan standar keselamatan (+ Plot Twist)',
        'Mengatasi miskomunikasi kronis antara tim lapangan dan tim manajemen pusat (+ Plot Twist)',
        'Tim harus menyelesaikan audit 20 cabang dalam 10 hari, lalu 1 auditor utama mendadak sakit (+ Plot Twist)',
        'Sistem laporan digital baru ditolak oleh pekerja senior yang sudah terbiasa memakai buku manual (+ Plot Twist)',
        'Vendor utama suku cadang mendadak menaikkan harga 35% dan meminta pembayaran di muka (+ Plot Twist)',
      ],
      topicsEn: [
        'Business app faces a 5x traffic spike with zero extra server budget (+ Plot Twist)',
        'Cutting team operational costs by 25% without compromising safety or quality (+ Plot Twist)',
        'Fixing chronic miscommunication between field engineers and central management (+ Plot Twist)',
        'Auditing 20 branches in 10 days when 1 of your 3 lead auditors falls ill (+ Plot Twist)',
        'Senior workers resisting a new digital reporting app in favor of paper logs (+ Plot Twist)',
        'Primary spare-parts vendor suddenly raises prices by 35% and demands upfront payment (+ Plot Twist)',
      ],
    },
    {
      nameId: 'Kasus Produktivitas Pribadi, Karier & Manajemen Waktu',
      nameEn: 'Personal Productivity, Career & Time Management Cases',
      topicsId: [
        'Membagi waktu antara kerja penuh waktu, belajar pemrograman AI, dan menjaga kebugaran fisik (+ Plot Twist)',
        'Mengatasi kebiasaan menunda laporan bulanan hingga menumpuk di dua hari terakhir (+ Plot Twist)',
        'Menyiapkan presentasi penting dalam 24 jam untuk menggantikan atasan yang berhalangan hadir (+ Plot Twist)',
        'Menangani dua permintaan mendesak dari dua manajer berbeda di jam yang sama (+ Plot Twist)',
        'Membangun kembali konsistensi belajar bahasa Inggris setelah sempat berhenti selama 1 bulan (+ Plot Twist)',
        'Menyelesaikan konflik pembagian tugas yang tidak adil di dalam kelompok proyek tanpa merusak hubungan (+ Plot Twist)',
      ],
      topicsEn: [
        'Balancing a full-time job, learning Python/AI, and maintaining physical fitness (+ Plot Twist)',
        'Overcoming chronic procrastination on monthly reports until the final 48 hours (+ Plot Twist)',
        'Preparing a high-stakes presentation in 24 hours to cover for an absent manager (+ Plot Twist)',
        'Handling two conflicting urgent requests from two different managers at once (+ Plot Twist)',
        'Rebuilding daily English speaking consistency after a month-long slump (+ Plot Twist)',
        'Resolving an unfair task distribution in a project team without damaging relationships (+ Plot Twist)',
      ],
    },
  ],
  'grammar-speaking': [
    {
      nameId: 'Tenses Utama untuk Cerita Kerja & Keseharian (A2–B1)',
      nameEn: 'Core Tenses for Work & Daily Storytelling (A2–B1)',
      topicsId: [
        'Verb 1 vs Verb 2 (Menceritakan rutinitas harian di kantor vs kejadian kemarin)',
        'Cara pakai Present Perfect (Have/Has + Verb 3) untuk menceritakan pengalaman & progres kerja',
        'Present Continuous vs Simple Present (Apa yang sedang dikerjakan sekarang vs tanggung jawab rutin)',
        'Past Continuous + Simple Past ("I was inspecting the site when..." — menceritakan kronologi insiden)',
        'Future Forms: Will vs Going To vs Present Continuous untuk menyampaikan rencana proyek & janji temu',
        'Used To vs Be Used To vs Get Used To (Menceritakan perubahan kebiasaan kerja dulu vs sekarang)',
      ],
      topicsEn: [
        'Verb 1 vs Verb 2 (Describing daily work routines vs yesterday’s completed events)',
        'Using Present Perfect (Have/Has + V3) to talk about career experience and task progress',
        'Present Continuous vs Simple Present (Current active tasks vs regular responsibilities)',
        'Past Continuous + Simple Past ("I was inspecting the site when..." for incident chronology)',
        'Future Forms: Will vs Going To vs Present Continuous for project plans and schedules',
        'Used To vs Be Used To vs Get Used To (Describing past habits vs adapting to new routines)',
      ],
    },
    {
      nameId: 'Struktur Kalimat Praktis, Kata Benda & Preposisi (A2–B2)',
      nameEn: 'Practical Sentence Structures, Nouns & Prepositions (A2–B2)',
      topicsId: [
        'Kata Benda (Noun), Countable vs Uncountable (equipment, information, advice) & Singular/Plural',
        'Polite Requests & Asking Questions (Could you / Would you mind / Do you know where...) di kantor',
        'Prepositions of Time & Place (in, on, at, by, until, during) untuk jadwal rapat dan lokasi proyek',
        'Modal Verbs untuk Aturan & Keselamatan: Must, Have to, Should, Ought to, Needn’t di area HSE',
        'Comparatives & Superlatives (faster than, more efficient, the safest way) untuk membandingkan opsi',
        'Passive Voice ("The valve was closed / The report has been sent") untuk laporan teknis profesional',
      ],
      topicsEn: [
        'Countable vs Uncountable Nouns (equipment, information, advice) & Singular/Plural accuracy',
        'Polite Requests & Indirect Questions (Could you / Would you mind / Do you know...) at work',
        'Prepositions of Time & Place (in, on, at, by, until, during) for schedules and site locations',
        'Modal Verbs for Safety & Rules: Must, Have to, Should, Ought to, Needn’t in HSE contexts',
        'Comparatives & Superlatives (more reliable than, the safest method) for comparing options',
        'Passive Voice ("The valve was closed / The report has been sent") for technical reporting',
      ],
    },
    {
      nameId: 'Grammar Level Lanjut untuk Negosiasi & Argumen (B2–C1)',
      nameEn: 'Advanced Grammar for Negotiation & Arguments (B2–C1)',
      topicsId: [
        'Conditional Sentences Type 1, 2 & 3 (If I were you... / If we had checked earlier...) di dunia kerja',
        'Connectors & Discourse Markers (However, Therefore, Although, Despite, In addition) agar bicara mengalir',
        'Relative Clauses (who, which, that, whose, where) untuk menjelaskan spesifikasi alat dan peran tim',
        'Reported Speech (menyampaikan kembali apa yang dikatakan klien atau atasan di rapat sebelumnya)',
        'Gerund vs Infinitive (stop doing vs stop to do, remember locking vs remember to lock)',
        'Subjunctive & Diplomatic Hedging ("It would be advisable to...", "I suggest that he wear...")',
      ],
      topicsEn: [
        'Conditionals Type 1, 2 & 3 (If I were you... / If we had inspected earlier...) for work scenarios',
        'Discourse Markers (However, Therefore, Although, Despite, Furthermore) for smooth speaking flow',
        'Relative Clauses (who, which, that, where) for defining equipment specs and team roles',
        'Reported Speech (Summarizing what a client or manager said in a previous meeting)',
        'Gerunds vs Infinitives (stop doing vs stop to do, remember checking vs remember to check)',
        'Diplomatic Hedging & Suggestions ("It would be safer to...", "I recommend that we postpone...")',
      ],
    },
  ],
  'roleplay-mastery': [
    {
      nameId: 'Roleplay Karier, Job Interview & Dunia Kerja Global',
      nameEn: 'Career, Job Interview & Global Workplace Roleplays',
      topicsId: [
        'Job interview posisi HSE Officer / Engineer dengan HRD perusahaan multinasional',
        'Presentasi singkat ide efisiensi kerja dan automasi Python kepada manajer ekspatriat',
        'Menangani auditor asing yang menanyakan prosedur keselamatan dan temuan di lokasi kerja',
        'Memimpin rapat evaluasi insiden (Post-Mortem Meeting) bersama tim teknis lintas negara',
        'Negosiasi kenaikan gaji atau promosi jabatan saat evaluasi kinerja tahunan dengan direktur',
        'Menegur kontraktor asing secara tegas namun sopan karena bekerja tanpa izin kerja panas (Hot Work Permit)',
      ],
      topicsEn: [
        'Job interview for an HSE Officer / Engineer role with a multinational HR manager',
        'Pitching a workflow efficiency and Python automation idea to an expat manager',
        'Escorting a foreign safety auditor questioning safety procedures on the project site',
        'Leading an incident post-mortem meeting with an international engineering team',
        'Negotiating a salary raise or promotion during an annual performance review',
        'Firmly yet politely stopping a foreign contractor working without a Hot Work Permit',
      ],
    },
    {
      nameId: 'Roleplay Perjalanan Luar Negeri, Hotel & Bandara',
      nameEn: 'International Travel, Airport & Hotel Roleplays',
      topicsId: [
        'Pesan kopi, sarapan & ngobrol santai dengan barista ramah di kafe London',
        'Komplain sopan di resepsionis hotel luar negeri karena AC kamar bermasalah atau kamar belum siap',
        'Menjawab pertanyaan petugas imigrasi bandara internasional tentang tujuan kunjungan bisnis/wisata',
        'Melaporkan koper bagasi yang tertukar atau terlambat tiba di loket Lost & Found bandara',
        'Menanyakan rute kereta bawah tanah dan membeli tiket terusan kepada petugas stasiun di Tokyo/Singapura',
        'Berkonsultasi dengan apoteker atau dokter klinik di luar negeri saat mengalami gejala flu perjalanan',
      ],
      topicsEn: [
        'Ordering coffee and having friendly small talk with a barista in a London cafe',
        'Politely resolving a room AC issue or check-in delay with a hotel receptionist abroad',
        'Answering international airport immigration questions about your business trip',
        'Reporting delayed or misplaced luggage at an airport Lost & Found counter',
        'Asking for subway directions and buying a transit pass from a station officer abroad',
        'Consulting a pharmacist or clinic doctor abroad when feeling under the weather',
      ],
    },
    {
      nameId: 'Roleplay Negosiasi Bisnis, Klien & Situasi Kritis',
      nameEn: 'Business Negotiation, Client & Crisis Roleplays',
      topicsId: [
        'Menenangkan klien VIP yang kecewa karena pengiriman proyek mundur 2 hari akibat cuaca ekstrem',
        'Negosiasi perpanjangan kontrak dan penyesuaian harga layanan dengan direktur pengadaan klien',
        'Menolak permintaan tambahan fitur di luar kontrak (Scope Creep) tanpa merusak hubungan baik',
        'Mewakili perusahaan saat menerima kunjungan delegasi mitra bisnis di ruang konferensi',
        'Mengkoordinasikan penanganan darurat lewat telepon dengan tim medis dan keamanan kawasan',
        'Networking santai di acara makan malam konferensi internasional bersama praktisi luar negeri',
      ],
      topicsEn: [
        'Calming a VIP client upset over a 2-day project delay caused by severe weather',
        'Negotiating a contract renewal and service pricing with a procurement director',
        'Pushing back politely against out-of-scope feature requests (Scope Creep)',
        'Hosting an international business delegation visiting your company facility',
        'Coordinating an emergency response over the phone with medical and site security teams',
        'Casual networking at an international conference dinner with overseas professionals',
      ],
    },
  ],
  'active-vocabulary': [
    {
      nameId: 'Phrasal Verbs & Idiom Kerja Harian (B1–C1)',
      nameEn: 'Workplace Phrasal Verbs & Idioms (B1–C1)',
      topicsId: [
        'Phrasal Verbs yang paling sering dipakai native speaker di tempat kerja (carry out, point out, look into, follow up)',
        'Phrasal Verbs untuk pemecahan masalah & rapat (bring up, come up with, figure out, call off, put off)',
        'Idiom bisnis populer (on the same page, cut corners, back to the drawing board, in the long run)',
        'Phrasal Verbs untuk operasional & keselamatan (watch out for, shut down, cordon off, gear up, wipe out)',
        'Ekspresi transisi lisan agar terdengar fasih (as far as I’m concerned, having said that, to be honest)',
        'Kata kerja tindakan presisi (mitigate, streamline, spearhead, rectify, escalate) pengganti kata "make/do"',
      ],
      topicsEn: [
        'High-frequency workplace Phrasal Verbs (carry out, point out, look into, follow up)',
        'Problem-solving & meeting Phrasal Verbs (bring up, come up with, figure out, put off)',
        'Essential business idioms (on the same page, cut corners, in the long run, rule of thumb)',
        'Operations & safety Phrasal Verbs (watch out for, shut down, cordon off, gear up)',
        'Natural spoken transitions (as far as I’m concerned, having said that, on top of that)',
        'Precision action verbs (mitigate, streamline, spearhead, rectify, escalate) to replace "make/do"',
      ],
    },
    {
      nameId: 'Kosakata Spesialis HSE, Teknik, Python & AI',
      nameEn: 'Specialized HSE, Engineering, Python & AI Vocabulary',
      topicsId: [
        'Kosakata penting untuk briefing HSE, inspeksi bahaya, APD, dan laporan investigasi insiden',
        'Kosakata tentang teknologi AI, pemrograman Python, algoritma, dan automasi produktivitas modern',
        'Istilah manajemen proyek, jadwal (milestone, bottleneck, deliverable, contingency plan) & kualitas',
        'Kosakata peralatan industri, pemeliharaan preventif, kalibrasi, dan standar kepatuhan (compliance)',
        'Istilah analisis data, metrik performa, tren statistik, dan pengambilan keputusan berbasis bukti',
        'Kosakata keamanan siber, privasi data, enkripsi, dan arsitektur sistem cloud',
      ],
      topicsEn: [
        'Core vocabulary for HSE briefings, hazard inspections, PPE & incident investigation reports',
        'Vocabulary for AI technology, Python programming, algorithms & workflow automation',
        'Project management terminology (milestone, bottleneck, deliverable, contingency plan)',
        'Industrial equipment, preventive maintenance, calibration & regulatory compliance terms',
        'Data analysis, performance metrics, statistical trends & evidence-based decision vocabulary',
        'Cybersecurity, data privacy, encryption & cloud system architecture terminology',
      ],
    },
    {
      nameId: 'Collocations Sosial, Presentasi & Komunikasi Eksekutif',
      nameEn: 'Social, Presentation & Executive Collocations',
      topicsId: [
        'Kosakata ngobrol santai sehari-hari (Daily Small Talk, Hangout, Culinary & Travel)',
        'Collocations profesional untuk rapat, negosiasi, menyampaikan ketidaksetujuan sopan & presentasi ide',
        'Kosakata psikologi, manajemen emosi, fokus kerja (burnout, resilience, mindfulness, deep work)',
        'Collocations keuangan, investasi, penganggaran, dan analisis untung-rugi bisnis',
        'Ekspresi memberikan pujian, apresiasi tim, umpan balik konstruktif, dan motivasi kepemimpinan',
        'Kosakata wawancara kerja untuk mendeskripsikan kekuatan diri, pencapaian, dan visi karier',
      ],
      topicsEn: [
        'Everyday social vocabulary for small talk, hangouts, food & travel stories',
        'Professional collocations for meetings, negotiations, polite disagreement & pitching ideas',
        'Psychology, emotional regulation & focus vocabulary (burnout, resilience, deep work)',
        'Financial literacy, budgeting, investment & business profit-loss collocations',
        'Expressions for giving praise, constructive feedback & leadership encouragement',
        'Job interview power words for describing strengths, achievements & career vision',
      ],
    },
  ],
  'impromptu-speaking': [
    {
      nameId: 'Pitch 1 Menit (PREP): Karier, Kerja & Kepemimpinan',
      nameEn: '1-Minute PREP Pitches: Career, Work & Leadership',
      topicsId: [
        'Mengapa kemampuan komunikasi terstruktur sama pentingnya dengan keahlian teknis (coding/engineering)',
        'Mengapa budaya keselamatan (safety culture) harus dimulai dari kesadaran diri, bukan sekadar takut sanksi',
        'Satu kualitas terpenting yang membedakan pemimpin yang dihormati vs atasan yang hanya ditakuti',
        'Mengapa berani bertanya saat belum paham jauh lebih profesional daripada pura-pura mengerti',
        'Apa manfaat terbesar bekerja di lapangan sebelum naik ke posisi manajemen?',
        'Mengapa rapat singkat 15 menit yang terfokus lebih efektif daripada rapat 2 jam tanpa agenda jelas',
      ],
      topicsEn: [
        'Why structured communication is just as critical as technical engineering or coding skills',
        'Why a true safety culture must start from personal awareness rather than fear of punishment',
        'The single most important quality that separates a respected leader from a feared boss',
        'Why asking clarifying questions early is far more professional than pretending to understand',
        'What is the biggest advantage of gaining hands-on field experience before moving into management?',
        'Why a focused 15-minute standup beats a rambling 2-hour meeting without an agenda',
      ],
    },
    {
      nameId: 'Pitch 1 Menit (PREP): Produktivitas, Kebiasaan & Fokus',
      nameEn: '1-Minute PREP Pitches: Productivity, Habits & Focus',
      topicsId: [
        'Satu kebiasaan kecil di pagi hari yang paling berdampak besar pada produktivitasku sepanjang hari',
        'Jika diberi waktu 1 jam ekstra setiap hari, keterampilan apa yang paling wajib dipelajari saat ini?',
        'Mengapa konsistensi latihan 15 menit setiap hari mengalahkan belajar sistem kebut semalam',
        'Satu perubahan sederhana untuk mengurangi waktu layar (screen time) yang sia-sia di malam hari',
        'Mengapa mencatat 3 prioritas utama setiap pagi membuat pikiran jauh lebih tenang dan terarah',
        'Cara terbaik bangkit kembali ketika sedang kehilangan motivasi atau mengalami kejenuhan kerja',
      ],
      topicsEn: [
        'One small morning habit that has the biggest impact on my all-day productivity',
        'If given one extra hour every day, what single skill is most worth mastering right now?',
        'Why 15 minutes of daily deliberate practice beats weekend cramming every time',
        'One simple rule to cut down mindless late-night smartphone scrolling',
        'Why writing down your top 3 priorities each morning brings mental clarity',
        'The best way to bounce back when experiencing work burnout or low motivation',
      ],
    },
    {
      nameId: 'Pitch 1 Menit (PREP): Teknologi AI, Ekonomi & Masa Depan',
      nameEn: '1-Minute PREP Pitches: AI, Economics & Future Trends',
      topicsId: [
        'Teknologi atau aplikasi AI yang paling membantu mempercepat pekerjaanku sehari-hari',
        'Mengapa setiap profesional non-IT tetap perlu memahami dasar logika pemrograman seperti Python',
        'Satu pelajaran keuangan paling berharga yang seharusnya diajarkan sejak bangku sekolah',
        'Bagaimana cara memanfaatkan AI sebagai asisten berpikir tanpa membuat otak kita menjadi malas',
        'Mengapa kemampuan beradaptasi dan belajar ulang (unlearning/relearning) adalah kunci bertahan di masa depan',
        'Satu inovasi sederhana yang paling dibutuhkan untuk meningkatkan keselamatan transportasi di kota kita',
      ],
      topicsEn: [
        'The technology or AI tool that helps speed up my daily workflow the most',
        'Why even non-IT professionals benefit from understanding basic Python and automation logic',
        'The single most valuable personal finance lesson that should be taught in school',
        'How to use AI as a thinking partner without letting our own cognitive muscles atrophy',
        'Why adaptability and continuous relearning are the ultimate career insurance',
        'One practical innovation needed to improve road and public transit safety in our city',
      ],
    },
  ],
  'atomic-fact-extraction': [
    {
      nameId: 'Bedah Fakta Atomic: Laporan HSE, SOP & Investigasi',
      nameEn: 'Atomic Fact Extraction: HSE Reports, SOPs & Investigations',
      topicsId: [
        'Laporan Investigasi Insiden Keselamatan Kerja (HSE), Kronologi Teknis & Akar Masalah',
        'Dokumen Prosedur Standar Operasional (SOP) Evakuasi Darurat & Penanganan Kebocoran Gas',
        'Laporan Hasil Audit Kepatuhan APD, Temuan Pelanggaran & Rekomendasi Perbaikan Kontraktor',
        'Lembar Data Keselamatan Bahan Kimia (MSDS), Batas Paparan & Protokol Pertolongan Pertama',
        'Notulensi Rapat Komite K3 Bulanan: Statistik Jam Kerja Aman, Near-Miss & Target Kuartal',
        'Spesifikasi Teknis Pengujian Beban Crane, Tekanan Hidrolik & Jadwal Kalibrasi Berkala',
      ],
      topicsEn: [
        'HSE Workplace Incident Investigation Report, Technical Chronology & Root Causes',
        'Standard Operating Procedure (SOP) for Emergency Evacuation & Gas Leak Containment',
        'PPE Compliance Audit Report, Contractor Violations & Corrective Action Plans',
        'Material Safety Data Sheet (MSDS), Exposure Limits & First-Aid Protocols',
        'Monthly Safety Committee Minutes: Safe Man-Hours, Near-Miss Stats & Quarterly Targets',
        'Technical Crane Load-Testing Specifications, Hydraulic Limits & Calibration Schedules',
      ],
    },
    {
      nameId: 'Bedah Fakta Atomic: Riset Ilmiah, Medis & Neurosains',
      nameEn: 'Atomic Fact Extraction: Scientific, Medical & Brain Papers',
      topicsId: [
        'Artikel Ilmiah tentang Mekanisme Tidur Dalam, Hippocampus & Konsolidasi Memori Jangka Panjang',
        'Ringkasan Riset Produktivitas Kerja, Efek Multitasking & Dampak Distraksi Digital pada Otak',
        'Jurnal Medis tentang Hubungan Durasi Kerja Shift Malam, Kadar Kortisol & Risiko Kelelahan',
        'Studi Eksperimen Perbandingan Efektivitas Active Recall vs Membaca Ulang Pasif pada Mahasiswa',
        'Artikel Biologi Sel tentang Proses Mielinisasi Akson Saraf saat Latihan Terfokus (Deliberate Practice)',
        'Laporan Studi Epidemiologi Kualitas Udara Industri dan Fungsi Paru-Paru Pekerja Lapangan',
      ],
      topicsEn: [
        'Scientific Paper on Deep Sleep Mechanisms, Hippocampus & Long-Term Memory Consolidation',
        'Research Summary on Workplace Productivity, Multitasking Costs & Digital Distraction',
        'Medical Study on Night-Shift Duration, Cortisol Levels & Fatigue Risk',
        'Experimental Study Comparing Active Recall vs Passive Re-Reading Retention Rates',
        'Cell Biology Article on Neural Axon Myelination During Deliberate Practice',
        'Epidemiological Report on Industrial Air Quality and Field Worker Lung Function',
      ],
    },
    {
      nameId: 'Bedah Fakta Atomic: Ekonomi, Bisnis & Arsitektur Teknologi',
      nameEn: 'Atomic Fact Extraction: Economics, Business & Tech Docs',
      topicsId: [
        'Transkrip Penjelasan Strategi Ekonomi Makro, Mekanisme Inflasi & Kebijakan Suku Bunga',
        'Dokumen Post-Mortem Gangguan Server Cloud, Kronologi Downtime & Perbaikan Arsitektur',
        'Laporan Analisis Keuangan Tahunan: Rincian Pendapatan, Margin Operasi & Struktur Biaya',
        'Dokumentasi Teknis Cara Kerja Pipeline Data Python, Pelatihan Model AI & Evaluasi Akurasi',
        'Kajian Kelayakan Proyek Energi Surya Industri: Biaya Investasi, Output Listrik & Masa Balik Modal',
        'Ringkasan Kebijakan Keamanan Siber Perusahaan: Protokol Enkripsi, Hak Akses & Respons Insiden',
      ],
      topicsEn: [
        'Macroeconomic Strategy Transcript on Inflation Mechanisms & Central Bank Rate Policies',
        'Cloud Server Outage Post-Mortem Document, Downtime Timeline & Architecture Fixes',
        'Annual Financial Analysis Report: Revenue Breakdown, Operating Margins & Cost Structure',
        'Technical Documentation on Python Data Pipelines, AI Model Training & Accuracy Metrics',
        'Industrial Solar Feasibility Study: Capital Cost, Megawatt Output & Payback Period',
        'Corporate Cybersecurity Policy Summary: Encryption Standards, Access Control & Incident Response',
      ],
    },
  ],
  'evidence-quote-extraction': [
    {
      nameId: 'Audit Bukti Kutipan: Kontrak, Hukum & Kepatuhan SOP',
      nameEn: 'Evidence Quote Extraction: Contracts, Legal & SOP Audits',
      topicsId: [
        'Audit Kontrak Kerja / Klausul Kesepakatan Proyek, Sanksi Keterlambatan & Kewajiban Pihak',
        'Evaluasi Pedoman Keselamatan Alat Berat, Syarat Sertifikasi Operator & Batas Operasional',
        'Bedah Dokumen Perjanjian Tingkat Layanan (SLA) Vendor IT & Klausul Kompensasi Gangguan',
        'Analisis Peraturan Perusahaan tentang Jam Kerja, Lembur, Cuti & Prosedur Disiplin',
        'Audit Laporan Investigasi Kecelakaan: Mencocokkan Kesimpulan dengan Kutipan Bukti Saksi',
        'Pemeriksaan Klausul Garansi Mesin Industri & Pengecualian Kerusakan Akibat Kelalaian',
      ],
      topicsEn: [
        'Auditing Project Contract Clauses, Delay Penalties & Mutual Obligations with Exact Quotes',
        'Evaluating Heavy Equipment Safety Guidelines, Operator Certification & Operating Limits',
        'Analyzing IT Vendor Service Level Agreements (SLA) & Downtime Compensation Clauses',
        'Auditing Company Policy Documents on Working Hours, Overtime, Leave & Disciplinary Rules',
        'Accident Investigation Audit: Matching Conclusions Against Verbatim Witness Statements',
        'Reviewing Industrial Machine Warranty Clauses & Negligence Exclusion Conditions',
      ],
    },
    {
      nameId: 'Audit Bukti Kutipan: Artikel Ilmiah, Medis & Riset Data',
      nameEn: 'Evidence Quote Extraction: Scientific, Medical & Research Texts',
      topicsId: [
        'Analisis Artikel Medis & Neurosains dengan Bukti Kutipan Eksplisit ("...") per Klaim',
        'Bedah Jurnal Psikologi Kognitif tentang Batas Kapasitas Working Memory & Beban Informasi',
        'Audit Laporan Uji Klinis / Laboratorium: Metodologi, Ukuran Sampel, Hasil & Batasan Studi',
        'Verifikasi Klaim Artikel Kesehatan Populer Terhadap Teks Asli Jurnal Penelitiannya',
        'Ekstraksi Bukti Kutipan dari Studi Dampak Suhu Panas Ekstrem terhadap Konsentrasi Pekerja',
        'Analisis Makalah Teknologi AI tentang Penyebab Halusinasi Model & Teknik Mitigasinya',
      ],
      topicsEn: [
        'Analyzing Medical & Neuroscience Articles with Verbatim Evidence Quotes ("...") per Claim',
        'Auditing Cognitive Psychology Papers on Working Memory Limits & Information Overload',
        'Reviewing Clinical / Lab Trial Reports: Methodology, Sample Size, Findings & Limitations',
        'Fact-Checking Popular Health Claims Against Verbatim Quotes from the Source Study',
        'Extracting Evidence Quotes from Studies on Extreme Heat Impact on Worker Concentration',
        'Analyzing AI Research Papers on Model Hallucination Causes & Mitigation Techniques',
      ],
    },
    {
      nameId: 'Audit Bukti Kutipan: Wawancara Tokoh, Pidato & Laporan Bisnis',
      nameEn: 'Evidence Quote Extraction: Interviews, Speeches & Business Reports',
      topicsId: [
        'Bedah Transkrip Pernyataan Narasumber / Wawancara Eksekutif tanpa Mengubah Makna Asli',
        'Audit Laporan Keuangan & Klaim Performa Tahunan Perusahaan Beserta Catatan Risiko',
        'Analisis Transkrip Konferensi Pers Penanganan Krisis Perusahaan & Janji Tindak Lanjut',
        'Ekstraksi Poin & Kutipan Kunci dari Transkrip Debat Kebijakan Ekonomi dan Industri',
        'Bedah Surat Edaran Resmi Manajemen tentang Restrukturisasi Alur Kerja Antar Divisi',
        'Audit Ulasan & Umpan Balik Pelanggan untuk Memetakan Keluhan Utama Berbasis Kutipan Nyata',
      ],
      topicsEn: [
        'Analyzing Executive Interview Transcripts Without Distorting Original Meaning',
        'Auditing Annual Corporate Performance Reports and Risk Disclosure Statements',
        'Analyzing Crisis Management Press Conference Transcripts & Action Commitments',
        'Extracting Key Arguments & Verbatim Quotes from Economic Policy Debate Transcripts',
        'Auditing Official Management Memos on Cross-Department Workflow Restructuring',
        'Analyzing Customer Feedback Transcripts to Map Core Issues Using Verbatim Quotes',
      ],
    },
  ],
  'modular-transcript-reconstruction': [
    {
      nameId: 'Rekonstruksi 5 Pilar: Kuliah Sains Otak, Psikologi & Belajar',
      nameEn: '5-Pillar Reconstruction: Brain Science & Psychology Lectures',
      topicsId: [
        'Transkrip Kuliah / Podcast tentang Cara Kerja Otak, Pembentukan Kebiasaan & Fokus Mendalam',
        'Catatan Buku Non-Fiksi tentang Strategi Komunikasi Runtut, Negosiasi & Kepemimpinan',
        'Transkrip Seminar Neurosains: Mengapa Pikiran Melompat-lompat Saat Gugup & Cara Menatanya',
        'Materi Kuliah Psikologi Kognitif tentang Sistem Memori Jangka Pendek vs Jangka Panjang',
        'Transkrip Pembahasan Hukum Parkinson, Timeboxing, dan Cara Mengatasi Prokrastinasi Kronis',
        'Naskah Podcast tentang Kesehatan Mental, Manajemen Stres Kerja & Pemulihan Energi',
      ],
      topicsEn: [
        'Lecture / Podcast Transcript on Brain Mechanisms, Habit Formation & Deep Focus',
        'Non-Fiction Book Notes on Structured Communication, Negotiation & Leadership',
        'Neuroscience Seminar Transcript: Why Thoughts Jump When Nervous & How to Structure Them',
        'Cognitive Psychology Lecture on Working Memory vs Long-Term Memory Architecture',
        'Transcript on Parkinson’s Law, Timeboxing, and Overcoming Chronic Procrastination',
        'Podcast Script on Workplace Mental Health, Stress Regulation & Energy Recovery',
      ],
    },
    {
      nameId: 'Rekonstruksi 5 Pilar: Materi Pelatihan HSE, Teknik & Industri',
      nameEn: '5-Pillar Reconstruction: HSE Training & Engineering Modules',
      topicsId: [
        'Materi Pelatihan K3 / HSE Lapangan: Identifikasi Bahaya (HIRADC) & Pengendalian Risiko',
        'Transkrip Workshop Investigasi Kecelakaan Kerja: Metode 5-Whys, Fishbone & Swiss Cheese Model',
        'Naskah Pelatihan Teknis Keselamatan Bekerja di Ketinggian, Ruang Terbatas & Isolasi Energi LOTO',
        'Materi Pembekalan Supervisor Proyek: Komunikasi Efektif Saat Toolbox Meeting & Inspeksi',
        'Transkrip Kuliah Rekayasa Keandalan Sistem (Reliability Engineering) & Pencegahan Human Error',
        'Dokumen Panduan Tanggap Darurat Industri: Koordinasi Komando, Evakuasi & Pemulihan Operasi',
      ],
      topicsEn: [
        'HSE Field Training Module: Hazard Identification (HIRADC) & Risk Control Hierarchy',
        'Incident Investigation Workshop Transcript: 5-Whys, Fishbone & Swiss Cheese Models',
        'Technical Safety Training on Working at Heights, Confined Spaces & LOTO Isolation',
        'Project Supervisor Module: Effective Toolbox Meeting Communication & Site Inspections',
        'Reliability Engineering Lecture Transcript on System Redundancy & Human Error Prevention',
        'Industrial Emergency Response Guide: Command Coordination, Evacuation & Recovery',
      ],
    },
    {
      nameId: 'Rekonstruksi 5 Pilar: Teknologi AI, Python, Ekonomi & Keuangan',
      nameEn: '5-Pillar Reconstruction: AI, Python, Economics & Finance',
      topicsId: [
        'Transkrip Penjelasan Teknis Arsitektur AI, Pemrograman Python & Automasi Alur Kerja',
        'Naskah Materi Manajemen Keuangan Pribadi, Strategi Investasi, Inflasi & Psikologi Uang',
        'Transkrip Kuliah Ilmu Komputer: Struktur Data, Kompleksitas Algoritma & Desain Sistem',
        'Materi Workshop Prompt Engineering & Pemanfaatan Large Language Models untuk Produktivitas',
        'Transkrip Analisis Ekonomi Makro: Siklus Suku Bunga, Rantai Pasok Global & Daya Beli',
        'Naskah Bedah Strategi Bisnis: Model Bisnis Berkelanjutan, Efisiensi Operasi & Kepuasan Klien',
      ],
      topicsEn: [
        'Technical Transcript on AI Architecture, Python Programming & Workflow Automation',
        'Personal Finance Module Script: Investment Strategy, Inflation & Psychology of Money',
        'Computer Science Lecture Transcript: Data Structures, Algorithmic Complexity & System Design',
        'Workshop Material on Prompt Engineering & Leveraging LLMs for Professional Productivity',
        'Macroeconomic Analysis Transcript: Interest Rate Cycles, Supply Chains & Purchasing Power',
        'Business Strategy Breakdown: Sustainable Business Models, Operational Efficiency & Retention',
      ],
    },
  ],
};

// === SISTEM KATEGORI & SUBKATEGORI TOPIK TERKURASI (10 KATEGORI × 102 SUBKATEGORI = 1.008 TOPIK SELARAS PER GAME) ===
const CURATED_TOPIC_CATEGORIES = [
  {
    "id": "module-special",
    "icon": "🎯",
    "labelId": "Rekomendasi Khusus Modul Ini",
    "labelEn": "Top Picks for This Game",
    "descId": "3 Subkategori (18 Topik) yang dirancang khusus sesuai mekanisme unik game ini",
    "descEn": "3 Subcategories (18 Topics) specifically crafted for this game’s unique mechanics"
  },
  {
    "id": "work-hse",
    "icon": "🦺",
    "labelId": "Keselamatan Kerja (HSE / K3) & Lapangan",
    "labelEn": "Workplace Safety (HSE) & Field Operations",
    "descId": "11 Subkategori (110 Topik) seputar APD, HIRADC, LOTO, bekerja di ketinggian, ruang terbatas, alat berat & investigasi insiden",
    "descEn": "11 Subcategories (110 Topics) covering PPE, HIRADC, LOTO, working at heights, confined spaces, heavy equipment & incident audits",
    "subcategories": [
      {
        "nameId": "Alat Pelindung Diri (APD) & Kepatuhan Standar",
        "nameEn": "Personal Protective Equipment (PPE) & Compliance",
        "topicsId": [
          "Penggunaan Safety Helmet, Chin Strap & batas usia pakai plastik polietilena akibat paparan UV",
          "Standar pemakaian Full Body Harness Double Lanyard saat bekerja di atas ketinggian 1,8 meter",
          "Pemilihan Safety Shoes berpelindung baja (steel toe cap) dan sol anti-tusuk di area konstruksi",
          "Kewajiban pelindung pendengaran Earplug dan Earmuff di ruang mesin dengan kebisingan di atas 85 dB",
          "Penggunaan kacamata keselamatan (Safety Goggles) dan Face Shield saat pekerjaan menggerinda",
          "Pemilihan jenis sarung tangan keselamatan (kulit, nitril, anti-potong, dan isolator listrik)",
          "Pemakaian respirator cartridge filter khusus saat menangani uap bahan kimia beracun",
          "Cara menegur rekan kerja atau kontraktor secara sopan saat melepas APD di cuaca panas",
          "Inspeksi kelayakan harian APD sebelum mulai shift kerja dan prosedur penggantian APD rusak",
          "Mengapa kepatuhan APD harus lahir dari kesadaran keselamatan diri, bukan sekadar takut sanksi pengawas"
        ],
        "topicsEn": [
          "Safety Helmet usage, chin straps & polyethylene UV expiration limits on site",
          "Double-lanyard Full Body Harness standards when working above 1.8 meters",
          "Selecting steel-toe and puncture-resistant Safety Shoes in construction zones",
          "Mandatory Earplugs and Earmuffs in engine rooms exceeding 85 dB noise levels",
          "Wearing Safety Goggles and Face Shields during grinding and welding tasks",
          "Choosing the right safety gloves (leather, nitrile, cut-resistant, dielectric)",
          "Using specialized cartridge respirators when handling toxic chemical vapors",
          "Politely reminding a coworker or contractor who removed their PPE in hot weather",
          "Daily pre-shift PPE inspection routines and damaged gear replacement rules",
          "Building intrinsic PPE safety awareness rather than mere fear of supervisor fines"
        ]
      },
      {
        "nameId": "Bekerja di Ketinggian (Working at Height) & Perancah",
        "nameEn": "Working at Heights & Scaffolding Safety",
        "topicsId": [
          "Pemeriksaan kelayakan perancah (Scaffolding) dan pemasangan label Scafftag hijau/merah",
          "Titik angkur (Anchor Point) yang aman untuk mengaitkan hook Full Body Harness",
          "Pencegahan bahaya benda jatuh dari ketinggian (Dropped Objects) dengan pemasangan Toe Board & jaring",
          "Aturan kemiringan tangga portabel (rasio 4:1) dan prinsip 3 titik kontak saat memanjat",
          "Batas kecepatan angin maksimum untuk menghentikan pekerjaan di atas struktur terbuka",
          "Penggunaan Mobile Elevating Work Platform (MEWP / Scissor Lift) yang aman di lantai rata",
          "Rencana penyelamatan darurat (Rescue Plan) bagi pekerja yang tergantung di harness (Suspension Trauma)",
          "Pemeriksaan kondisi Lanyard, Shock Absorber, dan Karabiner sebelum naik ke atap pabrik",
          "Pemasangan pagar pengaman sementara (Guardrail) di tepi lantai gedung yang belum selesai",
          "Koordinasi barikade area bawah saat ada tim yang sedang memperbaiki instalasi di plafon"
        ],
        "topicsEn": [
          "Scaffolding safety inspection and green/red Scafftag tagging procedures",
          "Verifying certified Anchor Points before clipping a Full Body Harness hook",
          "Preventing Dropped Object hazards using toe boards, tool lanyards, and safety nets",
          "Portable ladder 4:1 angle ratio rules and maintaining 3 points of contact",
          "Maximum wind speed limits for halting outdoor high-elevation work",
          "Safe operation of Scissor Lifts and boom lifts (MEWP) on level ground",
          "Emergency rescue plans to prevent Suspension Trauma after a fall arrest",
          "Inspecting lanyards, shock absorbers, and carabiners before roof access",
          "Installing temporary perimeter guardrails on unfinished building floors",
          "Barricading floor zones below active overhead maintenance work"
        ]
      },
      {
        "nameId": "Ruang Terbatas (Confined Space) & Deteksi Gas",
        "nameEn": "Confined Space Entry & Gas Detection",
        "topicsId": [
          "Pengukuran kadar oksigen (19,5%–23,5%) menggunakan Multi-Gas Detector sebelum masuk tangki",
          "Bahaya mematikan gas Hidrogen Sulfida (H2S) dan Karbon Monoksida (CO) di ruang bawah tanah",
          "Peran wajib petugas jaga luar (Standby Man / Hole Watcher) di pintu masuk Confined Space",
          "Pemasangan blower ventilasi paksa (Forced Ventilation) untuk mendorong udara segar ke dalam silo",
          "Prosedur komunikasi berkala antara pekerja di dalam tangki dan petugas jaga di luar",
          "Larangan mutlak melakukan penyelamatan masuk tanpa alat bantu napas SCBA saat rekan pingsan",
          "Pemeriksaan batas ledak bawah (Lower Explosive Limit / LEL) uap bahan bakar di dalam pipa",
          "Penerbitan Confined Space Entry Permit dan pencatatan waktu masuk-keluar setiap personel",
          "Pencucian dan pengurasan sisa lumpur kimia (Purging & Flushing) sebelum teknisi masuk ke bejana",
          "Pencahayaan tegangan rendah (Explosion Proof 24V) untuk penerangan kerja di ruang terbatas"
        ],
        "topicsEn": [
          "Testing oxygen levels (19.5%–23.5%) with a Multi-Gas Detector before tank entry",
          "Fatal risks of Hydrogen Sulfide (H2S) and Carbon Monoxide (CO) in underground pits",
          "Mandatory duties of the external Standby Man (Hole Watcher) at the entry hatch",
          "Setting up forced ventilation blowers to supply fresh air into silos",
          "Continuous communication protocols between entrants and the outside attendant",
          "Why entering a confined space without SCBA to rescue a downed worker is fatal",
          "Monitoring Lower Explosive Limit (LEL) combustible vapor levels inside pipelines",
          "Issuing Confined Space Entry Permits and logging exact entry/exit headcounts",
          "Purging and flushing chemical sludge residues before vessel inspection",
          "Using 24V explosion-proof lighting inside hazardous confined spaces"
        ]
      },
      {
        "nameId": "Isolasi Energi (LOTO) & Keselamatan Listrik",
        "nameEn": "Lockout Tagout (LOTO) & Electrical Safety",
        "topicsId": [
          "7 Langkah prosedur Lockout Tagout (LOTO) sebelum melakukan perbaikan mesin industri",
          "Prinsip 'Satu Gembok Satu Nyawa': mengapa kunci gembok LOTO tidak boleh dititipkan ke orang lain",
          "Bahaya sisa energi tersimpan (kapasitor listrik, pegas mekanis, tekanan hidrolik & uap panas)",
          "Langkah uji coba nyala (Try Out / Zero Energy Verification) setelah gembok LOTO dipasang",
          "Penggunaan Group Lockbox ketika satu mesin besar dikerjakan oleh banyak teknisi lintas divisi",
          "Prosedur pergantian shift untuk gembok LOTO agar mesin tidak dinyalakan tanpa sengaja",
          "Pemeriksaan kabel power alat kerja portabel yang terkelupas dan penggunaan ELCB anti-setrum",
          "Jarak aman bekerja di dekat jaringan kabel listrik tegangan tinggi (Overhead Power Lines)",
          "Bahaya ledakan busur listrik (Arc Flash) pada panel distribusi utama dan APD tahan api khusus",
          "Penanganan darurat korban tersengat listrik tanpa ikut tersengat arus yang masih aktif"
        ],
        "topicsEn": [
          "The 7-step Lockout Tagout (LOTO) procedure before servicing industrial machinery",
          "One Lock, One Person: why LOTO padlock keys must never be shared",
          "Bleeding residual stored energy (capacitors, coiled springs, hydraulic & steam pressure)",
          "Zero Energy Verification (Try-Out step) after applying LOTO padlocks",
          "Using a Group Lockbox when multiple technicians service a single large system",
          "Shift-handover LOTO lock transfer rules to prevent accidental machine startup",
          "Inspecting portable power cords for frayed insulation and verifying RCD/ELCB protection",
          "Maintaining safe clearance distances near high-voltage overhead power lines",
          "Arc Flash hazards on main electrical switchgear and flame-resistant PPE",
          "Safe emergency response when rescuing an electric-shock victim"
        ]
      },
      {
        "nameId": "Izin Kerja Panas (Hot Work) & Pencegahan Kebakaran",
        "nameEn": "Hot Work Permits & Fire Prevention",
        "topicsId": [
          "Aturan jarak aman 11 meter (35 kaki) bebas bahan mudah terbakar di sekitar lokasi pengelasan",
          "Penggunaan selimut tahan api (Fire Blanket) untuk menahan percikan bunga api las",
          "Tugas petugas Fire Watch memantau lokasi kerja hingga 30–60 menit setelah pengelasan selesai",
          "Klasifikasi kebakaran (Kelas A, B, C, D, K) dan cara memilih jenis tabung APAR yang tepat",
          "Teknik penggunaan APAR dengan rumus PASS (Pull, Aim, Squeeze, Sweep) ke pangkal api",
          "Pemeriksaan tekanan manometer, segel pin, dan masa kedaluwarsa tabung APAR bulanan",
          "Pemasangan Flashback Arrestor pada tabung oksigen dan asetilena untuk mencegah ledakan balik",
          "Larangan mengelas di dekat tangki bekas bahan bakar tanpa pembersihan gas dan uji LEL",
          "Pemeliharaan jalur evakuasi kebakaran dan pintu darurat agar tidak terhalang tumpukan barang",
          "Simulasi pemadaman api awal dan koordinasi tim tanggap darurat gedung (Fire Warden)"
        ],
        "topicsEn": [
          "The 11-meter (35-foot) flammable clearance rule around welding and cutting zones",
          "Deploying Fire Blankets to contain welding sparks and slag spatter",
          "Fire Watch duties monitoring the area for 30–60 minutes after hot work finishes",
          "Fire classes (A, B, C, D, K) and selecting the correct extinguisher agent",
          "Operating a fire extinguisher using the PASS technique (Pull, Aim, Squeeze, Sweep)",
          "Monthly inspection of extinguisher pressure gauges, safety pins, and expiry tags",
          "Installing Flashback Arrestors on oxygen-acetylene cylinders to prevent explosions",
          "Never welding on used fuel drums without thorough gas purging and LEL testing",
          "Keeping fire exit corridors and emergency doors 100% clear of storage clutter",
          "Running incipient fire drills and coordinating floor Fire Wardens"
        ]
      },
      {
        "nameId": "Alat Berat, Crane, Forklift & Operasi Angkat (Lifting)",
        "nameEn": "Heavy Equipment, Cranes, Forklifts & Lifting",
        "topicsId": [
          "Penyusunan Lifting Plan dan perhitungan batas beban kerja aman (Safe Working Load / SWL)",
          "Larangan keras berjalan atau berdiri di bawah beban yang sedang diangkat oleh Crane (Suspended Load)",
          "Pemeriksaan kondisi tali kawat baja (Wire Rope), Webbing Sling, dan Shackle sebelum pengangkatan",
          "Penggunaan tali pandu (Tagline) untuk mengendalikan ayunan beban besar dari jarak aman",
          "Komunikasi aba-aba tangan standar antara Rigger (Juru Ikat) tunggal dan Operator Crane",
          "Batas kecepatan maksimum Forklift di dalam gudang dan kewajiban membunyikan klakson di persimpangan",
          "Bahaya titik buta (Blind Spot) di sekitar truk tambang/excavator dan aturan kontak mata dengan operator",
          "Pemisahan jalur pejalan kaki (Pedestrian Walkway) dari jalur lintasan alat berat di pabrik",
          "Pemeriksaan landasan tanah dan pemasangan bantalan Outrigger Crane agar tidak amblas/terguling",
          "Prosedur parkir aman Forklift: menurunkan garpu rata ke lantai, rem tangan aktif & cabut kunci"
        ],
        "topicsEn": [
          "Drafting a Lifting Plan and verifying Safe Working Load (SWL) capacity charts",
          "Never walking or standing beneath a suspended crane load",
          "Inspecting wire ropes, webbing slings, and shackles before rigging a lift",
          "Using taglines to control load swing from a safe distance",
          "Standard hand-signal communication between the designated Rigger and Crane Operator",
          "Warehouse forklift speed limits and mandatory horn warnings at blind intersections",
          "Heavy equipment blind spots and making eye contact with operators before approaching",
          "Physical barriers separating pedestrian walkways from forklift traffic lanes",
          "Verifying ground bearing capacity and outrigger pads to prevent crane tip-overs",
          "Safe forklift parking: forks flat on the floor, parking brake set & key removed"
        ]
      },
      {
        "nameId": "Bahan Kimia Berbahaya (B3 / MSDS) & Penanganan Tumpahan",
        "nameEn": "Hazardous Materials (HazMat / SDS) & Spill Response",
        "topicsId": [
          "Cara membaca 16 bagian Lembar Data Keselamatan Bahan (MSDS / SDS) sebelum menggunakan bahan kimia",
          "Arti piktogram bahaya GHS (mudah terbakar, korosif, beracun akut, bahaya lingkungan)",
          "Kewajiban pelabelan ulang (Secondary Labeling) saat memindahkan cairan kimia ke wadah botol kecil",
          "Aturan kompatibilitas penyimpanan bahan kimia agar asam kuat tidak bercampur dengan bahan pemicu reaksi",
          "Penggunaan palet penampung tumpahan (Secondary Containment / Spill Pallet) di bawah drum oli & kimia",
          "Langkah penggunaan Spill Kit (absorbent pad, bantal penyerap, sarung tangan nitril) saat drum bocor",
          "Lokasi dan pemeriksaan fungsi pancuran darurat (Emergency Shower & Eyewash Station) di laboratorium",
          "Bahaya mencampur cairan pembersih pemutih (klorin) dengan amonia atau pembersih asam",
          "Prosedur pembuangan limbah B3 terpilah melalui pengelola berizin agar tidak mencemari tanah",
          "Pertolongan pertama saat kulit atau mata terkena percikan cairan korosif (bilas air mengalir 15 menit)"
        ],
        "topicsEn": [
          "Reading the 16 sections of a Safety Data Sheet (SDS) before handling chemicals",
          "Understanding GHS hazard pictograms (flammable, corrosive, toxic, oxidizer)",
          "Mandatory secondary container labeling when transferring chemicals to smaller bottles",
          "Chemical storage compatibility rules to keep acids away from reactive bases",
          "Using secondary containment spill pallets beneath oil and chemical drums",
          "Deploying a Spill Kit (absorbent pads, booms, PPE) during a chemical leak",
          "Testing Emergency Showers and Eyewash Stations weekly for unobstructed flow",
          "Why mixing bleach with ammonia or acidic cleaners releases deadly toxic gas",
          "Segregating and disposing of hazardous waste through licensed handlers",
          "First-aid flushing for 15 minutes with running water after corrosive splashes"
        ]
      },
      {
        "nameId": "Toolbox Meeting, HIRADC, JSA & Budaya Keselamatan",
        "nameEn": "Toolbox Meetings, HIRADC, JSA & Safety Culture",
        "topicsId": [
          "Cara membawakan Toolbox Meeting pagi selama 5–10 menit yang interaktif dan tidak membosankan",
          "Penyusunan Job Safety Analysis (JSA): membagi pekerjaan menjadi langkah, bahaya, dan pengendalian",
          "Penerapan metode HIRADC untuk menghitung matriks probabilitas × keparahan risiko kerja",
          "5 Hierarki Pengendalian Bahaya: mengapa Eliminasi & Rekayasa Teknis lebih kuat daripada sekadar APD",
          "Hak dan kewajiban pekerja untuk menghentikan pekerjaan tidak aman (Stop Work Authority)",
          "Membangun budaya Just Culture: membedakan kesalahan manusia tidak sengaja vs pelanggaran sengaja",
          "Cara melakukan observasi perilaku keselamatan ( Safety Walk / BBS) dengan pendekatan dialog positif",
          "Mengatasi rasa sungkan pekerja junior untuk mengingatkan senior yang melanggar prosedur keselamatan",
          "Pentingnya induksi keselamatan (Safety Induction) bagi tamu dan pekerja baru di hari pertama",
          "Menghubungkan keselamatan kerja di proyek dengan kebahagiaan keluarga yang menunggu di rumah"
        ],
        "topicsEn": [
          "Leading an engaging 5-to-10-minute morning Toolbox Meeting with field crews",
          "Writing a Job Safety Analysis (JSA): breaking tasks into steps, hazards & controls",
          "Applying HIRADC risk matrices (Probability × Severity) before project execution",
          "The 5-level Hierarchy of Controls: why Engineering Controls beat relying on PPE alone",
          "Empowering workers to exercise Stop Work Authority whenever conditions turn unsafe",
          "Building a Just Culture: distinguishing honest human error from reckless violation",
          "Conducting positive Behavior-Based Safety (BBS) walks through two-way dialogue",
          "Overcoming hierarchy barriers so junior staff can speak up about safety risks",
          "Delivering clear day-one Safety Inductions for visitors and new contractors",
          "Connecting workplace safety habits to returning home safely to family every day"
        ]
      },
      {
        "nameId": "Investigasi Insiden, Near-Miss & Metode Akar Masalah",
        "nameEn": "Incident Investigation, Near-Miss & Root Cause Analysis",
        "topicsId": [
          "Mengapa piramida keselamatan Heinrich/Bird menunjukkan bahwa 300 Near-Miss mendahului 1 kecelakaan fatal",
          "Langkah pengamanan lokasi kejadian (TKP) dan pengumpulan bukti fisik segera setelah insiden terjadi",
          "Teknik mewawancarai saksi mata insiden secara empatik (bukan interogasi menyalahkan) agar fakta keluar utuh",
          "Penerapan metode 5-Whys untuk menelusuri penyebab langsung hingga ke akar masalah sistemik",
          "Penggunaan diagram tulang ikan (Fishbone / Ishikawa: Man, Machine, Method, Material, Environment)",
          "Membedakan Tindakan Tidak Aman (Unsafe Act) dan Kondisi Tidak Aman (Unsafe Condition)",
          "Menyusun tindakan perbaikan dan pencegahan (CAPA) dengan penanggung jawab dan tenggat waktu jelas",
          "Membagikan pelajaran dari insiden (Safety Alert / Lesson Learned) ke seluruh cabang agar tidak terulang",
          "Menghitung indikator keselamatan Lagging (TRIR, Lost Time Injury) vs Leading Indicator (jumlah inspeksi)",
          "Audit efektivitas tindakan perbaikan 30 hari pasca-insiden untuk memastikan solusi benar-benar berjalan"
        ],
        "topicsEn": [
          "Why the safety pyramid shows 300 Near-Misses precede 1 fatal accident",
          "Securing the incident scene and preserving physical evidence immediately",
          "Interviewing incident witnesses with empathy rather than blame to uncover facts",
          "Using the 5-Whys method to trace direct causes down to systemic root causes",
          "Mapping incident factors with a Fishbone Diagram (People, Machine, Method, Environment)",
          "Distinguishing Unsafe Acts from underlying Unsafe Conditions",
          "Drafting Corrective and Preventive Actions (CAPA) with clear owners and deadlines",
          "Sharing one-page Safety Alerts (Lessons Learned) across all project sites",
          "Balancing Lagging Indicators (LTIFR) with proactive Leading Indicators",
          "Auditing corrective actions 30 days post-incident to verify lasting effectiveness"
        ]
      },
      {
        "nameId": "Tanggap Darurat, Evakuasi, Medis & P3K Lapangan",
        "nameEn": "Emergency Response, Evacuation & First Aid",
        "topicsId": [
          "Peran struktur komando tanggap darurat (Incident Commander, tim evakuasi, tim pemadam & tim medis)",
          "Prosedur bunyi alarm darurat, penghentian mesin aman, dan berjalan cepat menuju Assembly Point",
          "Cara melakukan penghitungan jumlah personel (Headcount / Roll Call) di titik kumpul evakuasi",
          "Langkah dasar bantuan hidup dasar (RJP / CPR) dan penggunaan alat kejut jantung otomatis (AED)",
          "Penanganan pertama pada pekerja yang mengalami sengatan panas (Heat Stroke) vs kelelahan panas",
          "Tindakan cepat menghentikan pendarahan luar dengan tekanan langsung dan pembalut steril",
          "Prosedur penanganan patah tulang atau cedera tulang belakang tanpa memindahkan korban secara sembarangan",
          "Isi wajib kotak P3K tempat kerja dan larangan menyimpan obat minum tanpa pengawasan medis",
          "Format pelaporan telepon darurat yang tenang dan presisi (Lokasi, Jenis Insiden, Jumlah Korban, Bahaya Aktif)",
          "Evaluasi kecepatan waktu tanggap (Response Time) setelah simulasi latihan evakuasi tahunan"
        ],
        "topicsEn": [
          "Emergency Response Team roles (Incident Commander, fire team, first aid, evacuation)",
          "Hearing the emergency alarm, shutting down equipment safely & heading to Assembly Points",
          "Conducting fast, accurate roll-call headcounts at the evacuation assembly area",
          "Basic Life Support (CPR chest compressions) and deploying an Automated External Defibrillator (AED)",
          "Recognizing and cooling down Heat Stroke vs Heat Exhaustion in field workers",
          "Controlling severe external bleeding using direct pressure and sterile dressings",
          "Stabilizing suspected fractures or spinal injuries without moving the victim recklessly",
          "Mandatory workplace First-Aid Kit contents and monthly restocking checks",
          "Delivering a calm, precise emergency call (Location, Incident, Casualties, Active Hazards)",
          "Evaluating evacuation drill response times and fixing bottleneck exits"
        ]
      },
      {
        "nameId": "Ergonomi, Kesehatan Kerja (Occupational Health) & Lingkungan",
        "nameEn": "Ergonomics, Occupational Health & Industrial Hygiene",
        "topicsId": [
          "Teknik mengangkat beban manual (Manual Handling) dengan tumpuan otot kaki, bukan membungkukkan punggung",
          "Pengaturan tinggi layar monitor sejajar mata dan sandaran kursi untuk mencegah saraf terjepit",
          "Bahaya getaran mekanis (Hand-Arm Vibration) pada operator alat bor/jackhammer dan rotasi jam kerja",
          "Pengendalian paparan debu silika dan asap las menggunakan sistem penyedot lokal (Local Exhaust Ventilation)",
          "Pencahayaan minimum ruang kerja (Lux level) untuk mencegah kelelahan mata dan kesalahan baca instrumen",
          "Manajemen kelelahan (Fatigue Risk Management) untuk pengemudi alat berat dan pekerja shift malam",
          "Pemeriksaan kesehatan berkala tahunan (Medical Check-Up / MCU) sesuai risiko paparan jabatan",
          "Penerapan prinsip 5R / 5S (Ringkas, Rapi, Resik, Rawat, Rajin) untuk mencegah bahaya tersandung di bengkel",
          "Pengelolaan sanitasi, air minum bersih, dan ventilasi udara di barak/kantin pekerja proyek",
          "Dukungan kesehatan mental dan manajemen stres kerja di lingkungan proyek bertekanan tinggi"
        ],
        "topicsEn": [
          "Safe Manual Handling technique: lifting with your legs and keeping the load close to your core",
          "Setting monitor height at eye level and lumbar support to prevent office back strain",
          "Managing Hand-Arm Vibration Syndrome (HAVS) risks through tool damping and job rotation",
          "Controlling silica dust and welding fumes with Local Exhaust Ventilation (LEV)",
          "Maintaining proper workplace lighting (Lux levels) to prevent eye strain and reading errors",
          "Fatigue Risk Management Systems (FRMS) for heavy-vehicle drivers and night shifts",
          "Annual occupational Medical Check-Ups (MCU) tailored to specific job exposure risks",
          "Applying 5S housekeeping (Sort, Set, Shine, Standardize, Sustain) to eliminate trip hazards",
          "Ensuring clean drinking water, sanitation, and airflow in project camp facilities",
          "Supporting psychological safety and stress management in high-pressure project environments"
        ]
      }
    ]
  },
  {
    "id": "office-career",
    "icon": "🏢",
    "labelId": "Karier Kantor, Manajemen Proyek & Kepemimpinan",
    "labelEn": "Office Career, Project Management & Leadership",
    "descId": "11 Subkategori (110 Topik) seputar rapat, koordinasi lintas divisi, negosiasi deadline, kepemimpinan & SOP",
    "descEn": "11 Subcategories (110 Topics) covering meetings, cross-team coordination, deadlines, leadership & SOPs",
    "subcategories": [
      {
        "nameId": "Rapat Harian (Daily Standup) & Laporan Progres",
        "nameEn": "Daily Standup Meetings & Progress Reporting",
        "topicsId": [
          "Menyampaikan laporan progres harian dalam 90 detik: apa yang selesai kemarin, target hari ini & kendala",
          "Menyusun laporan mingguan yang menonjolkan hasil nyata (dampak & angka), bukan sekadar daftar kesibukan",
          "Melaporkan potensi keterlambatan proyek lebih awal beserta 2 opsi solusi mitigasi kepada manajer",
          "Memimpin rapat pagi agar tetap fokus pada agenda dan selesai tepat waktu dalam 15 menit",
          "Mencatat poin keputusan rapat (Minutes of Meeting) lengkap dengan nama PIC dan tenggat waktu",
          "Menjawab pertanyaan mendadak dari direktur saat sesi pemaparan laporan bulanan divisi",
          "Mengubah data tabel yang rumit menjadi 3 poin kesimpulan eksekutif yang langsung mudah dipahami",
          "Meminta bantuan sumber daya tambahan secara jelas ketika menemukan hambatan teknis di lapangan",
          "Menyampaikan kabar buruk atau kegagalan target secara jujur, objektif, dan berorientasi perbaikan",
          "Melakukan tindak lanjut (Follow-up) atas janji tugas rekan kerja tanpa terkesan menggurui"
        ],
        "topicsEn": [
          "Delivering a 90-second Daily Standup: completed yesterday, today’s focus & blockers",
          "Writing weekly reports that highlight measurable outcomes rather than busywork",
          "Flagging a potential project delay early along with 2 concrete mitigation options",
          "Running a focused morning standup that stays on track and finishes in 15 minutes",
          "Capturing clear Minutes of Meeting (MoM) with action owners and due dates",
          "Answering unexpected executive questions calmly during a monthly business review",
          "Distilling complex spreadsheets into 3 executive takeaways for decision-makers",
          "Requesting additional resources clearly when hitting a technical bottleneck",
          "Communicating bad news or missed targets objectively with a recovery plan",
          "Following up on a colleague’s overdue action item politely and effectively"
        ]
      },
      {
        "nameId": "Koordinasi Lintas Divisi & Serah Terima Tugas",
        "nameEn": "Cross-Functional Coordination & Task Handovers",
        "topicsId": [
          "Menyamakan jadwal antara tim Engineering, tim Procurement, dan tim HSE sebelum proyek dimulai",
          "Prosedur serah-terima pekerjaan (Handover) sebelum mengambil cuti tahunan agar tim tidak bingung",
          "Menyelesaikan kesalahpahaman spesifikasi teknis antara tim desain dan tim pelaksana lapangan",
          "Meminta data penting dari divisi lain yang sedang sama-sama sibuk mengejar penutupan akhir bulan",
          "Menyusun checklist bersama agar pekerjaan yang melibatkan 3 departemen tidak saling lempar tanggung jawab",
          "Mengkoordinasikan jadwal pemeliharaan mesin dengan bagian produksi agar target harian tidak terganggu",
          "Membangun hubungan baik dengan staf administrasi, gudang, dan keamanan di lokasi proyek",
          "Menangani perubahan mendadak dari klien dan meneruskannya secara jernih ke seluruh tim teknis",
          "Menyelaraskan standar dokumentasi antara kantor pusat dan cabang daerah",
          "Mengadakan rapat evaluasi singkat (Retrospective) lintas divisi setelah proyek besar selesai"
        ],
        "topicsEn": [
          "Aligning schedules across Engineering, Procurement, and HSE before project kickoff",
          "Creating a foolproof task handover document before taking annual leave",
          "Resolving technical spec misunderstandings between design and field teams",
          "Requesting urgent data from another busy department during month-end close",
          "Using shared checklists so cross-department workflows never fall through the cracks",
          "Coordinating machine maintenance windows with production to avoid output loss",
          "Building strong working relationships with admin, warehouse, and site security staff",
          "Translating last-minute client changes into clear tasks for technical teams",
          "Standardizing documentation templates between head office and regional branches",
          "Running a constructive cross-team Retrospective after completing a major project"
        ]
      },
      {
        "nameId": "Negosiasi Tenggat Waktu (Deadline) & Prioritas Kerja",
        "nameEn": "Negotiating Deadlines & Managing Competing Priorities",
        "topicsId": [
          "Cara bernegosiasi ketika atasan memberikan tugas mendadak padahal sedang mengerjakan proyek kritis",
          "Menggunakan Matriks Eisenhower (Penting vs Mendesak) untuk menyusun urutan kerja harian",
          "Menolak secara sopan tambahan fitur di luar kesepakatan awal (Scope Creep) agar jadwal rilis aman",
          "Meminta perpanjangan waktu 48 jam secara profesional karena menunggu verifikasi keselamatan",
          "Membagi pekerjaan besar menjadi pengiriman bertahap (Milestone) agar klien melihat progres nyata",
          "Menangani dua manajer berbeda yang sama-sama mengklaim tugas mereka harus diselesaikan hari ini",
          "Mengkomunikasikan kapasitas kerja tim secara transparan berbasis data jam kerja (Man-Hours)",
          "Menyusun ulang prioritas kuartal ketika anggaran divisi dipangkas 20% di tengah jalan",
          "Menjaga kualitas pekerjaan inti saat harus menghadiri banyak rapat koordinasi",
          "Menetapkan batas jam komunikasi kerja di luar jam kantor tanpa mengurangi responsivitas darurat"
        ],
        "topicsEn": [
          "Negotiating priorities with your manager when an urgent task lands on a full plate",
          "Using the Eisenhower Matrix (Urgent vs Important) to structure daily execution",
          "Pushing back politely against Scope Creep to protect the launch deadline",
          "Requesting a 48-hour extension professionally to complete critical safety checks",
          "Breaking a massive deliverable into phased milestones to show early progress",
          "Resolving conflicting urgent requests from two different managers simultaneously",
          "Communicating team bandwidth transparently using actual man-hour data",
          "Re-prioritizing quarterly goals when department budget is cut by 20%",
          "Protecting deep-work execution blocks on days packed with meetings",
          "Setting healthy after-hours communication boundaries while staying reachable for emergencies"
        ]
      },
      {
        "nameId": "Komunikasi dengan Atasan, Klien & Stakeholder",
        "nameEn": "Communicating with Managers, Clients & Stakeholders",
        "topicsId": [
          "Teknik komunikasi Bottom-Line Up Front (BLUF): menyampaikan kesimpulan di kalimat pertama kepada eksekutif",
          "Menangani klien yang marah karena keterlambatan pengiriman dengan empati dan rencana solusi konkret",
          "Meminta persetujuan anggaran (Budget Approval) untuk pembelian alat kerja baru dengan argumen ROI",
          "Menjelaskan masalah teknis yang rumit kepada klien non-teknis menggunakan bahasa bisnis yang sederhana",
          "Menyampaikan ketidaksetujuan terhadap ide atasan secara hormat dengan membawa data pembanding",
          "Mengelola ekspektasi stakeholder sejak hari pertama proyek agar tidak terjadi kekecewaan di akhir",
          "Menulis email profesional yang ringkas, jelas subjeknya, dan langsung menyebutkan tindakan yang dibutuhkan",
          "Menyambut kunjungan audit klien di lapangan dan menjawab pertanyaan kepatuhan dengan tenang",
          "Melakukan negosiasi harga dan syarat pembayaran dengan vendor baru",
          "Menjaga kepercayaan klien melalui pembaruan informasi proaktif sebelum mereka bertanya"
        ],
        "topicsEn": [
          "Using Bottom-Line Up Front (BLUF) to give executives the conclusion in sentence one",
          "De-escalating an upset client over a delivery delay with empathy and a concrete fix",
          "Pitching a new equipment budget approval using clear Return on Investment (ROI) numbers",
          "Translating complex technical bugs into plain business impact for non-technical clients",
          "Respectfully disagreeing with a manager’s proposal by presenting alternative data",
          "Setting realistic stakeholder expectations on day one of a complex project",
          "Writing crisp professional emails with actionable subject lines and clear requests",
          "Hosting a client audit visit on site and answering compliance questions confidently",
          "Negotiating pricing tiers and payment terms with a new equipment vendor",
          "Building client trust through proactive status updates before they have to ask"
        ]
      },
      {
        "nameId": "Penyelesaian Konflik Tim & Umpan Balik Konstruktif",
        "nameEn": "Team Conflict Resolution & Constructive Feedback",
        "topicsId": [
          "Memberikan umpan balik korektif menggunakan metode SBI (Situation, Behavior, Impact) secara empatik",
          "Menengahi perdebatan panas antara dua anggota tim yang berbeda pendapat soal metode kerja",
          "Menghadapi rekan kerja yang sering terlambat menyerahkan bagian tugasnya dalam proyek bersama",
          "Menerima kritik tajam terhadap hasil kerja kita dengan kepala dingin dan menanyakan langkah perbaikan",
          "Mengatasi anggota tim senior yang enggan mengikuti prosedur digital baru yang diterapkan perusahaan",
          "Membicarakan pembagian beban kerja yang terasa timpang secara terbuka di sesi 1-on-1",
          "Membangun kembali semangat tim setelah proyek mengalami kegagalan atau teguran manajemen",
          "Menghadapi rekan kerja yang suka memotong pembicaraan saat diskusi rapat berlangsung",
          "Memberikan apresiasi spesifik di depan tim untuk meningkatkan motivasi kerja rekan",
          "Mengubah budaya saling menyalahkan (Blame Game) menjadi budaya fokus mencari solusi sistemik"
        ],
        "topicsEn": [
          "Giving corrective feedback using the SBI model (Situation, Behavior, Impact)",
          "Mediating a heated disagreement between two teammates over technical approaches",
          "Addressing a colleague who repeatedly misses internal handoff deadlines",
          "Receiving tough criticism with poise and asking clarifying improvement questions",
          "Helping a senior team member adopt a new digital workflow without feeling disrespected",
          "Discussing an uneven workload distribution openly during a 1-on-1 check-in",
          "Rebuilding team morale after a project setback or management critique",
          "Handling a colleague who habitually interrupts others during team meetings",
          "Giving specific public praise to boost teammate engagement and ownership",
          "Replacing a finger-pointing Blame Culture with systemic problem-solving"
        ]
      },
      {
        "nameId": "Wawancara Kerja (Job Interview) & Pengembangan Karier",
        "nameEn": "Job Interviews, Promotions & Career Advancement",
        "topicsId": [
          "Menyusun perkenalan profesional 1 menit yang merangkum keahlian inti, pengalaman, dan nilai tambah",
          "Menjawab pertanyaan perilaku wawancara kerja dengan kerangka STAR (Situation, Task, Action, Result)",
          "Menceritakan kegagalan kerja di masa lalu dan pelajaran konkret yang membuat kita lebih matang",
          "Menjelaskan alasan melamar posisi baru tanpa menjelek-jelekkan perusahaan atau atasan sebelumnya",
          "Menyiapkan bukti portofolio dan metrik pencapaian sebelum meminta kenaikan gaji/promosi",
          "Menjawab pertanyaan tentang ekspektasi gaji dengan riset pasar dan rentang nilai yang logis",
          "Membuat rencana kerja 30-60-90 hari pertama ketika diterima di posisi atau perusahaan baru",
          "Membangun reputasi profesional (Personal Branding) melalui keandalan kerja dan kemampuan komunikasi",
          "Memilih mentor yang tepat di tempat kerja dan cara meminta bimbingan karier secara berkala",
          "Strategi berpindah jalur karier (Career Switch) dengan menggabungkan pengalaman lama dan skill teknologi baru"
        ],
        "topicsEn": [
          "Crafting a 1-minute professional pitch summarizing core skills and impact",
          "Answering behavioral interview questions using the STAR method",
          "Sharing a past workplace failure and the concrete system you built to prevent a repeat",
          "Explaining why you are leaving a job without speaking poorly of past employers",
          "Preparing a portfolio of measurable wins before requesting a promotion or raise",
          "Answering salary expectation questions using market data and value ranges",
          "Designing a 30-60-90 day onboarding plan when stepping into a new role",
          "Building workplace reputation through reliability and clear communication",
          "Finding a career mentor and asking high-value questions during mentorship chats",
          "Pivoting careers by combining domain field experience with new Python/AI skills"
        ]
      },
      {
        "nameId": "Kepemimpinan Lapangan, Delegasi & Coaching Tim",
        "nameEn": "Field Leadership, Delegation & Team Coaching",
        "topicsId": [
          "Cara mendelegasikan tugas secara jernih: menjelaskan tujuan akhir, batasan wewenang, dan standar sukses",
          "Perbedaan antara memantau progres kerja (Monitoring) vs mengatur secara berlebihan (Micromanaging)",
          "Melatih anggota tim junior dengan metode 'Saya Contohkan → Kita Lakukan Bersama → Kamu Lakukan Sendiri'",
          "Mengambil keputusan cepat di lapangan saat situasi darurat ketika informasi belum 100% lengkap",
          "Menjaga wibawa kepemimpinan sekaligus tetap mudah didekati oleh anggota tim untuk melapor masalah",
          "Memotivasi tim yang sedang kelelahan mengejar target akhir proyek (Project Crunch)",
          "Mengadakan sesi 1-on-1 bulanan yang efektif untuk mendengarkan aspirasi dan kendala anggota tim",
          "Menjadi perisai bagi tim dari tekanan birokrasi yang tidak perlu agar mereka fokus bekerja",
          "Mengakui kesalahan keputusan secara terbuka sebagai pemimpin untuk membangun rasa percaya tim",
          "Membangun kader pengganti (Succession Planning) agar tim tetap berjalan mulus saat pemimpin tidak di tempat"
        ],
        "topicsEn": [
          "Delegating effectively: defining the desired outcome, boundaries, and check-in points",
          "Balancing supportive progress monitoring vs suffocating micromanagement",
          "Training junior staff using the 'I Do → We Do → You Do' coaching progression",
          "Making decisive field calls under time pressure when information is incomplete",
          "Balancing leadership authority with psychological safety so staff report issues early",
          "Keeping team energy high during the final stretch of a demanding project",
          "Running meaningful monthly 1-on-1s to uncover blockers and career goals",
          "Shielding your execution team from unnecessary organizational noise",
          "Owning leadership mistakes openly to build deep team trust",
          "Cross-training backups (Succession Planning) so operations run smoothly when you are away"
        ]
      },
      {
        "nameId": "Audit Kualitas (QA/QC), SOP & Perbaikan Berkelanjutan",
        "nameEn": "Quality Assurance (QA/QC), SOPs & Continuous Improvement",
        "topicsId": [
          "Menulis dokumen Standar Operasional Prosedur (SOP) yang ringkas, visual, dan mudah diikuti pekerja baru",
          "Penerapan siklus PDCA (Plan, Do, Check, Act) untuk meningkatkan kualitas hasil kerja tim",
          "Prinsip Kaizen: bagaimana perbaikan kecil 1% setiap hari menghasilkan lompatan efisiensi besar",
          "Cara melakukan pemeriksaan kualitas di sumbernya (Poka-Yoke / Mistake Proofing) agar cacat tidak lolos",
          "Menyusun checklist verifikasi pra-kirim agar produk atau laporan bebas dari kesalahan fatal",
          "Mengukur tingkat kepuasan pengguna internal/eksternal dan menindaklanjuti keluhan berulang",
          "Menstandarkan tata letak alat kerja agar waktu pencarian barang turun dari 10 menit menjadi 30 detik",
          "Membedakan gejala masalah di permukaan vs akar kelemahan prosedur operasional",
          "Melakukan audit silang antar tim untuk menemukan blind-spot yang sering tidak disadari pemilik proses",
          "Mendokumentasikan pengetahuan praktis teknisi senior (Tacit Knowledge) menjadi panduan tertulis tim"
        ],
        "topicsEn": [
          "Writing visual, concise SOPs that new hires can actually follow on day one",
          "Applying the PDCA cycle (Plan, Do, Check, Act) to upgrade team workflows",
          "Kaizen principles: how 1% daily process improvements compound over a year",
          "Designing Poka-Yoke (mistake-proofing) checks so errors are caught at the source",
          "Creating pre-delivery QA checklists to eliminate recurring defects",
          "Tracking internal/external user feedback to fix top pain points systematically",
          "Standardizing tool layouts so search time drops from 10 minutes to 30 seconds",
          "Distinguishing surface symptoms from broken underlying SOPs",
          "Running peer cross-audits to spot operational blind spots",
          "Capturing senior technicians’ tacit tribal knowledge into shared team playbooks"
        ]
      },
      {
        "nameId": "Manajemen Risiko Proyek, Kontingensi & Pengadaan",
        "nameEn": "Project Risk Management, Contingency & Procurement",
        "topicsId": [
          "Menyusun Risk Register proyek: mengidentifikasi 5 risiko terbesar beserta rencana mitigasi dan cadangannya",
          "Mengapa estimasi waktu proyek sering meleset (Planning Fallacy) dan cara memberi buffer yang realistis",
          "Strategi memiliki minimal 2 vendor pemasok (Dual Sourcing) untuk komponen atau material kritis",
          "Menganalisis jalur kritis proyek (Critical Path Method) agar keterlambatan 1 tahap tidak menggeser tanggal rilis",
          "Menangani kenaikan harga bahan baku mendadak di tengah pelaksanaan kontrak jangka panjang",
          "Prosedur uji terima barang/sistem (Factory Acceptance Test & Site Acceptance Test) sebelum pelunasan",
          "Mengelola risiko pergantian personel kunci di tengah berjalannya proyek strategis",
          "Menyusun rencana pemulihan bencana (Business Continuity Plan) saat fasilitas utama mengalami gangguan",
          "Mengevaluasi rekam jejak keselamatan dan keandalan vendor sebelum memenangkan tender proyek",
          "Menutup proyek secara resmi (Project Closure) dengan audit anggaran dan rangkuman evaluasi"
        ],
        "topicsEn": [
          "Building a Project Risk Register with top 5 risks, triggers & contingency plans",
          "Overcoming the Planning Fallacy by adding realistic time and budget buffers",
          "Dual-sourcing critical materials so a single vendor failure never halts the project",
          "Protecting the project Critical Path so minor delays do not push back launch day",
          "Managing sudden raw material price spikes mid-way through a fixed-price contract",
          "Running Factory and Site Acceptance Tests (FAT/SAT) before final vendor sign-off",
          "Mitigating key-person turnover risk during a long-term strategic project",
          "Drafting a Business Continuity Plan (BCP) for facility or system outages",
          "Vetting contractor safety records and reliability before awarding a project bid",
          "Executing formal Project Closure with budget reconciliation and lessons learned"
        ]
      },
      {
        "nameId": "Presentasi Eksekutif, Data Storytelling & Proposal",
        "nameEn": "Executive Presentations, Data Storytelling & Proposals",
        "topicsId": [
          "Menyusun struktur presentasi persuasif: Masalah Nyata → Dampak Biaya/Risiko → Solusi → Bukti → Langkah Eksekusi",
          "Aturan 1 Slide 1 Pesan Utama agar audiens fokus mendengarkan pembicara, bukan sibuk membaca teks panjang",
          "Teknik membuka presentasi dalam 30 detik pertama dengan fakta mengejutkan atau pertanyaan pemantik",
          "Cara mengatur intonasi suara, jeda (Pause), dan kontak mata agar presentasi terdengar berwibawa",
          "Menghadapi pertanyaan skeptis atau interupsi dari peserta rapat dengan rumus Acknowledge–Bridge–Answer",
          "Menggunakan perbandingan konkret dan analogi visual saat memaparkan data angka berukuran besar",
          "Menyusun proposal efisiensi kerja 1 halaman (One-Pager) yang langsung disetujui manajemen",
          "Melakukan gladi bersih (Dry Run) dan mengantisipasi 5 pertanyaan tersulit sebelum presentasi penting",
          "Menutup presentasi dengan Call-to-Action (keputusan spesifik yang diminta hari itu) yang tegas",
          "Mengatasi rasa gemetar dan suara bergetar di menit pertama berbicara di depan pimpinan perusahaan"
        ],
        "topicsEn": [
          "Structuring a persuasive pitch: Problem → Risk/Cost → Solution → Proof → Next Steps",
          "Applying the One-Slide, One-Message rule so slides support rather than replace you",
          "Hooking the audience in the first 30 seconds with a striking metric or question",
          "Using vocal pacing, deliberate pauses, and eye contact to project executive presence",
          "Handling skeptical interruptions using the Acknowledge–Bridge–Answer framework",
          "Using concrete analogies to make large metrics and percentages memorable",
          "Writing a crisp One-Pager proposal that busy executives can approve in 3 minutes",
          "Running a timed dry-run and preparing for the 5 hardest Q&A questions",
          "Closing a presentation with an unmistakable Call-to-Action and decision timeline",
          "Calming first-minute stage fright and vocal tremor when presenting to leadership"
        ]
      },
      {
        "nameId": "Etika Profesional, Integritas & Budaya Kerja Unggul",
        "nameEn": "Professional Ethics, Integrity & High-Performance Culture",
        "topicsId": [
          "Menjaga integritas data laporan inspeksi meskipun ada tekanan untuk mempercantik angka di atas kertas",
          "Menolak pemberian gratifikasi atau hadiah dari vendor yang sedang mengikuti proses seleksi pengadaan",
          "Menjaga kerahasiaan dokumen internal dan data pelanggan saat bekerja di tempat umum/kafe",
          "Menepati komitmen waktu hadir rapat dan janji pengiriman tugas sebagai fondasi kepercayaan",
          "Bersikap objektif saat menilai kinerja anggota tim tanpa dipengaruhi kedekatan pribadi",
          "Menggunakan fasilitas dan anggaran perusahaan secara bertanggung jawab sesuai peruntukannya",
          "Menghormati keberagaman latar belakang budaya dan gaya komunikasi rekan kerja lintas daerah/negara",
          "Berani melaporkan potensi pelanggaran keselamatan atau kecurangan melalui jalur resmi (Whistleblowing)",
          "Menjaga sikap profesional di media sosial agar tidak merugikan reputasi diri maupun tempat kerja",
          "Membangun kebiasaan belajar sepanjang hayat agar selalu relevan dengan perkembangan industri"
        ],
        "topicsEn": [
          "Upholding inspection data integrity even under pressure to make metrics look good",
          "Declining vendor gifts or favors during an active procurement tender process",
          "Protecting confidential company and client data when working in public spaces",
          "Honoring meeting punctuality and delivery promises as the bedrock of trust",
          "Evaluating team performance objectively without personal bias or favoritism",
          "Managing company budgets and equipment with full accountability",
          "Respecting diverse cultural backgrounds and communication styles across global teams",
          "Speaking up through official channels when spotting safety or ethical violations",
          "Maintaining professional conduct on social media to protect personal and brand trust",
          "Committing to continuous lifelong learning to stay ahead of industry shifts"
        ]
      }
    ]
  },
  {
    "id": "social-daily",
    "icon": "💬",
    "labelId": "Obrolan Sosial, Tongkrongan & Relasi Sehari-hari",
    "labelEn": "Social Conversation, Hangouts & Daily Relationships",
    "descId": "11 Subkategori (110 Topik) seputar buka obrolan, nimbrung di tongkrongan, cerita harian, hobi, kuliner & empati",
    "descEn": "11 Subcategories (110 Topics) covering small talk, joining group chats, daily stories, hobbies, food & empathy",
    "subcategories": [
      {
        "nameId": "Sapaan Pertama & Kenalan Baru di Acara / Pelatihan",
        "nameEn": "First Greetings & Meeting New People at Events",
        "topicsId": [
          "Menyapa peserta yang duduk di sebelah saat menunggu dimulainya pelatihan sertifikasi HSE",
          "Berkenalan dengan peserta dari perusahaan lain saat antre mengambil kopi di sela seminar teknologi",
          "Memulai obrolan ramah dengan anggota baru yang baru pertama kali ikut latihan di klub olahraga",
          "Menyapa penumpang di kursi sebelah saat perjalanan kereta atau pesawat menuju luar kota",
          "Berkenalan dengan teman dari sahabatmu yang baru bergabung di meja makan malam",
          "Membuka percakapan santai dengan tetangga baru yang sedang merapikan teras rumahnya",
          "Menyapa pemateri atau instruktur seusai sesi workshop untuk menanyakan satu hal menarik",
          "Mencairkan suasana saat dibagi ke dalam kelompok diskusi berisi orang-orang yang belum saling kenal",
          "Memulai obrolan ringan di ruang tunggu bengkel atau klinik tanpa mengganggu privasi lawan bicara",
          "Bertukar kontak atau LinkedIn secara natural di akhir obrolan yang menyenangkan di acara komunitas"
        ],
        "topicsEn": [
          "Greeting the participant sitting next to you before an HSE certification class starts",
          "Striking up a conversation at the coffee line during a tech conference break",
          "Welcoming a first-time member joining your weekend sports or running club",
          "Making friendly small talk with your seatmate on an intercity train or flight",
          "Introducing yourself to a friend-of-a-friend who just joined the dinner table",
          "Greeting a new neighbor tidying up their porch on a Saturday morning",
          "Approaching a workshop speaker after the session with a thoughtful question",
          "Breaking the ice when placed into a breakout group with strangers",
          "Starting light, polite conversation in a service lounge or waiting area",
          "Exchanging contact info or LinkedIn naturally after a great networking chat"
        ]
      },
      {
        "nameId": "Obrolan Santai di Ruang Istirahat & Kantin Kantor",
        "nameEn": "Casual Chats in the Office Breakroom & Canteen",
        "topicsId": [
          "Menyapa rekan kerja dari divisi lain saat sama-sama menyeduh kopi di pantry pagi hari",
          "Meminta izin duduk satu meja di kantin saat jam makan siang sedang ramai dan membuka obrolan",
          "Membahas menu makan siang favorit di sekitar kantor yang enak dan ramah di kantong",
          "Ngobrol ringan tentang cuaca hari ini dan kondisi lalu lintas perjalanan berangkat kerja tadi pagi",
          "Menanyakan kesibukan proyek rekan divisi sebelah secara santai tanpa terkesan menginterogasi",
          "Berbagi camilan atau oleh-oleh kecil di ruang istirahat sebagai pembuka obrolan hangat",
          "Menyapa rekan kerja yang baru kembali masuk kantor setelah mengambil cuti liburan atau sembuh sakit",
          "Berdiskusi ringan tentang rencana istirahat akhir pekan saat hari Jumat sore menjelang pulang",
          "Ngobrol singkat di dalam lift atau lorong gedung dengan rekan dari lantai berbeda",
          "Mengajak rekan kerja baru untuk ikut makan siang bersama tim agar tidak merasa sendirian"
        ],
        "topicsEn": [
          "Chatting with a colleague from another division while making morning coffee in the pantry",
          "Asking to share a table in a crowded lunch canteen and starting a friendly chat",
          "Trading recommendations for the best affordable lunch spots near the office",
          "Making light small talk about today’s weather and the morning commute traffic",
          "Asking a colleague from another team how their week is going casually",
          "Sharing local snacks or trip souvenirs in the breakroom to spark warm conversation",
          "Welcoming a coworker back to the office after their vacation or sick leave",
          "Chatting on Friday afternoon about upcoming weekend plans and rest",
          "Exchanging brief, upbeat small talk in the elevator or hallway",
          "Inviting a new hire to join your lunch group so they feel welcomed"
        ]
      },
      {
        "nameId": "Nimbrung Obrolan Grup di Tongkrongan & Kafe",
        "nameEn": "Joining Group Conversations at Hangouts & Cafes",
        "topicsId": [
          "Ikut masuk ke obrolan 2 teman yang sedang seru membahas kemacetan dan rencana jalan-jalan ke Bandung",
          "Nimbrung secara natural saat teman-teman di meja sedang membicarakan pertandingan bola/badminton semalam",
          "Masuk ke diskusi grup ketika kamu baru saja datang menyusul ke kafe dan belum tahu topik yang dibahas",
          "Menambahkan pengalaman pribadimu yang lucu saat teman sedang menceritakan kejadian unik di jalan",
          "Ikut memberikan pendapat santai ketika teman-teman sedang berdebat memilih tempat makan malam",
          "Melempar pertanyaan yang melibatkan teman yang terlihat diam agar ia ikut masuk ke dalam obrolan grup",
          "Menanggapi cerita seru teman dengan ekspresi antusias ('Serius? Terus gimana kelanjutannya?')",
          "Mengalihkan topik obrolan grup secara halus ketika bahasan mulai terasa terlalu tegang atau sensitif",
          "Menyambung candaan ringan teman di tongkrongan tanpa menyinggung perasaan siapa pun",
          "Tetap nyambung dalam obrolan tentang topik yang belum terlalu kamu kuasai dengan bertanya secara antusias"
        ],
        "topicsEn": [
          "Jumping in naturally when two friends are talking about traffic and a weekend trip",
          "Joining a group table discussing last night’s exciting football or badminton match",
          "Catching up smoothly when you arrive late to a cafe hangout and ask what they’re discussing",
          "Adding a funny personal anecdote when a friend shares a quirky travel story",
          "Chiming in with a helpful suggestion when the group is deciding where to eat dinner",
          "Bringing a quiet friend into the group conversation with an inclusive question",
          "Reacting with genuine curiosity ('Seriously? What happened next?') to a friend’s story",
          "Pivoting the group topic gracefully when a discussion gets overly tense",
          "Building on light group humor without making anyone the target of the joke",
          "Staying engaged in an unfamiliar topic by asking curious, open questions"
        ]
      },
      {
        "nameId": "Cerita Perjalanan, Transportasi & Liburan Akhir Pekan",
        "nameEn": "Travel Stories, Commuting & Weekend Getaways",
        "topicsId": [
          "Menceritakan pengalaman perjalanan darat keluar kota dan pemandangan menarik di sepanjang rute",
          "Membahas perbandingan naik kereta api, pesawat, atau menyetir mobil sendiri saat liburan panjang",
          "Berbagi tips mencari tiket perjalanan dan penginapan yang nyaman tanpa menguras tabungan",
          "Menceritakan kejadian tak terduga saat liburan (seperti salah jalan atau hujan deras) yang berujung seru",
          "Mendiskusikan destinasi wisata alam (pegunungan vs pantai) untuk melepas penat kerja",
          "Membahas cara mengatasi kejenuhan saat terjebak macet panjang atau menunggu pesawat delay",
          "Menceritakan pengalaman pertama kali mengunjungi kota baru dan mencicipi suasana lokalnya",
          "Berbagi daftar barang bawaan praktis (packing list) agar perjalanan dinas atau liburan tetap ringkas",
          "Membahas tempat jalan-jalan singkat di dalam kota (Staycation / City Walk) untuk akhir pekan",
          "Menanyakan rekomendasi oleh-oleh khas daerah kepada teman yang berasal dari kota tersebut"
        ],
        "topicsEn": [
          "Sharing a memorable road trip story and scenic stops along the way",
          "Comparing train travel, flights, and driving for long-weekend holidays",
          "Trading tips on finding comfortable stays and travel deals on a budget",
          "Laughing about an unexpected travel hiccup (wrong turn or sudden rain) that turned fun",
          "Debating mountain escapes vs beach getaways for recharging after work",
          "Sharing ways to pass the time productively during traffic jams or flight delays",
          "Describing your first impression visiting a new city and exploring local neighborhoods",
          "Sharing minimalist packing tips for stress-free business trips and holidays",
          "Planning a relaxing local city walk or weekend staycation close to home",
          "Asking a friend for authentic local souvenir and food tips from their hometown"
        ]
      },
      {
        "nameId": "Rekomendasi Kuliner, Kopi, Film, Buku & Hiburan",
        "nameEn": "Food Spots, Coffee, Movies, Books & Entertainment",
        "topicsId": [
          "Berbagi rekomendasi warung makan atau restoran lokal yang punya rasa autentik dan porsi memuaskan",
          "Ngobrol tentang kebiasaan minum kopi pagi: kopi hitam, kopi susu gula aren, atau teh hangat",
          "Menceritakan isi film atau serial terbaru tanpa membocorkan akhir ceritanya (tanpa spoiler)",
          "Membahas satu buku atau podcast pengembangan diri yang paling mengubah cara pandangmu tahun ini",
          "Bertukar daftar lagu (playlist) atau musik favorit yang enak didengarkan saat sedang fokus bekerja",
          "Mendiskusikan pengalaman mencoba memasak menu baru sendiri di rumah pada akhir pekan",
          "Membahas jajanan kaki lima (street food) legendaris yang selalu ramai antrean di sore hari",
          "Ngobrol tentang saluran YouTube edukasi, sains, atau teknologi yang seru ditonton saat waktu luang",
          "Membandingkan serunya menonton film di bioskop bersama teman vs menonton santai di rumah",
          "Menanyakan makanan favorit masa kecil atau masakan rumahan yang paling bikin kangen"
        ],
        "topicsEn": [
          "Recommending a hidden-gem local eatery with authentic flavors and great portions",
          "Chatting about morning beverage rituals: black coffee, iced latte, or warm tea",
          "Reviewing a great movie or series you watched recently without giving away spoilers",
          "Sharing one book or podcast that shifted your perspective this year",
          "Swapping favorite music playlists for deep work or evening relaxation",
          "Talking about experimenting with a new home-cooked recipe over the weekend",
          "Discussing legendary local street food stalls worth waiting in line for",
          "Recommending educational science, history, or tech YouTube channels",
          "Comparing the cinema experience with cozy movie nights at home",
          "Asking about nostalgic childhood comfort foods and family recipes"
        ]
      },
      {
        "nameId": "Obrolan Hobi, Olahraga, Gym & Kebugaran Tubuh",
        "nameEn": "Hobbies, Sports, Gym Workouts & Active Living",
        "topicsId": [
          "Menceritakan rutinitas olahraga lari pagi atau jalan kaki sore untuk menjaga stamina setelah seharian bekerja",
          "Ngobrol dengan teman tentang cara memulai latihan beban di gym bagi pemula agar bebas cedera",
          "Membahas serunya main badminton, futsal, atau tenis meja bareng teman-teman kantor setiap minggu",
          "Mendiskusikan cara menjaga konsistensi olahraga ketika jadwal kerja sedang padat atau musim hujan",
          "Berbagi pengalaman mengikuti acara lari santai (Fun Run 5K/10K) atau bersepeda akhir pekan",
          "Ngobrol tentang hobi merawat tanaman, fotografi, merakit PC, atau bermain alat musik di waktu senggang",
          "Membahas perubahan kualitas tidur dan mood sejak rutin menggerakkan badan minimal 20 menit sehari",
          "Bertukar tips memilih sepatu lari atau perlengkapan olahraga yang nyaman dan awet dipakai",
          "Menceritakan tantangan mengurangi konsumsi minuman manis dan memperbanyak minum air putih",
          "Mengajak teman untuk ikut jadwal olahraga bareng akhir pekan ini agar lebih semangat"
        ],
        "topicsEn": [
          "Sharing your morning run or evening walk routine for post-work stress relief",
          "Talking about beginner-friendly gym strength training without risking injury",
          "Chatting about weekly office badminton, futsal, or table tennis matches",
          "Discussing how to stay consistent with workouts during busy weeks or rainy days",
          "Sharing the experience of joining a weekend 5K/10K fun run or cycling group",
          "Talking about relaxing hobbies like photography, gardening, PC building, or music",
          "Noticing how 20 minutes of daily movement improves sleep quality and mood",
          "Swapping tips on choosing durable, comfortable running shoes and gear",
          "Sharing the challenge of cutting down sugary drinks and drinking more water",
          "Inviting a friend to join a weekend workout or sports session together"
        ]
      },
      {
        "nameId": "Empati Saat Teman Curhat & Memberi Dukungan Moral",
        "nameEn": "Empathy When Friends Vent & Offering Moral Support",
        "topicsId": [
          "Mendengarkan teman yang sedang lelah menghadapi target kerja tinggi tanpa langsung memotong dengan nasihat",
          "Menggunakan teknik Reflective Response ('Pasti rasanya menguras energi banget ya...') untuk memvalidasi perasaan teman",
          "Memberikan dukungan semangat kepada sahabat yang sedang menunggu pengumuman hasil wawancara kerja",
          "Menanyakan kabar rekan yang anggota keluarganya sedang dirawat di rumah sakit dan menawarkan bantuan nyata",
          "Menemani teman yang baru mengalami kegagalan ujian sertifikasi agar ia kembali percaya diri",
          "Menanyakan 'Apakah kamu ingin didengarkan dulu atau ingin kita cari solusinya bareng?' saat teman curhat",
          "Menghibur teman yang rencananya batal karena cuaca buruk atau kendala mendadak",
          "Berbagi pengalaman saat kamu dulu juga pernah mengalami kesulitan serupa agar teman tidak merasa sendirian",
          "Memberikan ruang tenang bagi rekan yang sedang butuh waktu sendiri sambil tetap menunjukkan kepedulian",
          "Merayakan keberhasilan kecil teman dengan tulus sebagai bentuk dukungan persahabatan"
        ],
        "topicsEn": [
          "Listening fully when a friend vents about work stress without rushing to lecture them",
          "Using Reflective Responses ('That sounds exhausting...') to validate a friend’s feelings",
          "Encouraging a friend who is anxiously waiting for job interview results",
          "Checking in warmly on a colleague whose family member is unwell and offering practical help",
          "Supporting a friend who fell short on a certification exam so they bounce back stronger",
          "Asking 'Do you want to vent first, or brainstorm solutions together?' when a friend is upset",
          "Cheering up a friend whose weekend plans got rained out or canceled",
          "Sharing a time you faced a similar struggle so your friend feels understood",
          "Respecting a colleague’s need for quiet space while letting them know you have their back",
          "Celebrating a friend’s small milestone with genuine enthusiasm"
        ]
      },
      {
        "nameId": "Humor Ringan, Mencairkan Suasana Kaku & Ice Breaking",
        "nameEn": "Light Humor, Breaking Awkward Silence & Icebreakers",
        "topicsId": [
          "Mencairkan suasana hening di meja makan dengan melempar pertanyaan ringan yang seru dijawab bersama",
          "Menertawakan kekonyolan kecil diri sendiri (Self-Deprecating Humor) saat salah ucap agar suasana rileks",
          "Menggunakan pengamatan unik di sekitar ruangan sebagai bahan pembuka obrolan yang segar",
          "Menghidupkan kembali percakapan yang terhenti dengan mengaitkan kembali topik menarik yang sempat disebut tadi",
          "Membuat suasana rapat pagi yang tegang menjadi lebih hangat dengan sapaan dan apresiasi ringan",
          "Menanggapi jawaban singkat lawan bicara dengan senyum dan pertanyaan terbuka yang mengundang cerita",
          "Bercanda secara sehat dan positif di tongkrongan tanpa menyinggung fisik, SARA, atau masalah pribadi",
          "Mengatasi momen canggung saat lupa nama kenalan lama dengan jujur dan ramah",
          "Membawa energi antusias dan ramah yang menular ke lawan bicara sejak menit pertama bertemu",
          "Mengubah keluhan cuaca panas atau antrean panjang menjadi bahan obrolan ringan yang menghibur"
        ],
        "topicsEn": [
          "Breaking table silence with a fun, low-pressure question everyone can answer",
          "Using light self-deprecating humor when you slip up on a word to put everyone at ease",
          "Turning an interesting detail in the room into a fresh conversation starter",
          "Reviving a stalled chat by circling back to an intriguing detail mentioned earlier",
          "Warming up a stiff morning meeting with a genuine greeting and light icebreaker",
          "Responding to one-word replies with warmth and an open-ended story prompt",
          "Keeping group banter upbeat and inclusive without crossing personal boundaries",
          "Handling the awkward moment of forgetting an acquaintance’s name with honesty and grace",
          "Bringing warm, curious energy that makes the other person feel valued immediately",
          "Turning a long queue or warm weather into a shared lighthearted moment"
        ]
      },
      {
        "nameId": "Silaturahmi Teman Lama, Keluarga, Tetangga & Komunitas",
        "nameEn": "Reconnecting with Old Friends, Family & Community",
        "topicsId": [
          "Menghubungi kembali sahabat sekolah/kuliah yang sudah setahun tidak bertemu untuk menanyakan kabar",
          "Ngobrol hangat di acara kumpul keluarga besar bersama paman, bibi, atau sepupu lintas generasi",
          "Mengenang cerita lucu masa sekolah atau awal pertama kali merantau kerja bersama teman lama",
          "Berbincang santai dengan tetangga saat kegiatan kerja bakti atau pertemuan warga di lingkungan rumah",
          "Menjaga hubungan baik dengan mantan rekan kerja yang kini sudah pindah ke perusahaan lain",
          "Mengobrol dengan orang tua atau anggota keluarga di rumah tentang kegiatan sehari-hari secara penuh perhatian",
          "Menyambut anggota baru di grup komunitas hobi/belajar agar langsung merasa diterima",
          "Merencanakan acara buka puasa bersama, reuni kecil, atau makan malam akhir tahun bersama sahabat",
          "Menanyakan perkembangan anak, keluarga, atau proyek pribadi teman lama dengan tulus",
          "Menjaga kehangatan persahabatan meski masing-masing sudah sibuk dengan pekerjaan dan keluarga"
        ],
        "topicsEn": [
          "Reaching out to an old school or university friend after a year to catch up warmly",
          "Connecting across generations with aunts, uncles, and cousins at a family gathering",
          "Reminiscing about funny school memories or first-job stories with old friends",
          "Chatting with neighbors during a community cleanup or neighborhood gathering",
          "Staying in touch with former coworkers who moved on to different companies",
          "Having present, phone-free daily conversations with parents or family at home",
          "Welcoming newcomers into a hobby or study group so they feel right at home",
          "Organizing a casual reunion dinner or year-end catch-up with old friends",
          "Asking thoughtfully about an old friend’s family, kids, or personal projects",
          "Keeping friendships strong despite busy work schedules and distance"
        ]
      },
      {
        "nameId": "Menutup Obrolan dengan Hangat & Menjaga Kesan Baik",
        "nameEn": "Closing Conversations Warmly & Leaving Great Impressions",
        "topicsId": [
          "Cara berpamitan dengan sopan saat sedang mengobrol seru karena jam rapat sudah akan dimulai",
          "Menyimpulkan inti obrolan singkat dan menyebutkan kembali nama lawan bicara sebelum berpisah",
          "Mengucapkan apresiasi ('Senang banget bisa ngobrol sama kamu hari ini') yang terdengar tulus dan tidak kaku",
          "Menawarkan tindak lanjut konkret ('Nanti link bukunya gue kirim lewat WhatsApp ya!') di akhir obrolan",
          "Berpamitan lebih dulu dari acara tongkrongan malam karena besok pagi harus bertugas shift pagi",
          "Mengakhiri panggilan telepon kerja atau sosial dengan ringkas dan hangat tanpa menggantung",
          "Mengirimkan pesan singkat keesokan harinya kepada kenalan baru dari acara workshop kemarin",
          "Memberikan salam perpisahan yang berkesan kepada rekan kerja yang akan pindah tugas ke cabang lain",
          "Mengucapkan terima kasih kepada tuan rumah atau teman yang sudah mentraktir makan siang",
          "Menutup diskusi panjang dengan ajakan melanjutkan obrolan sambil ngopi di lain waktu"
        ],
        "topicsEn": [
          "Excusing yourself politely from a great chat when your next meeting is about to start",
          "Recapping a highlight of the conversation and using the person’s name as you part ways",
          "Expressing genuine appreciation ('Really enjoyed chatting with you today') naturally",
          "Offering a concrete follow-up ('I’ll WhatsApp you that book link tonight!') before leaving",
          "Leaving an evening hangout early with warmth because you have an early morning shift",
          "Wrapping up a work or social phone call smoothly without awkward trailing off",
          "Sending a short, friendly follow-up message the day after meeting someone at a workshop",
          "Giving a heartfelt farewell to a teammate transferring to another branch",
          "Thanking a host or friend sincerely after a shared meal or coffee",
          "Closing a great chat with an open invitation to catch up over coffee again soon"
        ]
      },
      {
        "nameId": "Komunikasi Asertif, Batasan Sehat & Etika Sosial",
        "nameEn": "Assertive Communication, Healthy Boundaries & Etiquette",
        "topicsId": [
          "Menolak ajakan nongkrong atau lembur non-wajib dengan sopan ketika tubuh sedang sangat butuh istirahat",
          "Menyampaikan secara baik-baik kepada teman ketika ada candaan yang mulai terasa melewati batas",
          "Meminta teman atau rekan mengembalikan barang atau buku yang dipinjam sejak bulan lalu tanpa merusak hubungan",
          "Menjawab pertanyaan pribadi yang terlalu sensitif (seperti gaji atau urusan rumah tangga) dengan santai namun tegas",
          "Mengingatkan orang yang menyerobot antrean di tempat umum dengan nada bicara tenang dan sopan",
          "Meminta maaf secara tulus dan bertanggung jawab ketika kita datang terlambat ke janji temu",
          "Menyampaikan preferensi makanan atau pantangan kesehatan saat dijamu makan tanpa menyinggung tuan rumah",
          "Menolak tawaran pinjaman uang di luar kemampuan finansial kita dengan alasan yang jujur dan tegas",
          "Menjaga etika tidak sibuk menatap layar HP sendiri saat sedang berbicara empat mata dengan teman",
          "Berbicara dengan nada suara yang tenang dan jelas saat menyampaikan keluhan layanan di toko/restoran"
        ],
        "topicsEn": [
          "Politely declining a late hangout when your body genuinely needs rest",
          "Letting a friend know calmly when a joke crosses a personal boundary",
          "Kindly reminding a friend to return a borrowed book or tool without awkwardness",
          "Deflecting overly intrusive personal questions with light humor and firm grace",
          "Addressing someone who cut in line in public using a calm, composed tone",
          "Apologizing sincerely and taking ownership when running late for a meetup",
          "Communicating dietary restrictions graciously when hosted for a meal",
          "Declining a personal loan request beyond your budget honestly and firmly",
          "Practicing phone-down presence when having a one-on-one chat with a friend",
          "Speaking calmly and constructively when resolving a service issue at a restaurant"
        ]
      }
    ]
  },
  {
    "id": "tech-ai",
    "icon": "💻",
    "labelId": "Pemrograman Python, AI & Rekayasa Sistem Digital",
    "labelEn": "Python Programming, AI & Digital Systems Engineering",
    "descId": "11 Subkategori (110 Topik) seputar Python, Data Science, LLM/AI, Prompting, Web/Mobile, Debugging & Cybersecurity",
    "descEn": "11 Subcategories (110 Topics) covering Python, Data Science, LLMs, Prompting, Web/Mobile, Debugging & Cybersecurity",
    "subcategories": [
      {
        "nameId": "Dasar Logika Python, Struktur Data & Algoritma",
        "nameEn": "Python Logic, Data Structures & Algorithms",
        "topicsId": [
          "Mengapa Python menjadi bahasa pemrograman paling populer untuk automasi kerja, Data Science & AI",
          "Perbedaan penggunaan List, Tuple, Set, dan Dictionary di Python beserta kasus pemakaian nyatanya",
          "Bagaimana perulangan (For/While Loop) dan List Comprehension mempercepat pengolahan ribuan baris data",
          "Memahami konsep Fungsi (def), Parameter, dan Return Value agar kode tidak ditulis berulang-ulang (DRY)",
          "Perbedaan antara menghafal sintaks koding vs melatih logika pemecahan masalah langkah demi langkah",
          "Cara kerja kompleksitas algoritma Big-O: mengapa pencarian di Set/Dictionary (O(1)) jauh lebih cepat dari List (O(n))",
          "Penanganan error dengan blok Try–Except–Finally agar program Python tidak langsung crash saat input salah",
          "Membaca dan menulis file JSON, CSV, dan teks menggunakan Context Manager (with open) di Python",
          "Konsep Object-Oriented Programming (Class & Object) dijelaskan dengan analogi cetak biru mesin pabrik",
          "Penggunaan Virtual Environment (venv / uv) agar pustaka antar proyek Python tidak saling bentrok"
        ],
        "topicsEn": [
          "Why Python is the top language for workflow automation, Data Science & AI",
          "Choosing between Lists, Tuples, Sets, and Dictionaries in real Python tasks",
          "Using For/While loops and List Comprehensions to process thousands of data rows cleanly",
          "Writing reusable Functions (def, parameters, return values) following the DRY principle",
          "Mastering algorithmic problem-solving logic vs merely memorizing code syntax",
          "Big-O intuition: why Set/Dict lookups O(1) beat scanning Lists O(n)",
          "Handling runtime errors gracefully with Try–Except–Finally blocks in Python",
          "Reading and writing JSON, CSV, and text files safely with Python Context Managers",
          "Object-Oriented Programming (Classes & Objects) explained via a factory blueprint analogy",
          "Isolating project dependencies with Python Virtual Environments (venv / uv)"
        ]
      },
      {
        "nameId": "Automasi Script Kerja, Excel, PDF & File Batch",
        "nameEn": "Workflow Automation, Excel, PDF & Batch Scripting",
        "topicsId": [
          "Mengotomatiskan penggabungan 50 file laporan Excel cabang menjadi 1 rekap utuh dalam 3 detik dengan Python",
          "Membuat script Python + file .bat sekali klik untuk mendeteksi perangkat ADB dan meng-install APK ke HP",
          "Otomasi ekstraksi tabel dan teks dari ratusan dokumen PDF laporan inspeksi keselamatan",
          "Membuat script pembersih file duplikat dan pengelompokan folder otomatis berdasarkan tanggal/ekstensi",
          "Mengirimkan laporan harian otomatis atau notifikasi pengingat tugas menggunakan script terjadwal",
          "Mengubah data mentah hasil form survei lapangan menjadi grafik ringkasan siap presentasi secara otomatis",
          "Automasi pemeriksaan koneksi server, port aktif, dan restart layanan lokal yang macet",
          "Membuat generator dokumen kontrak atau sertifikat pelatihan otomatis dari daftar nama di CSV",
          "Menghitung berapa jam waktu kerja tahunan yang berhasil dihemat setelah mengotomatiskan tugas berulang",
          "Prinsip merancang script automasi yang aman: selalu buat cadangan (backup) dan mode simulasi (dry-run)"
        ],
        "topicsEn": [
          "Automating the merge of 50 branch Excel reports into 1 master sheet in 3 seconds with Python",
          "Building a one-click Python + .bat script to connect Wi-Fi ADB and install release APKs",
          "Extracting tables and metrics automatically from hundreds of PDF safety inspection reports",
          "Writing a file-organizer script to deduplicate and sort downloads by date and file type",
          "Scheduling automated daily summary reports and task reminders with Python",
          "Transforming raw field survey CSVs into clean visual charts automatically",
          "Scripting local port checks, health pings, and automatic service restarts",
          "Generating batch training certificates or contract drafts from a CSV roster",
          "Calculating annual hours saved by automating a 20-minute daily manual task",
          "Safe automation design: implementing automatic backups and dry-run modes first"
        ]
      },
      {
        "nameId": "Large Language Models (Gemini / ChatGPT) & Cara Kerjanya",
        "nameEn": "Large Language Models (Gemini / ChatGPT) & Architecture",
        "topicsId": [
          "Bagaimana Large Language Models mengubah kata menjadi angka (Token & Embedding) untuk memahami konteks",
          "Mekanisme Self-Attention pada arsitektur Transformer yang membuat AI mampu menangkap hubungan antar kalimat",
          "Mengapa AI bisa mengalami halusinasi (mengarang fakta dengan gaya bahasa meyakinkan) dan cara mencegahnya",
          "Perbedaan tahap Pre-Training, Fine-Tuning, dan RLHF dalam melatih asisten AI modern",
          "Apa itu Context Window (batas memori percakapan AI) dan mengapa prompt yang terlalu bertele-tele menurunkan fokus AI",
          "Bagaimana fitur pengaturan Temperature mengendalikan tingkat kreativitas vs kepastian jawaban AI",
          "Cara kerja Retrieval-Augmented Generation (RAG) agar AI menjawab berdasarkan dokumen SOP perusahaan kita",
          "Perbandingan keunggulan model AI ukuran ringan-cepat (Flash) vs model penalaran mendalam (Pro / Thinking)",
          "Bagaimana model Multimodal memproses gabungan teks, gambar screenshot, suara, dan video sekaligus",
          "Mengapa AI adalah pengganda kapasitas berpikir manusia (Cognitive Multiplier), bukan pengganti nalar kritis"
        ],
        "topicsEn": [
          "How LLMs convert words into Tokens and vector Embeddings to capture meaning",
          "The Transformer Self-Attention mechanism that links context across long paragraphs",
          "Why AI models hallucinate plausible-sounding falsehoods and how to verify outputs",
          "How Pre-Training, Fine-Tuning, and RLHF shape modern AI assistants",
          "Understanding Context Windows and why bloated prompts degrade AI precision",
          "How Temperature settings balance creative brainstorming vs deterministic accuracy",
          "How Retrieval-Augmented Generation (RAG) grounds AI answers in your company SOPs",
          "Choosing between fast lightweight models (Flash) and deep reasoning models (Pro)",
          "How Multimodal AI processes text, UI screenshots, audio, and video together",
          "Using AI as a cognitive multiplier rather than a substitute for human judgment"
        ]
      },
      {
        "nameId": "Teknik Prompt Engineering & AI Sparring Partner",
        "nameEn": "Prompt Engineering & AI Sparring Workflows",
        "topicsId": [
          "Kerangka menyusun Prompt tingkat tinggi: Role (Peran), Task (Tugas), Context (Konteks), dan Constraint (Batasan)",
          "Teknik Few-Shot Prompting: memberikan 2 contoh format input-output agar hasil AI 100% presisi",
          "Teknik Chain-of-Thought: meminta AI menguraikan langkah berpikirnya sebelum memberikan kesimpulan akhir",
          "Menggunakan AI sebagai penguji Socratic yang menantang celah argumen kita sebelum rapat penting",
          "Merancang sistem prompt permainan interaktif multi-ronde yang menunggu jawaban user di setiap langkah",
          "Meminta AI melakukan ekstraksi fakta atomic tanpa menghilangkan satu pun angka, satuan, atau syarat",
          "Menggunakan AI untuk menyimulasikan wawancara kerja bahasa Inggris lengkap dengan umpan balik koreksi",
          "Teknik meminta AI mengkritik draf tulisan/kode buatan sendiri sebelum diserahkan kepada pengguna",
          "Mengatur gaya persona Coach AI (Gen-Z Bro, Socratic, Tegas, Eksekutif) sesuai kebutuhan psikologis belajar",
          "Cara melakukan iterasi prompt ketika jawaban pertama AI masih terlalu umum atau dangkal"
        ],
        "topicsEn": [
          "Structuring high-precision prompts: Role, Task, Context, Constraints & Output Format",
          "Few-Shot Prompting: supplying 2 input-output examples to lock in exact formatting",
          "Chain-of-Thought prompting: making AI reason step-by-step before concluding",
          "Using AI as a Socratic challenger to stress-test your proposal before a big meeting",
          "Designing multi-round interactive game prompts that wait for user input each turn",
          "Prompting AI for 100% atomic fact extraction without losing numbers or conditions",
          "Simulating realistic English job interviews with turn-by-turn AI coaching feedback",
          "Having AI self-critique and refine its own draft before final delivery",
          "Tuning AI Coach personas (Casual Bro, Socratic, Direct, Executive) for optimal learning",
          "Iterating and tightening prompts when initial AI responses feel too generic"
        ]
      },
      {
        "nameId": "Data Science, Statistik Praktis & Visualisasi",
        "nameEn": "Data Science, Practical Statistics & Visualization",
        "topicsId": [
          "Langkah pembersihan data kotor (Data Cleaning): menangani nilai kosong, duplikat, dan salah ketik satuan",
          "Perbedaan rata-rata (Mean) vs nilai tengah (Median) saat menganalisis data gaji atau waktu respons",
          "Memilih jenis grafik yang tepat: garis untuk tren waktu, batang untuk perbandingan, scatter untuk korelasi",
          "Mengapa korelasi statistik antara dua angka di grafik belum tentu menunjukkan hubungan sebab-akibat",
          "Menggunakan pustaka Pandas di Python untuk mengelompokkan (GroupBy) dan meringkas data ribuan transaksi",
          "Mendeteksi data pencilan (Outliers) yang bisa mendistorsi kesimpulan laporan kinerja proyek",
          "Cara membaca distribusi normal, standar deviasi, dan persentil dalam laporan pengujian teknis",
          "Bahaya bias pemilihan sampel (Selection Bias) saat menarik kesimpulan dari survei lapangan",
          "Membangun dashboard indikator keselamatan dan produktivitas yang mudah dibaca dalam 5 detik",
          "Mengubah temuan analisis data menjadi rekomendasi tindakan nyata yang bisa langsung dieksekusi tim"
        ],
        "topicsEn": [
          "Data Cleaning essentials: handling missing values, duplicates, and unit mismatches",
          "Mean vs Median: why averages lie when analyzing skewed salary or latency data",
          "Choosing the right chart: line for time trends, bar for comparisons, scatter for correlation",
          "Why statistical correlation on a chart never automatically proves causation",
          "Using Python Pandas GroupBy and pivot tables to summarize thousands of records",
          "Spotting data outliers that distort project performance summaries",
          "Understanding normal distributions, standard deviation, and percentiles (P95/P99)",
          "Avoiding Selection Bias when collecting and interpreting field survey data",
          "Designing safety and productivity dashboards readable in under 5 seconds",
          "Translating data insights into concrete operational action items"
        ]
      },
      {
        "nameId": "Pengembangan Aplikasi Web, Frontend, API & Backend",
        "nameEn": "Web Development, Frontend UI, APIs & Backend",
        "topicsId": [
          "Bagaimana HTML (kerangka), CSS (tampilan visual), dan JavaScript (otak interaktif) bekerja sama di browser",
          "Prinsip desain Responsive Mobile-First agar tampilan tombol dan dropdown tetap rapi di layar HP",
          "Cara kerja komunikasi Client–Server melalui protokol HTTP (GET, POST, Status Code 200/404/500)",
          "Penyimpanan data lokal di browser (LocalStorage & IndexedDB) agar aplikasi tetap jalan tanpa internet",
          "Teknologi Progressive Web App (PWA) dan Service Worker untuk caching aset secara offline-first",
          "Pemanfaatan Web Speech API (SpeechSynthesis TTS & SpeechRecognition STT) untuk latihan suara interaktif",
          "Membangun server lokal ringan dengan Python (`http.server` / FastAPI / Flask) untuk jembatan automasi",
          "Mengamankan input pengguna dari celah XSS (Cross-Site Scripting) dengan fungsi `escapeHtml`",
          "Optimasi kecepatan muat halaman web dengan meminimalkan ukuran aset dan menunda script berat",
          "Menghubungkan aplikasi web dengan ekstensi Chrome atau jembatan WebView Android (`JavaScriptChannel`)"
        ],
        "topicsEn": [
          "How HTML structure, CSS styling, and JavaScript logic power modern web apps",
          "Mobile-First responsive CSS design so dropdowns and cards look sharp on phones",
          "Client–Server HTTP communication: GET/POST requests, JSON payloads & status codes",
          "Persisting user state offline in the browser with LocalStorage and IndexedDB",
          "Progressive Web Apps (PWA) and Service Workers for instant offline loading",
          "Using browser Web Speech APIs (TTS & Mic STT) for interactive voice training",
          "Building lightweight Python local servers for desktop automation bridges",
          "Preventing Cross-Site Scripting (XSS) vulnerabilities by escaping dynamic HTML",
          "Optimizing web performance by keeping bundles lean and rendering fast",
          "Bridging web apps with Chrome extensions and Android WebView JavaScript channels"
        ]
      },
      {
        "nameId": "Aplikasi Mobile Flutter, Android APK & Integrasi HP",
        "nameEn": "Flutter Mobile Apps, Android APKs & Device Integration",
        "topicsId": [
          "Arsitektur aplikasi hybrid: membungkus bundle HTML mandiri di dalam Flutter WebView untuk performa instan",
          "Cara kerja Android Debug Bridge (ADB) melalui kabel USB dan jaringan Wi-Fi lokal (port 5555)",
          "Perbedaan build mode Debug, Profile, dan Release (`flutter build apk --release`) pada ukuran dan kecepatan aplikasi",
          "Pengaturan izin mikrofon, internet, dan audio (`AndroidManifest.xml` & `onPermissionRequest`) di Android",
          "Cara mempertahankan data lokal pengguna saat memperbarui aplikasi menggunakan perintah `adb install -r`",
          "Komunikasi dua arah antara JavaScript di WebView dan kode Dart di Flutter (`JavaScriptChannel`)",
          "Menangani tombol kembali (Back Button / PopScope) di Android agar pengguna tidak keluar aplikasi tanpa sengaja",
          "Mengoptimalkan ukuran file APK dengan fitur Tree-Shaking ikon dan kompresi aset",
          "Membuka aplikasi eksternal (seperti aplikasi Gemini atau browser) dari dalam WebView menggunakan `url_launcher`",
          "Strategi pengujian tampilan langsung di layar HP fisik vs emulator Android"
        ],
        "topicsEn": [
          "Hybrid mobile architecture: bundling standalone HTML inside a native Flutter WebView",
          "How Android Debug Bridge (ADB) works over USB cables and wireless TCP/IP port 5555",
          "Differences between Flutter Debug, Profile, and Release APK builds",
          "Configuring microphone and audio permissions in AndroidManifest and WebViewController",
          "Preserving local user data during app updates using `adb install -r`",
          "Two-way messaging between WebView JavaScript and Flutter Dart via JavaScriptChannel",
          "Handling Android system back navigation smoothly without losing user state",
          "Shrinking release APK size with icon tree-shaking and asset bundling",
          "Launching external apps and deep links from Flutter using url_launcher",
          "Testing real touch ergonomics and audio on physical phones vs emulators"
        ]
      },
      {
        "nameId": "Debugging, Pengujian Kode (Testing) & Git Version Control",
        "nameEn": "Debugging, Software Testing & Git Version Control",
        "topicsId": [
          "Metodologi ilmiah saat Debugging: reproduksi bug → isolasi penyebab → uji hipotesis → verifikasi perbaikan",
          "Cara membaca pesan error di Console Browser (DevTools) dan terminal tanpa menebak-nebak secara buta",
          "Mengapa urutan deklarasi CSS (Cascade & Specificity) bisa membuat aturan `@media` mobile tertimpa aturan desktop",
          "Pentingnya memvalidasi sintaks JavaScript (`node --check`) dan Python sebelum mem-build aplikasi",
          "Prinsip dasar Git: bagaimana Commit, Branch, dan Diff melindungi riwayat kode proyek",
          "Aturan keselamatan kerja kode: mengapa perintah destruktif (`git reset --hard` / `git checkout`) berbahaya bagi perubahan lokal",
          "Pengujian batas ekstrem (Edge Cases): apa yang terjadi jika input kosong, teks sangat panjang, atau koneksi putus?",
          "Refactoring kode: merapikan struktur fungsi yang berduplikasi tanpa mengubah perilaku fitur yang sudah jalan",
          "Mencegah bug klik ganda (Anti-Spam Debounce / Cooldown) pada tombol klaim XP dan pengiriman form",
          "Menggunakan Knowledge Graph (seperti Graphify) untuk memetakan hubungan antar file sebelum mengedit arsitektur"
        ],
        "topicsEn": [
          "Scientific debugging: reproduce the bug → isolate the cause → fix → verify",
          "Reading browser DevTools console logs and stack traces systematically",
          "How CSS Cascade order and specificity can accidentally override mobile `@media` rules",
          "Validating JS (`node --check`) and Python syntax before running a release build",
          "Git fundamentals: how commits, branches, and diffs protect project history",
          "Safe Git rules: why destructive commands (`git reset --hard`) risk losing uncommitted work",
          "Testing edge cases: empty inputs, massive text pastes, and offline network drops",
          "Refactoring duplicate logic cleanly without breaking existing working features",
          "Preventing double-click exploits with cooldown checks on XP and submit buttons",
          "Mapping file dependencies with a knowledge graph before making architectural edits"
        ]
      },
      {
        "nameId": "Keamanan Siber, Enkripsi & Perlindungan Privasi Digital",
        "nameEn": "Cybersecurity, Encryption & Digital Privacy Protection",
        "topicsId": [
          "Cara kerja enkripsi End-to-End (E2EE) menggunakan kunci publik dan kunci privat pada aplikasi pesan",
          "Mengapa kata sandi yang sama di banyak akun berbahaya (Credential Stuffing) dan manfaat Password Manager",
          "Perbedaan keamanan Autentikasi Dua Faktor (2FA) berbasis aplikasi Authenticator/Hardware Key vs SMS OTP",
          "Mendeteksi ciri-ciri tautan Phishing dan rekayasa sosial yang menyamar sebagai pemberitahuan bank/kantor",
          "Risiko menggunakan jaringan Wi-Fi publik terbuka di bandara/kafe dan cara kerja terowongan enkripsi VPN",
          "Prinsip Hak Akses Minimum (Least Privilege) dalam pembagian akun sistem di perusahaan",
          "Bagaimana serangan Ransomware mengunci file komputer dan mengapa backup offline adalah penyelamat utama",
          "Menjaga keamanan API Key dan kredensial rahasia di variabel lingkungan (`.env`), bukan ditulis di dalam kode publik",
          "Pentingnya pembaruan keamanan (Security Patch) sistem operasi dan browser secara berkala",
          "Cara memeriksa izin aplikasi di HP agar aplikasi sederhana tidak mengakses mikrofon/kontak secara diam-diam"
        ],
        "topicsEn": [
          "How End-to-End Encryption (E2EE) works using public and private cryptographic keys",
          "Why password reuse invites Credential Stuffing and how Password Managers stop it",
          "Comparing Authenticator app / Hardware Key 2FA vs vulnerable SMS OTP codes",
          "Spotting spear-phishing links and social engineering pretexts in emails and chats",
          "Risks of open public Wi-Fi networks and how encrypted VPN tunnels protect traffic",
          "Applying the Principle of Least Privilege to company system accounts",
          "How Ransomware encrypts drives and why air-gapped 3-2-1 backups save the day",
          "Keeping API keys and secrets in `.env` variables rather than hardcoded in source files",
          "Why timely OS and browser security patching blocks known zero-day exploits",
          "Auditing mobile app permissions so utilities cannot silently access mic or contacts"
        ]
      },
      {
        "nameId": "Cloud Computing, Arsitektur Sistem & Keandalan Layanan",
        "nameEn": "Cloud Computing, System Architecture & Reliability",
        "topicsId": [
          "Perbedaan layanan Cloud IaaS, PaaS, dan SaaS dijelaskan dengan analogi menyewa kendaraan",
          "Bagaimana Load Balancer membagi ribuan trafik pengguna ke beberapa server agar situs tidak tumbang",
          "Konsep Caching (penyimpanan sementara di memori cepat) untuk memangkas waktu tunggu database",
          "Mengapa arsitektur Offline-First sangat penting untuk aplikasi yang dipakai pekerja di area sinyal lemah",
          "Apa itu kontainerisasi (Docker) dan mengapa ia menyelesaikan masalah 'di laptop saya jalan, di server error'",
          "Memahami metrik keandalan sistem: Uptime 99,9%, Latency (waktu respons), dan Throughput",
          "Strategi Graceful Degradation: memastikan fitur inti aplikasi tetap berfungsi meski layanan tambahan sedang gangguan",
          "Bagaimana Content Delivery Network (CDN) menyajikan file gambar dan halaman web dari server terdekat",
          "Perbedaan database relasional (SQL / Tabel) vs database dokumen (NoSQL / JSON) untuk kebutuhan aplikasi",
          "Melakukan Post-Mortem tanpa saling menyalahkan (Blameless Post-Mortem) setelah terjadi gangguan sistem"
        ],
        "topicsEn": [
          "Cloud service models (IaaS, PaaS, SaaS) explained through a transportation analogy",
          "How Load Balancers distribute traffic spikes across server instances seamlessly",
          "Using in-memory Caching to slash database query latency",
          "Why Offline-First architecture is essential for field workers in low-signal zones",
          "How Docker containers solve the 'it works on my machine' deployment problem",
          "Key reliability metrics: 99.9% Uptime SLAs, tail latency, and throughput",
          "Graceful Degradation: keeping core app features alive when secondary services fail",
          "How Content Delivery Networks (CDNs) serve static assets from edge locations",
          "Choosing between Relational SQL tables and document-based NoSQL stores",
          "Running a Blameless Post-Mortem after an outage to harden system resilience"
        ]
      },
      {
        "nameId": "Masa Depan Teknologi, Robotika, IoT & Transformasi Kerja",
        "nameEn": "Future Tech, Robotics, IoT & Workforce Transformation",
        "topicsId": [
          "Pemanfaatan sensor IoT industri untuk memprediksi kerusakan mesin sebelum mesin benar-benar macet (Predictive Maintenance)",
          "Penggunaan Drone inspeksi untuk memeriksa struktur atap tinggi, cerobong pabrik, dan jalur pipa berbahaya",
          "Bagaimana teknologi Digital Twin membuat simulasi virtual 3D dari pabrik fisik secara real-time",
          "Peran kamera Computer Vision dalam mendeteksi otomatis pekerja yang masuk ke zona merah alat berat",
          "Transformasi pekerjaan di era AI: bergeser dari operator pengetik manual menjadi arsitek pengarah sistem",
          "Keterampilan hibrida (Domain Lapangan + Koding/AI + Komunikasi) sebagai kombinasi karier paling langka",
          "Tantangan ketergantungan berlebih pada teknologi (Automation Complacency) dan pentingnya kepekaan manual",
          "Bagaimana teknologi penerjemah dan transkripsi real-time membuka peluang kolaborasi global tanpa batas",
          "Pentingnya literasi algoritma agar kita yang mengendalikan teknologi, bukan dikendalikan oleh layar",
          "Merancang sistem teknologi yang berpusat pada manusia (Human-Centered Design) agar mudah dipakai semua usia"
        ],
        "topicsEn": [
          "Industrial IoT sensors for Predictive Maintenance before equipment breaks down",
          "Using inspection drones to survey high roofs, flares, and hazardous pipelines safely",
          "How Digital Twins create real-time 3D virtual simulations of physical plants",
          "Computer Vision cameras detecting workers entering heavy-machinery red zones",
          "Workforce shift in the AI era: moving from manual typing to system orchestration",
          "Why hybrid talent (Field Domain + Python/AI + Communication) is the rarest asset",
          "Guarding against Automation Complacency by keeping manual situational awareness sharp",
          "How real-time speech translation and transcription unlock global collaboration",
          "Building algorithmic literacy so we control our tools rather than being controlled by feeds",
          "Human-Centered Design principles for building intuitive software for all ages"
        ]
      }
    ]
  },
  {
    "id": "brain-science",
    "icon": "🧠",
    "labelId": "Sains Otak, Memori, Fokus & Psikologi Kognitif",
    "labelEn": "Brain Science, Memory, Focus & Cognitive Psychology",
    "descId": "11 Subkategori (110 Topik) seputar Working Memory, Active Recall, Neuroplastisitas, Deep Work, Kebiasaan & Mental Tangguh",
    "descEn": "11 Subcategories (110 Topics) covering Working Memory, Active Recall, Neuroplasticity, Deep Work, Habits & Resilience",
    "subcategories": [
      {
        "nameId": "Working Memory, Chunking & Kapasitas Fokus",
        "nameEn": "Working Memory, Chunking & Attention Capacity",
        "topicsId": [
          "Batas kapasitas Working Memory manusia (4±1 keping informasi menurut Cowan) dan mengapa kita mudah lupa",
          "Teknik Chunking: bagaimana mengelompokkan 12 digit angka acak menjadi 3 blok bermakna agar langsung hafal",
          "Peran Prefrontal Cortex dalam menahan informasi sementara sambil melakukan penalaran logis",
          "Mengapa gangguan notifikasi 3 detik saja bisa membubarkan isi Working Memory yang sedang disusun",
          "Perbedaan antara Phonological Loop (memori suara/kata) dan Visuospatial Sketchpad (memori ruang/visual)",
          "Teknik Jembatan Keledai (Acronym / Mnemonic) untuk mengunci urutan prosedur keselamatan yang panjang",
          "Metode Loci (Memory Palace): menempatkan poin-poin pidato di sudut ruangan rumah yang sudah kita kenal",
          "Mengapa menulis poin kerangka di kertas mengurangi beban kognitif (Cognitive Load) saat berpikir",
          "Latihan Dual N-Back dan Memory Span mundur untuk memperkuat daya tahan memori kerja harian",
          "Bagaimana stres akut dan kurang tidur menyempitkan kapasitas Working Memory hingga 40%"
        ],
        "topicsEn": [
          "Cowan’s 4±1 chunk Working Memory limit and why information slips away fast",
          "Chunking techniques: grouping 12 random digits into 3 meaningful blocks",
          "How the Prefrontal Cortex holds temporary data while executing logical rules",
          "Why even a 3-second notification interruption wipes out active Working Memory",
          "The Phonological Loop (verbal rehearsal) vs the Visuospatial Sketchpad",
          "Building acronyms and mnemonics to lock in multi-step safety checklists",
          "The Method of Loci (Memory Palace) for memorizing speech points effortlessly",
          "Externalizing thoughts on paper to free up Cognitive Load during complex tasks",
          "How reverse-sequence recall drills strengthen working memory stamina",
          "Why acute stress and sleep debt shrink Working Memory capacity by up to 40%"
        ]
      },
      {
        "nameId": "Active Recall, Testing Effect & Spaced Repetition",
        "nameEn": "Active Recall, Testing Effect & Spaced Repetition",
        "topicsId": [
          "Ilusi Kompetensi: mengapa membaca ulang catatan berkali-kali membuat kita merasa hafal padahal cepat lupa",
          "Mekanisme Testing Effect: mengapa memaksa otak menarik informasi dari nol memperkuat sinapsis 2x lipat",
          "Kurva Lupa Ebbinghaus: bagaimana kita kehilangan 70% informasi baru dalam 24 jam jika tidak diuji ulang",
          "Cara kerja Spaced Repetition (pengulangan berjarak: Hari 1, 3, 7, 14, 30) untuk meratakan kurva lupa",
          "Metode tutup-buku (Close-Book Recall): langsung menuliskan inti paragraf yang baru saja selesai dibaca",
          "Teknik Cornell Notes & Flashcard pertanyaan aktif pengganti stabilo warna-warni yang pasif",
          "Efek Generation: mengapa mencoba menjawab soal sebelum melihat kunci jawaban membuat otak lebih siap menyerap",
          "Teknik Interleaving: mencampur latihan beberapa jenis soal berbeda agar otak terlatih memilih strategi",
          "Mengapa kesulitan yang terukur (Desirable Difficulty) justru tanda bahwa jaringan saraf sedang bertumbuh",
          "Menggabungkan Active Recall dengan penjelasan suara keras untuk mengunci memori deklaratif sekaligus prosedural"
        ],
        "topicsEn": [
          "The Illusion of Competence: why passive re-reading tricks you into feeling prepared",
          "The Testing Effect: why retrieving facts from scratch strengthens synapses 2x faster",
          "Ebbinghaus’s Forgetting Curve: losing 70% of new material within 24 hours without review",
          "Spaced Repetition intervals (Day 1, 3, 7, 14, 30) for permanent long-term retention",
          "Closed-book recall: summarizing a passage from memory right after reading it",
          "Active question flashcards and Cornell Notes vs passive highlighting",
          "The Generation Effect: why attempting a problem before seeing the solution primes the brain",
          "Interleaving practice across varied problem types to sharpen pattern recognition",
          "Desirable Difficulty: why mental effort during recall signals real neural growth",
          "Combining Active Recall with spoken explanation to lock in deep comprehension"
        ]
      },
      {
        "nameId": "Neuroplastisitas, Mielinisasi Saraf & Deliberate Practice",
        "nameEn": "Neuroplasticity, Neural Myelination & Deliberate Practice",
        "topicsId": [
          "Hukum Hebb ('Neurons that fire together, wire together') dalam pembentukan jalur sirkuit keahlian baru",
          "Peran sel glia Oligodendrosit yang membungkus akson saraf dengan lapisan Mielin saat kita berlatih",
          "Mengapa lapisan Mielin membuat sinyal saraf melaju hingga 100 kali lebih cepat dan gerakan menjadi otomatis",
          "Perbedaan antara latihan sekadar mengulang secara autopilot vs Deliberate Practice (latihan terfokus di batas kemampuan)",
          "4 Tahap penguasaan keterampilan: Unconscious Incompetence → Conscious Incompetence → Conscious Competence → Mastery",
          "Mengapa umpan balik instan (Immediate Feedback) sangat penting agar kita tidak membungkus mielin pada kebiasaan salah",
          "Peran kimia otak Asetilkolin (fokus tajam) dan Norepinefrin (urgensi) dalam membuka gerbang neuroplastisitas dewasa",
          "Mengapa istirahat mikro 10 detik di sela latihan memungkinkan otak memutar ulang pola saraf 20x lebih cepat",
          "Bagaimana belajar bahasa baru dan berbicara terstruktur merombak kepadatan materi abu-abu otak",
          "Bukti ilmiah bahwa otak orang dewasa tetap plastis dan bisa menguasai keahlian baru di usia berapa pun"
        ],
        "topicsEn": [
          "Hebb’s Law ('Neurons that fire together, wire together') in skill circuit building",
          "How Oligodendrocytes wrap neural axons in Myelin insulation during focused practice",
          "Why myelination boosts neural signal speed up to 100x for effortless fluency",
          "Mindless repetition vs Deliberate Practice at the edge of your current ability",
          "The 4 Stages of Competence from conscious struggle to automatic mastery",
          "Why immediate corrective feedback prevents myelinating bad habits",
          "How Acetylcholine (focus) and Norepinephrine (alertness) unlock adult neuroplasticity",
          "Why 10-second micro-rests during practice let the brain replay neural patterns at 20x speed",
          "How learning languages and structured speaking increases gray-matter density",
          "Why adult brains remain plastic and capable of mastering new skills at any age"
        ]
      },
      {
        "nameId": "Tidur Dalam (Deep Sleep), Hippocampus & Pemulihan Otak",
        "nameEn": "Deep Sleep, Hippocampus & Brain Restoration",
        "topicsId": [
          "Analogi Hippocampus sebagai flashdisk sementara dan Neokorteks sebagai harddisk permanen otak",
          "Bagaimana gelombang tidur dalam (Slow-Wave Deep Sleep) memindahkan memori harian ke penyimpanan jangka panjang",
          "Peran tidur fase REM dalam menghubungkan ide-ide kreatif dan meredakan muatan emosi kenangan buruk",
          "Cara kerja Sistem Glimfatik yang menyapu bersih plak protein beta-amiloid (racun sisa metabolisme otak) saat tidur",
          "Mengapa begadang semalaman menurunkan kemampuan menyerap informasi baru esok harinya hingga 40%",
          "Waktu paruh Kafein (5–7 jam): mengapa minum kopi sore hari bisa mengurangi kedalaman tidur malam tanpa disadari",
          "Dampak penurunan suhu inti tubuh sebesar 1 derajat Celcius untuk memicu rasa kantuk yang dalam",
          "Manfaat Power Nap 15–20 menit di siang hari untuk menyegarkan fokus tanpa memicu pusing (Sleep Inertia)",
          "Mengapa keteraturan jam tidur dan bangun (bahkan di akhir pekan) menjaga kestabilan energi harian",
          "Hubungan langsung antara kurang tidur pada pekerja lapangan dengan lonjakan risiko kecelakaan kerja"
        ],
        "topicsEn": [
          "The Hippocampus as a temporary USB drive and the Neocortex as permanent storage",
          "How Slow-Wave Deep Sleep transfers daily learning into long-term cortex memory",
          "REM sleep’s role in creative problem-solving and emotional memory processing",
          "How the Glymphatic System flushes metabolic waste from the brain during deep sleep",
          "Why pulling an all-nighter slashes next-day memory encoding capacity by 40%",
          "Caffeine’s 6-hour half-life and how late-afternoon coffee quietly erodes deep sleep",
          "Lowering core body temperature by 1°C to trigger faster, deeper sleep onset",
          "How a 20-minute afternoon Power Nap restores alertness without sleep inertia",
          "Keeping consistent wake and sleep times to anchor circadian energy rhythms",
          "The direct link between sleep debt in field workers and workplace accident rates"
        ]
      },
      {
        "nameId": "Dopamin, Motivasi, Kecanduan Layar & Detoks Digital",
        "nameEn": "Dopamine, Motivation, Screen Loops & Digital Detox",
        "topicsId": [
          "Meluruskan mitos Dopamin: molekul pengejaran dan antisipasi (Craving & Drive), bukan sekadar rasa puas",
          "Bagaimana lonjakan dopamin murah dari guliran video pendek (Short-Form Video) menguras cadangan motivasi kerja",
          "Mekanisme Variable Reward (hadiah acak seperti mesin slot) yang membuat kita terus mengecek notifikasi HP",
          "Mengapa 60 menit pertama setelah bangun tidur tanpa menyentuh media sosial menjaga kejernihan fokus seharian",
          "Cara melatih otak menikmati proses usaha (Growth Mindset Dopamine) alih-alih hanya mengejar hasil instan",
          "Efek Attention Residue (sisa perhatian yang tertinggal) saat kita mengintip grup chat di tengah jam kerja fokus",
          "Strategi meletakkan HP di ruangan berbeda atau mengaktifkan mode hitam-putih saat sedang belajar mendalam",
          "Mengapa kebosanan sesaat (tanpa langsung membuka HP) justru memicu mode kreatif jaringan Default Mode Network otak",
          "Memulihkan sensitivitas dopamin alami melalui olahraga fisik, paparan cahaya pagi, dan penyelesaian tugas nyata",
          "Menetapkan jam malam digital (Digital Sunset) 1 jam sebelum tidur untuk menenangkan sistem saraf"
        ],
        "topicsEn": [
          "Understanding Dopamine as the molecule of pursuit and drive rather than passive pleasure",
          "How cheap dopamine spikes from short-form video feeds drain motivation for hard work",
          "Variable Reward schedules that hook the brain into compulsive notification checking",
          "Why keeping the first 60 minutes of the morning screen-free protects all-day focus",
          "Training your brain to attach dopamine to the effort process itself (Growth Mindset)",
          "Attention Residue: why a quick 30-second peek at chat ruins 20 minutes of deep focus",
          "Putting your phone in another room during deep study or high-focus tasks",
          "Why embracing brief boredom activates the brain’s creative Default Mode Network",
          "Resetting baseline dopamine sensitivity through exercise, sunlight, and real task completion",
          "Implementing a Digital Sunset 1 hour before bed to calm the nervous system"
        ]
      },
      {
        "nameId": "Hukum Parkinson, Timeboxing & Anti-Prokrastinasi",
        "nameEn": "Parkinson’s Law, Timeboxing & Anti-Procrastination",
        "topicsId": [
          "Hukum Parkinson: mengapa pekerjaan selalu mengembang menghabiskan seluruh waktu longgar yang disediakan",
          "Teknik Timeboxing: menetapkan batas waktu 25–45 menit yang tegas untuk memaksa otak masuk ke mode fokus",
          "Akar psikologis Prokrastinasi: menunda tugas bukan karena malas waktu, melainkan menghindari emosi tidak nyaman/takut gagal",
          "Aturan 5 Detik & Aturan 2 Menit untuk mematahkan hambatan inersia awal saat memulai tugas berat",
          "Metode 'Eat That Frog': menyelesaikan 1 tugas paling berat dan berdampak besar di jam pertama pagi hari",
          "Efek Zeigarnik: mengapa otak terus memikirkan tugas yang sudah dimulai meski baru dikerjakan 5 menit",
          "Memecah proyek raksasa yang menakutkan menjadi potongan tugas mikro 15 menit yang langsung jelas langkah pertamanya",
          "Bahaya perencanaan berlebih (Analysis Paralysis) yang menyamar sebagai produktivitas semu",
          "Menggunakan komitmen publik atau rekan akuntabilitas untuk memastikan target latihan harian terlaksana",
          "Melakukan penutupan kerja sore (Shutdown Ritual) dengan menulis 3 prioritas utama untuk esok pagi"
        ],
        "topicsEn": [
          "Parkinson’s Law: why tasks expand to fill whatever loose time you allocate",
          "Timeboxing: setting firm 25–45 minute countdowns to force immediate focus",
          "The real root of procrastination: emotional avoidance of discomfort rather than poor time math",
          "Using the 2-Minute Rule to break initial friction on intimidating tasks",
          "Eating the Frog: tackling your single highest-leverage task first thing in the morning",
          "The Zeigarnik Effect: how simply starting a task for 5 minutes keeps your brain engaged",
          "Slicing overwhelming projects into crystal-clear 15-minute next physical actions",
          "Spotting Analysis Paralysis when endless planning disguises fear of execution",
          "Using accountability partners and streak tracking to stay consistent",
          "Running a 5-minute evening Shutdown Ritual to lock in tomorrow’s top 3 priorities"
        ]
      },
      {
        "nameId": "Deep Work, Flow State & Biaya Multitasking",
        "nameEn": "Deep Work, Flow State & The Cost of Multitasking",
        "topicsId": [
          "Perbedaan antara Deep Work (kerja fokus bernilai tinggi yang sulit ditiru) vs Shallow Work (balas pesan/administrasi dangkal)",
          "4 Syarat masuk ke kondisi Flow State: tujuan jelas, umpan balik instan, tantangan seimbang dengan skill, dan nol distraksi",
          "Mitos Multitasking: otak manusia sebenarnya tidak melakukan dua tugas kognitif sekaligus, melainkan melakukan Task Switching cepat",
          "Bagaimana berpindah-pindah fokus antara laporan dan chat menurunkan kecepatan kerja hingga 40% dan memicu kesalahan",
          "Merancang jadwal blok fokus 90 menit (Ultradian Rhythm) di pagi hari sebelum membuka kotak masuk pesan",
          "Teknik Batching: mengelompokkan pekerjaan administratif serupa (balas email/rekap data) di satu jam khusus sore hari",
          "Pengaruh lingkungan fisik yang rapi dan ritual awal (seperti segelas air & headset) sebagai pemicu fokus otomatis",
          "Mengapa kapasitas fokus mendalam seperti otot yang harus dilatih bertahap dari 15 menit, 30 menit, hingga 90 menit",
          "Cara memulihkan energi mental di sela sesi Deep Work (jalan kaki tanpa HP vs main media sosial yang justru menguras otak)",
          "Mengukur produktivitas dari kedalaman output yang tuntas, bukan dari panjangnya jam duduk di depan meja"
        ],
        "topicsEn": [
          "Deep Work (high-value cognitive craft) vs Shallow Work (logistical busywork)",
          "The 4 triggers of Flow State: clear goals, immediate feedback, matched challenge & zero distraction",
          "The Multitasking Myth: why rapid task-switching drains energy and spikes error rates by 40%",
          "Scheduling a protected 90-minute morning Deep Work block before checking messages",
          "Task Batching: grouping shallow admin emails and approvals into one afternoon window",
          "Creating environmental cues (clean desk, water, headphones) to trigger focus fast",
          "Training your focus stamina progressively like a muscle from 20 to 90 minutes",
          "True cognitive recovery breaks (walking without a screen) vs draining scroll breaks",
          "Measuring productivity by completed high-impact outputs rather than hours at a desk",
          "Protecting team focus time with agreed quiet-work blocks"
        ]
      },
      {
        "nameId": "Pembentukan Kebiasaan Mikro (Atomic Habits) & Disiplin",
        "nameEn": "Building Micro-Habits (Atomic Habits) & Self-Discipline",
        "topicsId": [
          "4 Hukum Perubahan Perilaku: Buat Terlihat (Cue), Buat Menarik (Craving), Buat Mudah (Response), Buat Memuaskan (Reward)",
          "Teknik Habit Stacking: menempelkan kebiasaan baru di atas kebiasaan lama ('Setelah menyeduh kopi pagi, saya latihan bicara 5 menit')",
          "Mengapa perubahan berbasis Identitas ('Saya adalah komunikator yang terstruktur') lebih kuat daripada sekadar target angka",
          "Aturan 'Jangan Pernah Bolos Dua Kali Berturut-turut' untuk menjaga rantai konsistensi (Streak) tetap hidup",
          "Merekayasa lingkungan sekitar: memperkecil friksi untuk kebiasaan baik dan memperbesar friksi untuk kebiasaan buruk",
          "Lembah Kekecewaan (Plateau of Latent Potential): mengapa hasil latihan baru terlihat jelas setelah melewati ambang kritis",
          "Mengapa disiplin adalah hasil dari desain sistem harian yang cerdas, bukan sekadar mengandalkan motivasi sesaat",
          "Melacak progres harian secara visual (Habit Tracker & XP) untuk memberikan umpan balik kepuasan instan",
          "Melakukan audit kebiasaan tahunan: mana kebiasaan yang memperkuat energi dan mana yang diam-diam menguras waktu",
          "Menurunkan standar minimum di hari yang sangat sibuk (cukup 3 menit latihan) agar kebiasaan tidak terputus"
        ],
        "topicsEn": [
          "The 4 Laws of Behavior Change: Make it Obvious, Attractive, Easy, and Satisfying",
          "Habit Stacking: anchoring a new 5-minute speaking drill onto your morning coffee ritual",
          "Identity-based habits: becoming a structured communicator rather than chasing a temporary goal",
          "The 'Never Miss Twice' rule for rebounding immediately after a skipped day",
          "Environment design: reducing friction for good habits and adding friction to bad ones",
          "The Plateau of Latent Potential: why daily practice compounds invisibly before breaking through",
          "Why reliable systems beat fluctuating willpower and motivation every time",
          "Visual habit tracking and XP streaks to provide immediate micro-rewards",
          "Auditing daily routines to eliminate energy leaks and time sinks",
          "Scaling habits down to a 3-minute minimum on crazy-busy days to keep the chain alive"
        ]
      },
      {
        "nameId": "Regulasi Emosi, Amigdala & Mengatasi Gugup / Blank Saat Bicara",
        "nameEn": "Emotional Regulation, Amygdala & Overcoming Speaking Freeze",
        "topicsId": [
          "Mekanisme Amygdala Hijack: mengapa saat merasa terancam/grogi, otak emosional mematikan pusat bahasa di Prefrontal Cortex",
          "Teknik Pernapasan Physiological Sigh (2 tarik napas pendek lewat hidung + 1 hembusan panjang lewat mulut) untuk menurunkan detak jantung instan",
          "Mengapa pikiran berjalan 3x lebih cepat daripada mulut saat gugup sehingga kalimat melompat-lompat lalu blank",
          "Teknik melambatkan tempo bicara 20% dan mengambil jeda napas di setiap titik kalimat agar pikiran tetap runtut",
          "Membongkar Spotlight Effect: menyadari bahwa orang lain tidak mengamati kesalahan kecil kita sedetail yang kita takutkan",
          "Cognitive Reframing: mengubah kalimat batin 'Saya gugup dan takut salah' menjadi 'Tubuh saya sedang bersiap memberikan performa terbaik'",
          "Mengapa fokus pada pesan manfaat yang ingin disampaikan kepada pendengar mengalahkan rasa cemas terhadap penilaian diri",
          "Teknik Grounding 3-2-1 dan merilekskan bahu serta rahang sebelum mulai berbicara di rapat atau panggung",
          "Cara pulih dengan elegan ketika tiba-tiba lupa kata di tengah kalimat (mengulang poin terakhir atau menggunakan kerangka P-A-C)",
          "Desensitisasi bertahap: melatih otot berani bicara mulai dari Web Lab / AI, ke 1 teman, lalu ke forum rapat"
        ],
        "topicsEn": [
          "Amygdala Hijack: why social threat perception temporarily shuts down prefrontal speech centers",
          "The Physiological Sigh (double inhale + long exhale) to lower heart rate in 15 seconds",
          "Why thoughts race 3x faster than speech when nervous, causing jumping ideas and blanking out",
          "Slowing speaking pace by 20% and pausing at periods so your thoughts stay organized",
          "Defusing the Spotlight Effect: realizing audiences rarely notice minor verbal slips",
          "Cognitive Reframing: reinterpreting a racing heart as readiness energy rather than fear",
          "Shifting focus from self-consciousness to helping the listener understand your message",
          "Relaxing jaw and shoulder tension before speaking up in a meeting",
          "Recovering smoothly when your mind goes blank mid-sentence by bridging back to your main point",
          "Gradual exposure training: building speaking reps from AI/Web Lab to 1-on-1s to group meetings"
        ]
      },
      {
        "nameId": "Bias Kognitif & Pengambilan Keputusan Rasional",
        "nameEn": "Cognitive Biases & Rational Decision-Making",
        "topicsId": [
          "Confirmation Bias: kecenderungan otak hanya mencari bukti yang mendukung pendapat awal dan mengabaikan fakta sebaliknya",
          "Sunk Cost Fallacy: jebakan mempertahankan rencana yang sudah terbukti salah hanya karena sudah telanjur keluar waktu/biaya",
          "Dunning-Kruger Effect: mengapa sedikit pengetahuan sering memicu rasa percaya diri berlebih sebelum memahami kerumitan aslinya",
          "Survivorship Bias: bahaya hanya meniru kisah sukses yang terlihat di permukaan tanpa memeriksa ribuan kasus gagal yang tak terlihat",
          "Anchoring Bias: bagaimana angka pertama yang disebutkan dalam negosiasi memengaruhi penilaian harga selanjutnya",
          "Recency & Availability Bias: menilai risiko hanya berdasarkan kejadian heboh yang baru saja dilihat di berita minggu ini",
          "Groupthink: bahaya ketika seluruh anggota rapat takut berbeda pendapat sehingga keputusan berisiko disetujui tanpa kritik",
          "Fundamental Attribution Error: menyalahkan karakter orang lain saat mereka salah, tapi menyalahkan situasi saat kita yang salah",
          "Status Quo Bias: ketakutan irasional untuk mengubah cara kerja lama meskipun metode baru jauh lebih aman dan hemat",
          "Teknik Pre-Mortem: membayangkan proyek gagal 6 bulan ke depan lalu menelusuri mundur apa saja yang bisa menyebabkannya"
        ],
        "topicsEn": [
          "Confirmation Bias: seeking only evidence that confirms our existing beliefs",
          "Sunk Cost Fallacy: throwing good time and money after a failing plan",
          "The Dunning-Kruger Effect: why early beginners overestimate mastery before seeing complexity",
          "Survivorship Bias: studying only visible winners while ignoring silent failures",
          "Anchoring Bias: how the first number on the table skews an entire negotiation",
          "Availability Bias: judging risk based on dramatic recent news rather than real base rates",
          "Groupthink: when teams suppress dissent and rubber-stamp risky decisions",
          "Fundamental Attribution Error: blaming others’ character while excusing our own circumstances",
          "Status Quo Bias: clinging to outdated manual workflows out of familiarity",
          "Running a Project Pre-Mortem: imagining a future failure to fix blind spots today"
        ]
      },
      {
        "nameId": "Model Mental, Berpikir Sistemik & Pemecahan Masalah",
        "nameEn": "Mental Models, Systems Thinking & Problem Solving",
        "topicsId": [
          "First-Principles Thinking: membongkar masalah sampai ke fakta paling mendasar lalu membangun solusi dari nol",
          "Second-Order Thinking: tidak hanya bertanya 'Apa hasil langsung keputusan ini?', tapi juga 'Lalu apa dampak lanjutannya?'",
          "Inversion Thinking (Berpikir Terbalik): alih-alih bertanya cara sukses, tanyakan apa saja yang pasti membuat gagal lalu hindari",
          "Occam’s Razor & Hanlon’s Razor dalam mendiagnosis masalah teknis maupun kesalahpahaman komunikasi",
          "Circle of Competence: mengenali dengan jujur batas keahlian yang benar-benar kita kuasai vs yang baru kita duga",
          "Feedback Loops (Lingkaran Umpan Balik Positif & Negatif) dalam menjaga stabilitas sistem dan kebiasaan",
          "Margin of Safety: selalu menyediakan cadangan kekuatan 30% lebih tinggi dari beban maksimum yang diperkirakan",
          "Hukum Goodhart: ketika sebuah angka metrik dijadikan satu-satunya target, orang akan memanipulasi angkanya dan melupakan tujuannya",
          "Peta bukanlah Wilayah (The Map is Not the Territory): menyadari bahwa laporan di atas kertas bisa berbeda dari kondisi nyata lapangan",
          "Menggabungkan beberapa model mental lintas disiplin (teknik, psikologi, ekonomi) untuk mengambil keputusan tajam"
        ],
        "topicsEn": [
          "First-Principles Thinking: stripping away assumptions down to fundamental truths",
          "Second-Order Thinking: asking 'And then what?' before enacting a policy change",
          "Inversion Mental Model: listing everything guaranteed to cause failure and avoiding it",
          "Applying Occam’s Razor and Hanlon’s Razor to technical troubleshooting and team friction",
          "Knowing your Circle of Competence and when to consult domain specialists",
          "Balancing and Reinforcing Feedback Loops in engineering and habit systems",
          "Designing a Margin of Safety into project schedules, budgets, and structures",
          "Goodhart’s Law: when a metric becomes a target, it ceases to be a good measure",
          "The Map is Not the Territory: verifying paper reports against ground truth on site",
          "Building a latticework of mental models across engineering, psychology, and economics"
        ]
      }
    ]
  },
  {
    "id": "finance-logic",
    "icon": "📈",
    "labelId": "Ekonomi, Keuangan Pribadi, Investasi & Strategi Bisnis",
    "labelEn": "Economics, Personal Finance, Investing & Business Strategy",
    "descId": "11 Subkategori (110 Topik) seputar anggaran, hitung diskon/pajak, inflasi, bunga majemuk, negosiasi & model bisnis",
    "descEn": "11 Subcategories (110 Topics) covering budgeting, mental math discounts, inflation, compounding, negotiation & business",
    "subcategories": [
      {
        "nameId": "Anggaran Bulanan, Arus Kas & Dana Darurat",
        "nameEn": "Monthly Budgeting, Cashflow & Emergency Funds",
        "topicsId": [
          "Menyusun alokasi penghasilan bulanan (misal rumus 50% kebutuhan pokok, 30% pengembangan/keinginan, 20% tabungan/investasi)",
          "Mengapa Dana Darurat minimal 6x pengeluaran bulanan wajib dimiliki sebelum masuk ke instrumen berisiko",
          "Cara melacak kebocoran pengeluaran kecil harian (Latte Factor & langganan aplikasi tak terpakai) yang menguras gaji",
          "Prinsip 'Pay Yourself First': langsung memisahkan tabungan di hari gajian, bukan menunggu sisa uang di akhir bulan",
          "Membedakan antara Aset yang menambah nilai/arus kas vs Liabilitas yang terus menyedot biaya perawatan",
          "Strategi mencegah Lifestyle Inflation (kenaikan gaya hidup) saat menerima kenaikan gaji atau bonus tahunan",
          "Menghitung rasio cicilan utang sehat (maksimal 30% dari penghasilan bersih) agar keuangan tetap aman",
          "Menyiapkan pos dana khusus tahunan (Sinking Fund) untuk pajak kendaraan, hari raya, dan perawatan rumah",
          "Cara mengevaluasi keputusan beli barang mahal menggunakan rumus 'Harga Barang dibagi Upah Kerja per Jam'",
          "Membangun komunikasi keuangan yang terbuka, jujur, dan selaras bersama pasangan/keluarga"
        ],
        "topicsEn": [
          "Structuring monthly income with the 50/30/20 budgeting framework",
          "Why a 6-month liquid Emergency Fund is mandatory before taking market risks",
          "Plugged micro-leaks: auditing unused subscriptions and impulse daily spending",
          "Paying Yourself First: automating savings on payday rather than saving leftovers",
          "Distinguishing income-producing Assets from cash-draining Liabilities",
          "Defeating Lifestyle Creep when you receive a salary raise or annual bonus",
          "Keeping total debt-service ratios below 30% of net monthly take-home pay",
          "Setting up Sinking Funds for predictable annual expenses like taxes and maintenance",
          "Evaluating big purchases by converting price tags into hours of your life’s labor",
          "Having transparent, aligned financial planning conversations with family"
        ]
      },
      {
        "nameId": "Diskon Bertingkat, Pajak PPN, Bunga & Hitungan Transaksi",
        "nameEn": "Stacked Discounts, VAT Tax, Interest & Mental Math",
        "topicsId": [
          "Mengapa diskon bertingkat 50% + 20% sebenarnya adalah diskon 60% (bukan 70%) dan cara menghitung cepatnya",
          "Trik menghitung pajak PPN 11% dan biaya layanan (Service Charge) restoran di luar kepala dalam 3 detik",
          "Cara membagi tagihan makan bersama (Split Bill) untuk 6–8 orang lengkap dengan pajak secara adil dan cepat",
          "Perbandingan nyata antara cicilan Bunga Flat vs Bunga Efektif/Anuitas pada kredit kendaraan atau KPR",
          "Menghitung harga per 100 gram atau per liter untuk menentukan kemasan mana yang paling hemat di supermarket",
          "Trik menghitung persentase kenaikan atau penurunan angka laporan tanpa menggunakan kalkulator",
          "Simulasi biaya tersembunyi fitur PayLater dan denda keterlambatan jika dikonversi menjadi bunga tahunan",
          "Menghitung cepat konversi mata uang asing dan selisih kurs jual-beli (Spread) saat perjalanan dinas",
          "Membandingkan promo 'Beli 2 Gratis 1' vs 'Diskon Langsung 30%' secara matematis",
          "Menghitung estimasi biaya bahan bakar perjalanan berdasarkan jarak kilometer dan rasio konsumsi liter/km"
        ],
        "topicsEn": [
          "Why a stacked 50% + 20% discount equals 60% off (not 70%) and how to calculate it fast",
          "Mental math shortcuts for adding 11% VAT and restaurant service charges in 3 seconds",
          "Splitting group dinner bills fairly across 6–8 people including tax and tip mentally",
          "Flat Interest vs Effective/Annuity Interest rates: calculating the true cost of loans",
          "Unit-price mental math: comparing price per 100g across different package sizes",
          "Calculating percentage growth and percentage drops in reports without a calculator",
          "Uncovering the true annualized APR cost of Buy-Now-Pay-Later fees",
          "Fast mental foreign currency conversions and bid-ask spread checks while traveling",
          "Comparing 'Buy 2 Get 1 Free' vs 'Flat 30% Off' promotions mathematically",
          "Estimating road-trip fuel costs from distance, consumption ratio, and liter price"
        ]
      },
      {
        "nameId": "Inflasi, Suku Bunga Bank Sentral & Daya Beli Uang",
        "nameEn": "Inflation, Central Bank Rates & Purchasing Power",
        "topicsId": [
          "Mekanisme terjadinya Inflasi: tarikan permintaan (Demand-Pull) vs dorongan biaya produksi (Cost-Push)",
          "Mengapa menyimpan seluruh tabungan jangka panjang dalam uang tunai di bawah bantal pasti tergerus inflasi",
          "Aturan 72 (Rule of 72): cara menghitung berapa tahun harga barang menjadi 2x lipat pada tingkat inflasi tertentu",
          "Bagaimana Bank Sentral menaikkan atau menurunkan suku bunga acuan untuk mengendalikan laju inflasi",
          "Dampak kenaikan suku bunga terhadap bunga deposito, bunga kredit usaha, dan cicilan KPR",
          "Mengapa mencetak uang baru tanpa diimbangi kenaikan jumlah barang/jasa memicu hiperinflasi",
          "Perbedaan antara kenaikan gaji nominal vs kenaikan gaji riil setelah dikurangi inflasi tahunan",
          "Bagaimana harga energi dan biaya logistik memengaruhi harga bahan pangan sehari-hari di pasar",
          "Cara melindungi daya beli tabungan dari gerusan inflasi menggunakan instrumen berimbal hasil di atas inflasi",
          "Memahami siklus ekonomi (Ekspansi, Puncak, Resesi, Pemulihan) dan cara menyiapkan ketahanan karier"
        ],
        "topicsEn": [
          "Demand-Pull vs Cost-Push inflation mechanisms in everyday goods",
          "Why holding 100% of long-term savings in idle cash loses purchasing power every year",
          "The Rule of 72: calculating how fast prices double at a given inflation rate",
          "How Central Banks raise or cut benchmark interest rates to cool or stimulate the economy",
          "How interest rate hikes ripple into savings yields, business loans, and mortgages",
          "Why printing money without growing real output triggers hyperinflation",
          "Nominal wage growth vs Real wage growth after adjusting for annual inflation",
          "How energy and freight costs transmit directly into grocery store prices",
          "Protecting purchasing power with inflation-beating low-risk instruments",
          "Understanding economic cycles (Expansion to Recession) to bulletproof your career"
        ]
      },
      {
        "nameId": "Efek Bunga Majemuk (Compound Interest) & Investasi",
        "nameEn": "Compound Interest & Long-Term Investing",
        "topicsId": [
          "Bagaimana efek bola salju Bunga Majemuk (Compound Interest) bekerja melipatgandakan aset dalam 10–20 tahun",
          "Mengapa waktu mulai berinvestasi (konsistensi sejak dini) jauh lebih menentukan daripada menunggu modal besar",
          "Strategi Dollar-Cost Averaging (DCA): rutin berinvestasi dengan nominal tetap setiap bulan tanpa pusing menebak pasar",
          "Mengenal profil risiko dan karakteristik instrumen: Deposito, Reksa Dana Pasar Uang, Obligasi Negara (SBN), dan Saham",
          "Hubungan lurus antara imbal hasil dan risiko (High Risk, High Return) — cara mendeteksi investasi bodong yang menjanjikan untung pasti tinggi",
          "Mengapa potongan biaya manajemen tahunan (Expense Ratio) 2% bisa memakan porsi besar hasil investasi jangka panjang",
          "Pentingnya berinvestasi pada leher ke atas (lewat buku, sertifikasi, dan skill) yang memberikan ROI tak terbatas",
          "Perbedaan antara berinvestasi berdasarkan fundamental nilai vs berspekulasi ikut-ikutan tren (FOMO)",
          "Cara melakukan penyeimbangan ulang portofolio (Rebalancing) setiap tahun agar risiko tetap terjaga",
          "Menghitung target Dana Pensiun / Kemandirian Finansial dengan aturan 25x pengeluaran tahunan (4% Rule)"
        ],
        "topicsEn": [
          "How Compound Interest snowballs wealth over 10-to-20-year horizons",
          "Why starting early with small consistent amounts beats waiting years to invest a lump sum",
          "Dollar-Cost Averaging (DCA): investing a fixed monthly amount regardless of market noise",
          "Comparing risk ladders: Money Market Funds, Government Bonds, and Equities",
          "Risk vs Return: spotting fraudulent schemes that promise high guaranteed returns",
          "How a seemingly small 2% annual management fee compounds against your portfolio",
          "Why investing in your own skills and certifications yields the highest career ROI",
          "Value-based long-term investing vs FOMO speculation in hype cycles",
          "Annual portfolio rebalancing to lock in gains and maintain target risk levels",
          "Calculating financial independence targets using the 25x annual expense rule"
        ]
      },
      {
        "nameId": "Analisis Risiko, Diversifikasi & Psikologi Uang",
        "nameEn": "Risk Analysis, Diversification & Psychology of Money",
        "topicsId": [
          "Prinsip 'Jangan Menaruh Semua Telur dalam Satu Keranjang' dalam membagi aset maupun sumber penghasilan",
          "Mengapa kecerdasan mengelola uang 80% ditentukan oleh pengendalian emosi dan perilaku, bukan rumus matematika rumit",
          "Bahaya Loss Aversion: mengapa rasa sakit kehilangan Rp1 juta terasa 2x lebih kuat daripada senangnya mendapat Rp1 juta",
          "Cara menghindari keputusan panik jual saat pasar turun atau serakah beli di pucuk saat semua orang euforia",
          "Perbedaan antara menjadi Kaya (memamerkan pengeluaran besar) vs menjadi Sejahtera/Wealthy (memiliki kebebasan waktu & cadangan aset)",
          "Pentingnya asuransi kesehatan dan jiwa murni sebagai pelindung pertahanan keuangan keluarga dari risiko bencana medis",
          "Menetapkan batas kata 'Cukup' agar tidak terjebak perlombaan membandingkan diri dengan orang lain di media sosial",
          "Menganalisis Asimetri Risiko: mencari peluang dengan potensi rugi terbatas namun potensi manfaat sangat besar",
          "Menyusun ruang toleransi kesalahan (Margin of Safety) dalam anggaran proyek maupun keuangan pribadi",
          "Mengapa tidur nyenyak di malam hari adalah indikator terbaik bahwa tingkat risiko keuangan kita sudah tepat"
        ],
        "topicsEn": [
          "Diversification: why spreading risk across uncorrelated assets prevents wipeouts",
          "Why financial success is 80% behavior and emotional discipline rather than complex math",
          "Loss Aversion: why losing $100 hurts twice as much as gaining $100 feels good",
          "Staying rational when crowds panic-sell in downturns or FOMO-buy at market peaks",
          "Being Rich (loud current spending) vs Being Wealthy (unspent freedom and options)",
          "Using health and term insurance as a financial firewall against catastrophic medical costs",
          "Defining 'Enough' so social media comparison never hijacks your financial goals",
          "Seeking positive Asymmetric Risk: limited downside with massive learning/career upside",
          "Building a financial Margin of Safety so unexpected shocks never force bad decisions",
          "Using the 'Sleep Well at Night' test to calibrate your personal risk tolerance"
        ]
      },
      {
        "nameId": "Titik Impas (Break-Even), Margin & Perhitungan Bisnis",
        "nameEn": "Break-Even Point, Profit Margins & Unit Economics",
        "topicsId": [
          "Cara menghitung Biaya Tetap (Fixed Cost: sewa, gaji) vs Biaya Variabel (Variable Cost: bahan baku per unit)",
          "Menghitung Titik Impas (Break-Even Point): berapa unit produk/jasa yang harus terjual agar modal kembali",
          "Perbedaan antara Margin Kotor (Gross Margin) dan Margin Bersih (Net Profit Margin) setelah dipotong biaya operasional",
          "Perbedaan antara Markup harga (dari modal) vs Margin keuntungan (dari harga jual) yang sering tertukar",
          "Menganalisis Unit Economics: apakah setiap 1 transaksi pelanggan benar-benar menghasilkan laba positif?",
          "Dampak pemberian diskon harga 10% terhadap berapa persen volume penjualan yang harus naik agar laba tetap sama",
          "Cara menghitung Return on Investment (ROI) dan masa balik modal (Payback Period) sebelum membeli alat kerja baru",
          "Mengelola perputaran persediaan barang (Inventory Turnover) agar modal tidak mengendap di gudang",
          "Mengapa bisnis yang terlihat ramai pelanggan tetap bisa bangkrut jika harga jualnya di bawah biaya pokok sebenarnya",
          "Menyusun simulasi 3 skenario bisnis: Skenario Pesimis, Skenario Realistis, dan Skenario Optimis"
        ],
        "topicsEn": [
          "Separating Fixed Costs (rent, salaries) from Variable Costs (materials per unit)",
          "Calculating Break-Even Point: exact unit sales needed to cover monthly overheads",
          "Gross Profit Margin vs Net Operating Margin after accounting for all expenses",
          "Markup vs Margin: why a 50% markup on cost equals a 33.3% gross margin",
          "Unit Economics: verifying that each individual order is contribution-positive",
          "How a 10% price cut requires a much larger volume increase just to keep profits flat",
          "Calculating ROI and Payback Period before approving new equipment purchases",
          "Inventory Turnover math: keeping working capital from sitting idle in warehouses",
          "Why busy businesses go broke when they misprice unit costs and hidden overheads",
          "Running 3-case financial models: Conservative, Base Case, and Optimistic scenarios"
        ]
      },
      {
        "nameId": "Strategi Negosiasi Bisnis, Vendor & Kontrak Komersial",
        "nameEn": "Business Negotiation, Vendor Management & Contracts",
        "topicsId": [
          "Mempersiapkan BATNA (Best Alternative to a Negosiasi Agreement) sebelum duduk di meja perundingan",
          "Menemukan ZOPA (Zone of Possible Agreement) agar negosiasi menghasilkan kesepakatan Win-Win jangka panjang",
          "Mengapa kita harus bernegosiasi pada paket nilai (jadwal kirim, garansi, pelatihan, termin bayar), bukan hanya berdebat di angka harga",
          "Teknik mendengarkan aktif dan bertanya 'Apa prioritas utama dari sisi Bapak/Ibu?' untuk membuka kebuntuan negosiasi",
          "Cara menanggapi tawaran awal yang terlalu ekstrem tanpa terpancing emosi menggunakan data pembanding objektif",
          "Pentingnya mencatat setiap poin kesepakatan lisan ke dalam dokumen tertulis yang ditandatangani kedua pihak",
          "Memeriksa klausul ruang lingkup kerja, denda keterlambatan, dan batas tanggung jawab di dalam kontrak proyek",
          "Strategi meminta potongan harga volume (Volume Discount) atau perpanjangan tempo pembayaran kepada pemasok",
          "Kapan harus berani berkata 'Tidak' dan meninggalkan meja perundingan jika syaratnya membahayakan keselamatan/bisnis",
          "Menjaga hubungan baik dan rasa hormat profesional bahkan setelah proses tawar-menawar yang alot"
        ],
        "topicsEn": [
          "Preparing your BATNA (Best Alternative to a Negotiated Agreement) before talks begin",
          "Finding the ZOPA (Zone of Possible Agreement) for durable Win-Win deals",
          "Negotiating the whole value package (warranty, training, payment terms) beyond price alone",
          "Using tactical empathy and open questions to uncover the other side’s real priorities",
          "Countering extreme anchor offers calmly using objective market benchmarks",
          "Documenting every verbal agreement into a signed written contract summary",
          "Auditing scope-of-work, penalty clauses, and liability caps in project contracts",
          "Structuring volume discounts or extended payment terms with key suppliers",
          "Knowing your walk-away point when a deal compromises safety or core margins",
          "Preserving long-term partner goodwill even after tough commercial negotiations"
        ]
      },
      {
        "nameId": "Prinsip Pareto 80/20, Biaya Peluang & Efisiensi",
        "nameEn": "Pareto 80/20 Principle, Opportunity Cost & Efficiency",
        "topicsId": [
          "Prinsip Pareto 80/20 di tempat kerja: mengidentifikasi 20% kegiatan inti yang menghasilkan 80% nilai kinerja utama",
          "Penerapan Pareto pada keselamatan dan kualitas: memperbaiki 20% akar penyebab yang memicu 80% temuan masalah",
          "Konsep Opportunity Cost (Biaya Peluang): menyadari bahwa berkata 'Ya' pada satu hal berarti berkata 'Tidak' pada peluang lain",
          "Teori Kendala (Theory of Constraints): mengapa mempercepat bagian non-bottleneck tidak akan mempercepat total waktu produksi",
          "Mengukur efisiensi alur kerja dengan memangkas 7 pemborosan (7 Wastes / Muda: waktu tunggu, gerak berlebih, pengerjaan ulang)",
          "Kapan harus melakukan delegasi atau membeli alat bantu dibanding mengerjakan semuanya sendiri secara manual",
          "Hukum Hasil yang Semakin Menurun (Law of Diminishing Returns): mengenali titik ketika tambahan usaha tidak lagi sebanding dengan hasilnya",
          "Menggunakan matriks Dampak Tinggi vs Usaha Rendah (Quick Wins) saat memilih proyek perbaikan",
          "Mengapa penyederhanaan prosedur (Simplification) adalah bentuk efisiensi tertinggi di organisasi",
          "Melakukan audit waktu mingguan untuk memindahkan jam dari aktivitas bernilai rendah ke aktivitas strategis"
        ],
        "topicsEn": [
          "Applying the 80/20 Pareto Principle to focus on the 20% of tasks driving 80% of impact",
          "Pareto in safety and QA: fixing the top 20% of root causes behind 80% of incidents",
          "Opportunity Cost: recognizing what you give up every time you say yes to a low-value task",
          "Theory of Constraints: why optimizing a non-bottleneck step never speeds up the system",
          "Eliminating the 7 Lean Wastes (waiting, rework, excess motion, over-processing)",
          "Valuing your time: when to automate or delegate vs doing manual work yourself",
          "The Law of Diminishing Returns: knowing when perfectionist polishing wastes resources",
          "Prioritizing High-Impact, Low-Effort Quick Wins on improvement roadmaps",
          "Why process simplification is the ultimate form of operational efficiency",
          "Running a weekly time audit to shift hours from low-leverage tasks to high-value work"
        ]
      },
      {
        "nameId": "Rantai Pasok (Supply Chain), Logistik & Operasional",
        "nameEn": "Supply Chain, Logistics & Operational Flow",
        "topicsId": [
          "Bagaimana perjalanan barang dari bahan mentah, pabrik, gudang distribusi, hingga sampai ke tangan pengguna akhir",
          "Fenomena Bullwhip Effect: mengapa perubahan kecil pada permintaan pelanggan memicu gejolak stok besar di tingkat pabrik",
          "Perbandingan strategi stok Just-In-Time (hemat gudang) vs Safety Stock (tahan guncangan keterlambatan) untuk suku cadang kritis",
          "Pentingnya akurasi pencatatan stok gudang (Stock Opname) dan sistem FIFO (First-In, First-Out)",
          "Mengelola risiko keterlambatan pengiriman akibat cuaca ekstrem, kemacetan pelabuhan, atau kendala bea cukai",
          "Standar pengemasan, pelabelan, dan pengikatan muatan truk (Load Securing) agar barang aman selama perjalanan",
          "Peran pelacakan waktu nyata (Real-Time Tracking) dalam memberikan kepastian jadwal kepada tim proyek",
          "Menghitung total biaya kepemilikan (Total Cost of Ownership): harga beli + ongkos kirim + biaya perawatan + konsumsi energi",
          "Koordinasi jadwal bongkar muat di gudang agar truk tidak mengantre berjam-jam (Demurrage / Waiting Time)",
          "Membangun kemitraan jangka panjang yang transparan dengan penyedia jasa ekspedisi dan logistik"
        ],
        "topicsEn": [
          "End-to-end supply chain flow from raw materials to final site delivery",
          "The Bullwhip Effect: how small demand shifts amplify into massive factory backlog swings",
          "Balancing Just-In-Time efficiency vs Safety Stock buffers for critical spare parts",
          "Warehouse inventory accuracy, cycle counting, and FIFO (First-In, First-Out) discipline",
          "Mitigating shipping delays caused by weather, port congestion, or customs holds",
          "Proper cargo packaging, labeling, and truck Load Securing standards",
          "Using real-time shipment tracking to keep field project schedules predictable",
          "Total Cost of Ownership (TCO): purchase price + freight + maintenance + energy use",
          "Scheduling loading-dock slots to eliminate costly truck waiting times",
          "Building reliable partnerships with freight forwarders and logistics providers"
        ]
      },
      {
        "nameId": "Kewirausahaan, Nilai Pelanggan & Model Bisnis",
        "nameEn": "Entrepreneurship, Customer Value & Business Models",
        "topicsId": [
          "Esensi bisnis sejati: memecahkan masalah nyata pelanggan dengan cara yang membuat mereka rela membayar",
          "Konsep Minimum Viable Product (MVP): menguji ide produk/layanan secara cepat dan hemat sebelum membangun skala besar",
          "Perbedaan model bisnis sekali jual (One-Time Sale) vs pendapatan berulang (Subscription / Maintenance Contract)",
          "Mengapa mendengarkan keluhan pelanggan dengan tulus adalah sumber inovasi produk terbaik",
          "Membangun keunggulan kompetitif (Moat) melalui kecepatan layanan, keandalan kualitas, dan kepercayaan",
          "Cara menghitung Customer Acquisition Cost (biaya mendapatkan 1 pelanggan) vs Lifetime Value (nilai pelanggan jangka panjang)",
          "Pentingnya kekuatan rekomendasi dari mulut ke mulut (Word of Mouth) akibat pelayanan yang melampaui ekspektasi",
          "Mengapa banyak usaha baru gagal bukan karena produknya jelek, melainkan karena kehabisan kas dan salah sasaran pasar",
          "Menerapkan mentalitas wirausaha di dalam tempat kerja (Intrapreneurship): proaktif mencari solusi tanpa menunggu disuruh",
          "Menyeimbangkan pertumbuhan jumlah pelanggan dengan kesiapan kapasitas tim agar kualitas layanan tidak jatuh"
        ],
        "topicsEn": [
          "The core of any business: solving a painful problem people gladly pay to fix",
          "Building a Minimum Viable Product (MVP) to test real demand before scaling up",
          "Comparing one-time transaction models vs recurring service/maintenance revenue",
          "Why customer complaints are the richest goldmine for product improvement",
          "Building a competitive moat through reliability, speed, and trust",
          "Balancing Customer Acquisition Cost (CAC) against Customer Lifetime Value (LTV)",
          "How exceeding expectations generates powerful Word-of-Mouth referrals",
          "Why startups fail primarily from cash burn and lack of market need",
          "Practicing Intrapreneurship at work: taking ownership to solve problems proactively",
          "Pacing sales growth with operational capacity so service quality never drops"
        ]
      },
      {
        "nameId": "Literasi Statistik, Probabilitas & Keputusan Kuantitatif",
        "nameEn": "Statistical Literacy, Probability & Quantitative Decisions",
        "topicsId": [
          "Cara berpikir menggunakan Nilai Harapan (Expected Value = Probabilitas × Dampak) saat mengambil keputusan di bawah ketidakpastian",
          "Memahami Base Rate Fallacy: mengapa kita harus melihat persentase dasar kejadian sebelum panik atau terlalu optimis",
          "Perbedaan antara Risiko Terukur (Calculated Risk) vs Judi Buta (Spekulasi tanpa perhitungan peluang)",
          "Mengapa ukuran sampel kecil (misal '2 teman saya berhasil pakai cara ini') tidak bisa dijadikan kesimpulan umum",
          "Fenomena Regression to the Mean: mengapa performa ekstrem (sangat tinggi/sangat rendah) cenderung kembali ke rata-rata",
          "Cara membaca grafik yang memanipulasi skala sumbu Y agar kenaikan 1% terlihat seperti lonjakan 100%",
          "Memahami perbedaan pengurangan risiko relatif vs pengurangan risiko absolut dalam laporan medis dan keselamatan",
          "Prinsip Hukum Bilangan Besar (Law of Large Numbers) dalam konsistensi latihan dan pengujian kualitas",
          "Menggunakan pemikiran Bayes sederhana: memperbarui tingkat keyakinan kita secara proporsional setiap kali ada bukti data baru",
          "Menggabungkan analisis angka kuantitatif dengan pengamatan kualitatif di lapangan untuk keputusan yang utuh"
        ],
        "topicsEn": [
          "Using Expected Value (Probability × Impact) to make smart decisions under uncertainty",
          "Avoiding the Base Rate Fallacy by checking baseline probabilities first",
          "Distinguishing a Calculated Risk with positive odds from blind gambling",
          "Why tiny sample sizes ('two people I know') cannot prove a general rule",
          "Regression to the Mean: why extreme performance spikes naturally settle back toward average",
          "Spotting misleading charts that truncate the Y-axis to exaggerate tiny changes",
          "Relative Risk Reduction vs Absolute Risk Reduction in safety and medical reports",
          "The Law of Large Numbers in quality control and daily practice consistency",
          "Bayesian updating: adjusting your confidence level smoothly as new evidence arrives",
          "Combining hard quantitative metrics with qualitative ground-truth observations"
        ]
      }
    ]
  },
  {
    "id": "science-health",
    "icon": "🌍",
    "labelId": "Sains Terapan, Kesehatan Fisik, Energi & Isu Global",
    "labelEn": "Applied Science, Physical Health, Energy & Global Issues",
    "descId": "11 Subkategori (110 Topik) seputar nutrisi kerja, ritme sirkadian, kebugaran, energi surya/baterai, lingkungan & fisika terapan",
    "descEn": "11 Subcategories (110 Topics) covering nutrition, circadian rhythms, fitness, clean energy, environment & applied physics",
    "subcategories": [
      {
        "nameId": "Hidrasi, Nutrisi Kerja & Kestabilan Energi Harian",
        "nameEn": "Hydration, Workplace Nutrition & Stable Daily Energy",
        "topicsId": [
          "Mengapa dehidrasi ringan 2% saja sudah menurunkan konsentrasi, daya ingat pendek, dan kecepatan reaksi sebesar 15%",
          "Pentingnya keseimbangan elektrolit (natrium, kalium, magnesium) bagi pekerja lapangan yang banyak berkeringat",
          "Mekanisme lonjakan gula darah (Glucose Spike) dan insulin setelah makan siang tinggi karbohidrat sederhana yang memicu kantuk berat",
          "Keunggulan sarapan tinggi protein, lemak sehat, dan serat untuk menjaga ketajaman berpikir sepanjang pagi",
          "Urutan makan cerdas (Serat/Sayur dulu → Protein/Lemak → Karbohidrat terakhir) untuk meredam lonjakan glukosa",
          "Bagaimana mikrobioma usus berkomunikasi dengan otak (Gut-Brain Axis) dan memengaruhi suasana hati",
          "Strategi memilih camilan sehat di kantor (kacang-kacangan, buah utuh, yogurt) pengganti gorengan dan minuman kemasan tinggi gula",
          "Aturan bijak konsumsi Kafein: menunda kopi pertama 60–90 menit setelah bangun pagi agar tidak mengalami Afternoon Crash",
          "Peran asam lemak Omega-3 dan vitamin B kompleks dalam mendukung kesehatan membran sel saraf otak",
          "Menghitung kebutuhan cairan harian berdasarkan berat badan dan suhu lingkungan kerja"
        ],
        "topicsEn": [
          "Why even 2% mild dehydration drops cognitive focus and reaction speed by 15%",
          "Replacing electrolytes (sodium, potassium, magnesium) during heavy field work",
          "How high-sugar lunches trigger insulin spikes and the dreaded 2 PM energy crash",
          "Why a protein- and fiber-rich breakfast sustains mental sharpness all morning",
          "Food sequencing (veggies/fiber first → protein → carbs last) to flatten glucose spikes",
          "The Gut-Brain Axis: how gut microbiome health shapes mood and mental clarity",
          "Smart office snacks (nuts, whole fruit) vs ultra-processed sugary snacks",
          "Delaying morning coffee 60–90 minutes after waking to avoid afternoon adenosine crashes",
          "How Omega-3 fatty acids support healthy neural cell membranes",
          "Calculating daily water intake needs based on body weight and ambient heat"
        ]
      },
      {
        "nameId": "Ritme Sirkadian, Pekerja Shift & Pemulihan Stamina",
        "nameEn": "Circadian Rhythms, Shift Work & Stamina Recovery",
        "topicsId": [
          "Cara kerja jam biologis utama otak (Suprachiasmatic Nucleus) yang disetel oleh cahaya matahari pagi",
          "Mengapa melihat cahaya langit pagi selama 10 menit tanpa kacamata hitam meningkatkan kewaspadaan pagi dan hormon tidur malam",
          "Strategi mengatur jadwal tidur, pencahayaan kamar gelap total (Blackout), dan suhu sejuk bagi pekerja shift malam",
          "Mengapa makan porsi berat di tengah malam saat shift kerja membebani organ pencernaan dan mengacaukan metabolisme",
          "Cara melakukan transisi pemulihan tubuh saat berpindah dari jadwal shift malam kembali ke shift pagi",
          "Tanda-tanda fisik kelelahan kronis (Microsleep, mata berat, salah baca instrumen) yang wajib diwaspadai operator",
          "Teknik Non-Sleep Deep Rest (NSDR) selama 10 menit untuk memulihkan kesegaran otak di tengah hari yang padat",
          "Mengapa mandi air hangat 1 jam sebelum tidur membantu menurunkan suhu inti tubuh dan mempercepat tidur dalam",
          "Dampak polusi suara di malam hari terhadap fragmentasi tidur dan cara mengatasinya",
          "Menjaga kebugaran sistem imun bagi pekerja yang sering melakukan perjalanan dinas lintas zona waktu (Jet Lag)"
        ],
        "topicsEn": [
          "How the brain’s master clock (SCN) is calibrated by morning natural light",
          "Why 10 minutes of outdoor morning light boosts daytime alertness and nighttime melatonin",
          "Blackout curtains, cool room temperatures, and sleep anchors for night-shift workers",
          "Why heavy midnight meals during night shifts disrupt metabolic health",
          "Transitioning smoothly from a night-shift rotation back to daytime schedules",
          "Spotting dangerous Microsleep warning signs in operators and drivers",
          "Using 10-minute Non-Sleep Deep Rest (NSDR) protocols to recharge mental energy midday",
          "How a warm shower 1 hour before bed cools core temperature to speed up sleep",
          "Protecting sleep continuity from nighttime noise disturbances",
          "Beating Jet Lag quickly on business trips using light exposure and meal timing"
        ]
      },
      {
        "nameId": "Olahraga Kardio, Latihan Kekuatan & Ergonomi Tubuh",
        "nameEn": "Cardio Fitness, Strength Training & Body Ergonomics",
        "topicsId": [
          "Bagaimana olahraga kardio intensitas sedang (Zone 2 Cardio) meningkatkan jumlah mitokondria penghasil energi sel",
          "Mengapa otot rangka disebut sebagai organ penopang umur panjang (Longevity) dan pengatur gula darah terbaik",
          "Teknik Exercise Snacks: melakukan 2 menit squat atau jalan cepat naik tangga setiap 1 jam duduk di depan komputer",
          "Cara menjaga postur tulang belakang netral saat duduk, berdiri lama, maupun mengangkat barang di gudang",
          "Manfaat jalan kaki 10–15 menit segera setelah makan siang untuk menurunkan kadar glukosa darah dan menyegarkan otak",
          "Pentingnya pemanasan dinamis sebelum olahraga/kerja fisik dan peregangan statis setelah selesai beraktivitas",
          "Mengapa konsistensi olahraga 3x seminggu selama setahun jauh lebih sehat daripada olahraga ekstrem seminggu lalu cedera",
          "Hubungan langsung antara kapasitas kebugaran jantung-paru (VO2 Max) dengan ketahanan fokus mental saat rapat panjang",
          "Cara mencegah sindrom Carpal Tunnel pada pergelangan tangan dan ketegangan leher (Tech Neck) akibat pemakaian gadget",
          "Prinsip Progressive Overload dan waktu istirahat otot (Recovery) agar tubuh makin kuat tanpa mengalami Overtraining"
        ],
        "topicsEn": [
          "How Zone 2 aerobic cardio builds mitochondrial density and all-day stamina",
          "Why skeletal muscle mass is the ultimate longevity and blood-sugar buffer",
          "Exercise Snacks: doing 2 minutes of squats or stairs every hour of desk work",
          "Maintaining neutral spine alignment while sitting, standing, or lifting loads",
          "Why a 10-minute post-meal walk cuts blood sugar spikes and clears brain fog",
          "Dynamic warm-ups before physical work vs static stretching afterward",
          "Why consistent 3x-weekly training beats sporadic extreme workouts that cause injury",
          "How cardiovascular fitness (VO2 Max) supports sustained mental stamina",
          "Preventing Carpal Tunnel wrist strain and Tech Neck through ergonomic setup",
          "Balancing Progressive Overload with muscle recovery to avoid overtraining"
        ]
      },
      {
        "nameId": "Energi Terbarukan, Panel Surya & Teknologi Baterai",
        "nameEn": "Renewable Energy, Solar Power & Battery Technology",
        "topicsId": [
          "Prinsip efek fotovoltaik: bagaimana sel silikon pada panel surya mengubah foton cahaya matahari menjadi arus listrik searah (DC)",
          "Peran Inverter dalam mengubah arus DC dari panel surya menjadi arus bolak-balik (AC) untuk peralatan rumah dan pabrik",
          "Tantangan Intermittency (ketidakstabilan cuaca/malam hari) pada energi surya dan angin serta solusi Battery Energy Storage System (BESS)",
          "Perbedaan karakteristik baterai Lithium-Iron-Phosphate (LFP) vs Nickel-Manganese-Cobalt (NMC) pada kendaraan listrik",
          "Apa itu fenomena Thermal Runaway pada baterai litium yang rusak/tertusuk dan cara penanganannya",
          "Bagaimana pembangkit listrik tenaga air (PLTA) dan panas bumi (Geothermal) menyediakan beban dasar listrik bersih 24 jam",
          "Konsep Smart Grid: jaringan listrik cerdas yang mengatur distribusi beban secara otomatis saat jam puncak",
          "Cara menghitung penghematan tagihan listrik industri melalui audit efisiensi motor listrik dan lampu LED",
          "Tantangan daur ulang baterai kendaraan listrik bekas (Battery Recycling) untuk mengambil kembali litium, nikel, dan kobalt",
          "Transisi energi industri menuju penurunan emisi karbon tanpa mengorbankan keandalan pasokan listrik pabrik"
        ],
        "topicsEn": [
          "The Photovoltaic Effect: how silicon solar cells convert sunlight photons into DC electricity",
          "How Inverters convert DC solar power into grid-synchronized AC electricity",
          "Solving renewable intermittency with grid-scale Battery Energy Storage Systems (BESS)",
          "Comparing LFP vs NMC battery chemistry safety and lifespan in electric vehicles",
          "Understanding Lithium-ion Thermal Runaway risks and fire suppression protocols",
          "How Hydroelectric and Geothermal plants provide 24/7 clean baseload power",
          "Smart Grids: balancing peak electrical loads dynamically across cities",
          "Industrial energy audits: cutting power bills with high-efficiency motors and LEDs",
          "Closed-loop EV battery recycling to recover lithium, nickel, and cobalt",
          "Managing the industrial energy transition while keeping factory power reliable"
        ]
      },
      {
        "nameId": "Lingkungan Industri, Pengelolaan Limbah & Kualitas Udara",
        "nameEn": "Industrial Environment, Waste Management & Air Quality",
        "topicsId": [
          "Hierarki pengelolaan sampah dan limbah: Reduce (Kurangi di sumber), Reuse (Gunakan kembali), Recycle (Daur ulang)",
          "Mengapa partikel debu halus PM2.5 sangat berbahaya karena ukurannya mampu menembus paru-paru langsung ke aliran darah",
          "Cara kerja instalasi pengolahan air limbah (IPAL / Wastewater Treatment Plant) pabrik sebelum air dilepas ke sungai",
          "Pencegahan pencemaran tanah dan air tanah akibat kebocoran tangki penyimpanan bahan bakar bawah tanah",
          "Dampak efek rumah kaca (gas CO2 dan Metana) terhadap kenaikan suhu rata-rata bumi dan pola cuaca ekstrem",
          "Pentingnya ruang terbuka hijau dan sumur resapan/biopori di kawasan industri untuk mencegah banjir lokal",
          "Bagaimana pemantauan emisi cerobong pabrik secara kontinu (CEMS) memastikan kepatuhan baku mutu lingkungan",
          "Bahaya sampah elektronik (E-Waste) yang mengandung logam berat timbal dan merkuri jika dibuang ke tempat sampah biasa",
          "Inovasi kemasan biodegradable dan pengurangan plastik sekali pakai di lingkungan katering kantor/proyek",
          "Keseimbangan antara pembangunan ekonomi industri dan pelestarian ekosistem bagi generasi mendatang"
        ],
        "topicsEn": [
          "The Waste Hierarchy: Reduce at the source, Reuse materials, and Recycle",
          "Why microscopic PM2.5 particulate matter penetrates deep into lungs and bloodstream",
          "How industrial Wastewater Treatment Plants (WWTP) purify effluent before discharge",
          "Preventing soil and groundwater contamination from underground fuel storage tanks",
          "Greenhouse gas mechanisms (CO2 and Methane) and extreme weather patterns",
          "Green belts and rainwater infiltration basins in industrial estates to prevent flooding",
          "Continuous Emission Monitoring Systems (CEMS) on factory smokestacks",
          "Why e-waste containing lead and mercury requires specialized hazardous recycling",
          "Replacing single-use plastics in project catering and office operations",
          "Balancing industrial productivity with long-term environmental stewardship"
        ]
      },
      {
        "nameId": "Fisika Terapan, Mekanika, Tekanan & Termodinamika",
        "nameEn": "Applied Physics, Mechanics, Pressure & Thermodynamics",
        "topicsId": [
          "Hukum Pascal pada sistem hidrolik: bagaimana gaya kecil pada penampang sempit mampu mengangkat beban puluhan ton di excavator",
          "Hubungan antara Tekanan, Suhu, dan Volume gas (Hukum Gas Ideal): mengapa tabung bertekanan tidak boleh terpapar panas matahari",
          "Prinsip titik berat (Center of Gravity) dan momen gaya (Torsi) yang menentukan stabilitas Crane dan Forklift",
          "Cara kerja perpindahan panas: Konduksi (lewat logam), Konveksi (aliran fluida), dan Radiasi (pancaran gelombang)",
          "Mengapa air mendidih pada suhu di bawah 100°C ketika kita berada di dataran tinggi atau pegunungan",
          "Prinsip Hukum Ohm (Tegangan = Arus × Hambatan) dan mengapa sambungan kabel yang kendor memicu panas dan kebakaran",
          "Gaya gesek statis vs kinetis: mengapa jarak pengereman kendaraan di jalan basah/berlumpur meningkat drastis",
          "Bagaimana katup pelepas tekanan otomatis (Pressure Relief Valve) mencegah ledakan pada ketel uap (Boiler) dan kompresor",
          "Efek Water Hammer (hentakan gelombang kejut air) ketika katup pipa bertekanan tinggi ditutup terlalu mendadak",
          "Prinsip ekspansi termal: mengapa rel kereta api dan jembatan baja selalu diberi celah sambungan muai"
        ],
        "topicsEn": [
          "Pascal’s Law in hydraulics: how small force on a narrow piston lifts multi-ton excavator loads",
          "Ideal Gas Law (Pressure, Volume, Temperature): why gas cylinders must stay out of direct heat",
          "Center of Gravity and torque moments governing crane and forklift stability",
          "Heat transfer modes: Conduction, Convection, and thermal Radiation in industry",
          "Why water boils below 100°C at high mountain altitudes due to lower atmospheric pressure",
          "Ohm’s Law (V = I × R) and why loose electrical connections overheat and spark fires",
          "Static vs kinetic friction: why wet or muddy roads multiply vehicle stopping distances",
          "How Pressure Relief Valves prevent catastrophic boiler and compressor explosions",
          "Water Hammer shockwaves when high-pressure pipeline valves are slammed shut too fast",
          "Thermal expansion joints in steel bridges, pipelines, and railway tracks"
        ]
      },
      {
        "nameId": "Transportasi Modern, Keselamatan Jalan & Penerbangan",
        "nameEn": "Modern Transportation, Road Safety & Aviation",
        "topicsId": [
          "Prinsip Defensive Driving (Mengemudi Bertahan): menjaga jarak aman 3 detik dan mengantisipasi kesalahan pengendara lain",
          "Mengapa fitur rem ABS (Anti-lock Braking System) mencegah roda terkunci agar pengemudi tetap bisa menghindari rintangan",
          "Bahaya Distracted Driving: mengetik pesan selama 4 detik pada kecepatan 60 km/jam sama dengan melaju buta sejauh lapangan bola",
          "Bagaimana kotak hitam pesawat (Flight Data Recorder & Cockpit Voice Recorder) membantu investigasi keselamatan penerbangan",
          "Mengapa prosedur Checklist tertulis sebelum lepas landas diadopsi oleh ruang operasi rumah sakit dan proyek konstruksi",
          "Cara kerja sistem radar dan kontrol lalu lintas udara (Air Traffic Control) menjaga jarak aman ribuan pesawat di langit",
          "Pentingnya pemeriksaan tekanan ban, fungsi rem, dan lampu (P2H / Pre-Trip Inspection) sebelum mengemudikan kendaraan operasional",
          "Fisika tumbukan: mengapa memakai sabuk pengaman di kursi belakang sama pentingnya dengan di kursi depan",
          "Bagaimana kereta cepat berteknologi Maglev (Magnetic Levitation) melayang tanpa gesekan roda di atas rel",
          "Manajemen kelelahan pengemudi jarak jauh: aturan wajib istirahat 15 menit setiap 2–4 jam mengemudi"
        ],
        "topicsEn": [
          "Defensive Driving: maintaining a 3-second following distance and scanning intersections",
          "How Anti-lock Braking Systems (ABS) prevent wheel lockup so drivers can steer around hazards",
          "Distracted Driving math: looking at a phone for 4 seconds at 60 km/h means driving blind for 66 meters",
          "How aircraft Black Boxes (FDR & CVR) revolutionized non-punitive safety investigations",
          "Why aviation pre-flight checklists were adopted by surgical teams and engineering sites",
          "How Air Traffic Control radar and transponders maintain safe separation in the sky",
          "Daily Pre-Trip Vehicle Inspections (tires, brakes, lights, fluids) before site driving",
          "Crash physics: why rear-seat passengers must wear seatbelts just like front-seat occupants",
          "How Maglev high-speed trains float on magnetic fields to eliminate rolling friction",
          "Commercial driver fatigue rules: mandatory rest breaks every 2 to 4 hours behind the wheel"
        ]
      },
      {
        "nameId": "Biologi Medis, Sistem Imun & Kesehatan Masyarakat",
        "nameEn": "Medical Biology, Immune System & Public Health",
        "topicsId": [
          "Perbedaan mendasar antara Bakteri (organisme bersel tunggal hidup) dan Virus (materi genetik yang butuh sel inang)",
          "Mengapa menghabiskan dosis Antibiotik sesuai resep dokter penting untuk mencegah munculnya bakteri kebal (Superbugs)",
          "Bagaimana garis pertahanan sistem imun bawaan (Innate Immunity) dan imun adaptif (Antibodi & Sel T) bekerja sama",
          "Mengapa mencuci tangan dengan sabun selama 20 detik mampu menghancurkan selubung lemak virus secara kimiawi",
          "Peran peradangan (Inflamasi) akut sebagai respons penyembuhan luka vs bahaya inflamasi kronis pada pembuluh darah",
          "Bagaimana pemeriksaan darah dasar (gula darah puasa, HbA1c, profil kolesterol, fungsi hati & ginjal) mendeteksi penyakit sejak dini",
          "Mekanisme alergi dan anafilaksis: mengapa sistem imun kadang bereaksi berlebihan terhadap zat yang sebenarnya tidak berbahaya",
          "Pentingnya ventilasi udara segar dan pertukaran udara per jam (Air Changes per Hour) di ruang rapat tertutup",
          "Bagaimana ergonomi suara dan hidrasi pita suara mencegah radang tenggorokan bagi orang yang sering berbicara/mengajar",
          "Prinsip kedokteran pencegahan (Preventive Medicine): mengapa mencegah penyakit lewat gaya hidup 10x lebih murah daripada mengobati"
        ],
        "topicsEn": [
          "Fundamental differences between living single-cell Bacteria and parasitic Viruses",
          "Why completing prescribed Antibiotic courses prevents antibiotic-resistant Superbugs",
          "How Innate Immunity and Adaptive Immunity (Antibodies & T-Cells) defend the body",
          "Why soap and water for 20 seconds chemically dissolves viral lipid envelopes",
          "Acute healing inflammation vs the silent danger of chronic systemic inflammation",
          "Reading key annual blood panels (fasting glucose, HbA1c, lipid profile, liver/kidney markers)",
          "Allergies and anaphylaxis: why the immune system overreacts to harmless proteins",
          "Indoor ventilation and Air Changes per Hour (ACH) in reducing airborne transmission in offices",
          "Vocal hygiene and hydration tips for professionals who speak or teach all day",
          "Preventive medicine: why daily lifestyle prevention costs a fraction of late-stage treatment"
        ]
      },
      {
        "nameId": "Infrastruktur Perkotaan, Mitigasi Bencana & Cuaca Ekstrem",
        "nameEn": "Urban Infrastructure, Disaster Mitigation & Extreme Weather",
        "topicsId": [
          "Prinsip desain bangunan tahan gempa: bagaimana pondasi peredam (Base Isolation) dan struktur daktail menyerap guncangan",
          "Langkah penyelamatan diri saat terjadi gempa bumi di dalam gedung bertingkat (Drop, Cover, and Hold On — jangan gunakan lift)",
          "Bagaimana sistem drainase perkotaan, kolam retensi, dan restorasi daerah aliran sungai bekerja mengendalikan banjir",
          "Mekanisme terjadinya petir dan bagaimana instalasi penangkal petir (Lightning Arrester & Grounding) melindungi bangunan pabrik",
          "Fenomena Pulau Bahang Perkotaan (Urban Heat Island): mengapa suhu di pusat kota berbeton lebih panas 3–5°C dibanding pinggiran",
          "Pentingnya sistem peringatan dini (Early Warning System) cuaca ekstrem bagi proyek konstruksi luar ruang dan pelayaran",
          "Pengelolaan air bersih perkotaan: dari sumber air baku, penjernihan koagulasi-filtrasi, hingga jaringan pipa distribusi",
          "Mitigasi bahaya tanah longsor pada lereng galian proyek menggunakan dinding penahan (Retaining Wall) dan drainase lereng",
          "Menyiapkan Tas Siaga Bencana (Emergency Go-Bag) berisi dokumen penting, senter, P3K, dan air di rumah maupun kantor",
          "Peran ketangguhan komunitas warga dalam jam-jam pertama tanggap darurat sebelum tim penyelamat tiba"
        ],
        "topicsEn": [
          "Earthquake-resistant engineering: how Base Isolation and ductile steel frames absorb seismic waves",
          "Indoor earthquake survival protocol: Drop, Cover, and Hold On (never use elevators)",
          "How urban retention basins, permeable pavements, and river restoration mitigate flash floods",
          "Lightning physics and how Faraday cages and grounding rods protect industrial plants",
          "The Urban Heat Island effect: why concrete city centers run 3–5°C hotter than green suburbs",
          "Early Warning Systems for severe weather on outdoor construction and marine sites",
          "Municipal water treatment stages: coagulation, sedimentation, filtration & disinfection",
          "Preventing excavation slope landslides using retaining walls and slope drainage",
          "Packing a 72-hour Emergency Go-Bag for home and workplace readiness",
          "Community first-response resilience during the critical golden hours after a disaster"
        ]
      },
      {
        "nameId": "Sejarah Inovasi Sains, Metode Ilmiah & Penemuan",
        "nameEn": "History of Scientific Innovation & The Scientific Method",
        "topicsId": [
          "Langkah Metode Ilmiah: Observasi → Pertanyaan → Hipotesis → Eksperimen Terkontrol → Analisis Data → Kesimpulan",
          "Mengapa uji buta ganda (Double-Blind Randomized Controlled Trial) menjadi standar emas pengujian di dunia medis",
          "Sejarah penemuan antiseptik oleh Ignaz Semmelweis & Joseph Lister yang memangkas angka kematian rumah sakit secara drastis",
          "Bagaimana penemuan transistor dan sirkuit terpadu (Microchip) mengubah komputer seukuran ruangan menjadi HP di saku kita",
          "Prinsip Falsifiabilitas (Karl Popper): sebuah klaim baru disebut ilmiah jika bisa diuji dan dibuktikan salah lewat eksperimen",
          "Pelajaran dari investigasi kecelakaan pesawat ulang-alik Challenger: bahaya mengabaikan peringatan teknisi demi jadwal peluncuran",
          "Bagaimana standarisasi ukuran kontainer pengiriman global (Intermodal Container) merevolusi perdagangan dunia",
          "Sejarah perkembangan lampu keselamatan tambang (Davy Lamp) untuk mencegah ledakan gas metana di bawah tanah",
          "Mengapa banyak penemuan besar (seperti Penisilin dan X-Ray) lahir dari gabungan ketidaksengajaan dan ketajaman pengamatan",
          "Pentingnya sikap rendah hati intelektual: siap merevisi pendapat ketika ditemukan bukti fakta baru yang lebih valid"
        ],
        "topicsEn": [
          "The Scientific Method: Observation → Hypothesis → Controlled Experiment → Data Audit",
          "Why Double-Blind Randomized Controlled Trials (RCTs) are the gold standard of evidence",
          "How Semmelweis and Lister’s antiseptic handwashing discovery transformed hospital survival",
          "How the invention of the transistor shrank room-sized computers into pocket smartphones",
          "Karl Popper’s Falsifiability principle: why real science must be testable and disprovable",
          "Engineering ethics lessons from the Challenger disaster: never silence field engineers’ warnings",
          "How standardized shipping containers slashed global trade costs and transformed logistics",
          "The history of the Davy Safety Lamp in preventing underground coal-mine methane explosions",
          "Prepared minds: how careful observation turned accidental lab findings into Penicillin",
          "Intellectual humility: updating your beliefs willingly when stronger evidence emerges"
        ]
      },
      {
        "nameId": "Astronomi, Geografi, Iklim & Fenomena Alam",
        "nameEn": "Astronomy, Geography, Climate & Natural Phenomena",
        "topicsId": [
          "Mengapa kemiringan sumbu rotasi bumi 23,5 derajat menyebabkan terjadinya pergantian musim dan perbedaan panjang siang-malam",
          "Bagaimana gaya gravitasi bulan dan matahari menciptakan pasang-surut air laut yang memengaruhi operasi pelabuhan",
          "Peran lapisan Ozon di stratosfer dalam menyaring radiasi ultraviolet ganas dan keberhasilan dunia memulihkannya (Protokol Montreal)",
          "Bagaimana medan magnet bumi (Magnetosfer) melindungi atmosfer dan satelit komunikasi dari badai angin matahari",
          "Fenomena El Niño dan La Niña di Samudra Pasifik serta dampaknya terhadap musim kemarau panjang dan curah hujan di Indonesia",
          "Mengapa Indonesia berada di Cincin Api Pasifik (Ring of Fire) dan bagaimana aktivitas tektonik menyuburkan tanah vulkanik",
          "Bagaimana satelit penginderaan jauh memantau titik panas kebakaran hutan dan pergerakan awan badai dari orbit",
          "Perbedaan mendasar antara Cuaca (kondisi atmosfer harian) dan Iklim (rata-rata pola atmosfer puluhan tahun)",
          "Bagaimana arus laut dalam (Thermohaline Circulation) mendistribusikan panas matahari ke seluruh penjuru bumi",
          "Menjaga rasa ingin tahu terhadap alam semesta untuk melatih keluwesan berpikir dan perspektif jangka panjang"
        ],
        "topicsEn": [
          "How Earth’s 23.5-degree axial tilt drives seasonal changes and daylight variations",
          "How lunar and solar gravitational pull creates ocean tides affecting port operations",
          "The stratospheric Ozone Layer’s UV shield and how the Montreal Protocol healed it",
          "How Earth’s Magnetosphere deflects solar wind storms to protect power grids and satellites",
          "El Niño and La Niña ocean cycles and their impact on Indonesian rainfall and droughts",
          "Living on the Pacific Ring of Fire: plate tectonics, volcanoes, and fertile soils",
          "How Earth-observation satellites track forest fire hotspots and storm systems from orbit",
          "The clear distinction between daily Weather fluctuations and multi-decade Climate trends",
          "How global ocean conveyor currents regulate temperatures across continents",
          "Cultivating scientific curiosity about the natural world to sharpen analytical thinking"
        ]
      }
    ]
  },
  {
    "id": "english-global",
    "icon": "🇬🇧",
    "labelId": "English Mastery, Grammar, Vocabulary & Karier Global",
    "labelEn": "English Mastery, Grammar, Vocabulary & Global Career",
    "descId": "11 Subkategori (110 Topik) seputar Tenses, Present Perfect, Conditionals, Phrasal Verbs, Idioms, Job Interview & Business English",
    "descEn": "11 Subcategories (110 Topics) covering Tenses, Present Perfect, Conditionals, Phrasal Verbs, Idioms, Job Interviews & Business English",
    "subcategories": [
      {
        "nameId": "Daily Tenses (Present, Past, Future) dalam Aktivitas Kerja",
        "nameEn": "Daily Tenses (Present, Past, Future) in Work Contexts",
        "topicsId": [
          "Simple Present Tense (Verb 1 / +s): menjelaskan tanggung jawab pekerjaan rutin dan jadwal operasional harian",
          "Simple Past Tense (Verb 2 Regular & Irregular): menceritakan laporan kegiatan yang sudah selesai dikerjakan kemarin",
          "Present Continuous ('I am currently checking...'): melaporkan pekerjaan yang sedang berlangsung saat ini juga",
          "Past Continuous + Simple Past ('I was inspecting the valve when the alarm rang'): menceritakan kronologi insiden",
          "Future 'Will' vs 'Be Going To': membedakan keputusan spontan saat rapat vs rencana proyek yang sudah dijadwalkan",
          "Cara membuat kalimat negatif dan pertanyaan dengan 'Do/Does' vs 'Did' tanpa salah mengembalikan kata kerja ke Verb 1",
          "Perbedaan pemakaian To Be (am/is/are/was/were) untuk kata sifat/benda vs Action Verb untuk tindakan kerja",
          "Menggunakan keterangan waktu (every morning, yesterday afternoon, next Monday, two days ago) secara presisi",
          "Latihan menceritakan aktivitas dari bangun pagi, berangkat kerja, rapat, hingga pulang dalam 3 waktu (kemarin, hari ini, besok)",
          "Menghindari kesalahan umum penutur Indonesia: lupa akhiran '-s/-es' untuk He/She/It dan lupa mengubah Verb 2 untuk kejadian lampau"
        ],
        "topicsEn": [
          "Simple Present (V1): describing daily job responsibilities and standard operating routines",
          "Simple Past (V2): reporting completed inspections and yesterday’s project tasks",
          "Present Continuous ('I am currently reviewing...'): giving live status updates",
          "Past Continuous + Simple Past ('I was checking the line when...') for incident timelines",
          "Future 'Will' (spontaneous offers) vs 'Be Going To' (pre-planned project schedules)",
          "Forming clean questions and negatives with Do/Does/Did + base Verb 1",
          "Distinguishing 'To Be' (am/is/are/was/were for states) from Action Verbs",
          "Pairing exact time markers (every Monday, last week, tomorrow morning) with the right tense",
          "Narrating your workday across Yesterday, Today, and Tomorrow seamlessly",
          "Fixing common errors: dropping third-person '-s' and forgetting past tense V2 forms"
        ]
      },
      {
        "nameId": "Present Perfect & Pengalaman Profesional (Have/Has + V3)",
        "nameEn": "Present Perfect & Professional Experience (Have/Has + V3)",
        "topicsId": [
          "Rumus inti Present Perfect (Have/Has + Verb 3) untuk menceritakan pengalaman hidup/karier tanpa menyebut jam spesifik",
          "Perbedaan tajam antara 'I worked here for 3 years' (sudah pindah) vs 'I have worked here for 3 years' (masih kerja di sini)",
          "Penggunaan kata 'Already', 'Just', dan 'Yet' untuk melaporkan status penyelesaian tugas proyek kepada atasan",
          "Membedakan pemakaian 'Since' (titik awal waktu: since 2022) dan 'For' (durasi waktu: for four years)",
          "Present Perfect Continuous ('I have been waiting / working on this since morning') untuk aktivitas yang masih berlanjut",
          "Menjawab pertanyaan 'Have you ever handled an emergency on site?' diikuti detail cerita menggunakan Simple Past",
          "Menguasai 25 Irregular Verb 3 yang paling sering dipakai di kantor (written, spoken, taken, done, seen, sent, built)",
          "Melaporkan pencapaian tim bulan ini ('We have reduced safety incidents by 30% this quarter')",
          "Past Perfect ('had + V3') untuk menjelaskan tindakan yang sudah selesai sebelum kejadian lampau lainnya terjadi",
          "Latihan tanya-jawab progres checklist harian menggunakan pola 'Have you checked the...?'"
        ],
        "topicsEn": [
          "Present Perfect (Have/Has + V3) for sharing career achievements and life experience",
          "'I worked here for 3 years' (past job) vs 'I have worked here for 3 years' (still here now)",
          "Using 'Already', 'Just', and 'Yet' to report task completion status in meetings",
          "Mastering 'Since' (starting point in time) vs 'For' (total duration of time)",
          "Present Perfect Continuous ('We have been upgrading the server since 8 AM')",
          "Answering 'Have you ever...?' with Present Perfect then switching to Simple Past for details",
          "Mastering 25 high-frequency workplace Irregular Past Participles (written, taken, built, sent)",
          "Highlighting quarterly wins ('Our team has cut turnaround time by 25%')",
          "Using Past Perfect ('had + V3') to clarify what happened first in an incident investigation",
          "Running fast daily checklist drills with 'Have you verified the...?'"
        ]
      },
      {
        "nameId": "Conditional Sentences & Pengandaian Strategis (If Clauses)",
        "nameEn": "Conditional Sentences & Strategic Scenarios (If Clauses)",
        "topicsId": [
          "Zero Conditional ('If the temperature exceeds 80°C, the valve closes'): menjelaskan fakta teknis dan cara kerja mesin otomatis",
          "First Conditional ('If the material arrives today, we will finish on Friday'): menyusun rencana dan prediksi realistis proyek",
          "Second Conditional ('If I were in your position, I would...'): memberikan saran diplomatis dan berandai-andai di tempat kerja",
          "Third Conditional ('If we had inspected the cable earlier, the outage would not have happened'): evaluasi Post-Mortem insiden",
          "Perbedaan penggunaan 'If' (jika mungkin terjadi) vs 'When' (ketika pasti terjadi) dalam prosedur operasional",
          "Penggunaan kata 'Unless' (kecuali jika) untuk menjelaskan syarat mutlak keselamatan ('Do not enter unless the gas test is clear')",
          "Polite Conditional untuk negosiasi ('If you could extend the deadline by two days, we would deliver a full audit')",
          "Penggunaan 'Provided that' dan 'As long as' dalam menyepakati syarat kontrak kerja sama",
          "Mengungkapkan penyesalan konstruktif dan pelajaran masa lalu dengan pola 'I wish we had...'",
          "Latihan merespons skenario 'What would you do if...?' dalam wawancara kerja Bahasa Inggris"
        ],
        "topicsEn": [
          "Zero Conditional ('If pressure exceeds 10 bar, the relief valve opens') for technical SOPs",
          "First Conditional ('If the client approves today, we will deploy tomorrow') for project planning",
          "Second Conditional ('If I were you, I would...') for polite advice and hypothetical scenarios",
          "Third Conditional ('If we had checked the sensor, we would have prevented the halt') for post-mortems",
          "Choosing between 'If' (uncertain condition) and 'When' (certain milestone) in briefings",
          "Using 'Unless' for strict safety rules ('Do not start unless the permit is signed')",
          "Diplomatic negotiation conditionals ('If you could adjust the scope, we would meet the date')",
          "Using 'Provided that' and 'As long as' when setting conditional approvals",
          "Expressing constructive lessons learned with 'I wish we had verified...'",
          "Answering 'What would you do if...?' situational interview questions fluently"
        ]
      },
      {
        "nameId": "Passive Voice & Laporan Teknis / Insiden Lapangan",
        "nameEn": "Passive Voice & Technical / Incident Reporting",
        "topicsId": [
          "Mengapa Passive Voice (Be + Verb 3) sangat sering dipakai dalam laporan teknis, SOP keselamatan, dan jurnal ilmiah",
          "Mengubah kalimat aktif menjadi pasif untuk menonjolkan objek yang diperbaiki ('The damaged pipe was replaced this morning')",
          "Passive Voice dalam laporan investigasi agar terdengar objektif tanpa menunjuk hidung individu secara kasar",
          "Penggunaan Modal Passive untuk aturan wajib ('Safety helmets must be worn at all times in this zone')",
          "Present Continuous Passive ('The server is currently being upgraded by the IT team') untuk pengumuman status",
          "Present Perfect Passive ('All safety checklists have been verified and signed') untuk laporan kesiapan kerja",
          "Future Passive ('The final audit report will be submitted by Friday afternoon') untuk komitmen jadwal",
          "Kapan harus tetap memakai kalimat Aktif (saat menetapkan PIC tugas agar tanggung jawab tidak kabur)",
          "Penggunaan struktur 'It is recommended that...' dan 'It was found that...' dalam ringkasan eksekutif",
          "Latihan menyusun laporan singkat 5 kalimat tentang penanganan masalah lapangan menggunakan kombinasi Aktif & Pasif"
        ],
        "topicsEn": [
          "Why Passive Voice (Be + V3) is the standard for technical SOPs and objective incident reports",
          "Highlighting completed actions ('The faulty valve was replaced at 09:00 AM')",
          "Using Passive Voice in root-cause reports to stay objective and system-focused",
          "Modal Passives for site safety rules ('Full body harnesses must be worn above 1.8 meters')",
          "Present Continuous Passive ('The main generator is currently being serviced') for status alerts",
          "Present Perfect Passive ('All pre-start checks have been completed') for readiness sign-offs",
          "Future Passive ('The updated schedule will be shared by 5 PM') for delivery commitments",
          "Knowing when Active Voice is better (assigning clear individual ownership for action items)",
          "Impersonal report structures ('It was observed that...' / 'It is recommended that...')",
          "Drafting a 5-sentence technical incident summary blending Active and Passive structures"
        ]
      },
      {
        "nameId": "Modal Verbs, Polite Requests & Diplomatic English",
        "nameEn": "Modal Verbs, Polite Requests & Diplomatic English",
        "topicsId": [
          "Tingkatan kesopanan meminta bantuan di kantor: 'Can you...' → 'Could you please...' → 'Would you mind + V-ing...'",
          "Cara menegur atau meminta koreksi secara halus: 'It might be better if we...' dibanding 'You are wrong'",
          "Perbedaan 'Must' (kewajiban mutlak/aturan kritis) vs 'Have to' (aturan prosedur) vs 'Should' (saran terbaik)",
          "Menggunakan 'Could' dan 'Might' untuk menyampaikan kemungkinan penyebab masalah teknis saat sedang diinvestigasi",
          "Rumus Indirect Questions ('Could you tell me what time the meeting starts?') agar pertanyaan tidak terdengar menginterogasi",
          "Cara meminta izin dengan sopan di rapat ('May I add one quick point here?' / 'Would it be okay if...')",
          "Menggunakan kata pelembut (Softeners: 'slightly', 'a bit', 'seem to') saat melaporkan kendala kepada klien",
          "Menolak permintaan secara diplomatis ('I would love to help, however my current priority is...')",
          "Menggunakan 'Shall we...?' dan 'Why don’t we...?' untuk mengajak tim menyepakati langkah selanjutnya",
          "Mengubah kalimat perintah yang kaku menjadi kalimat kolaboratif yang tetap tegas namun menghormati lawan bicara"
        ],
        "topicsEn": [
          "Politeness ladder at work: 'Can you...' → 'Could you please...' → 'Would you mind + V-ing...'",
          "Diplomatic correction: saying 'It might be safer if we...' instead of 'You did it wrong'",
          "Must (critical safety rule) vs Have to (external policy) vs Should (recommended practice)",
          "Using 'Could' and 'Might' when discussing probable technical root causes",
          "Indirect Questions ('Do you know when the shipment arrives?') for smooth professional tone",
          "Jumping into meetings politely ('May I add a quick observation on that point?')",
          "Using diplomatic softeners ('seems to be', 'a slight delay') when updating clients",
          "Saying no gracefully ('I’d be glad to support next week; right now I’m locked on...')",
          "Using 'Shall we...?' and 'How about we...?' to build collaborative agreement",
          "Turning blunt commands into respectful, high-authority professional requests"
        ]
      },
      {
        "nameId": "Phrasal Verbs Populer untuk Kantor & Operasional",
        "nameEn": "High-Frequency Workplace & Operational Phrasal Verbs",
        "topicsId": [
          "Phrasal Verbs eksekusi kerja: Carry out (melaksanakan), Set up (menyiapkan), Wrap up (menyelesaikan), Follow up (menindaklanjuti)",
          "Phrasal Verbs analisis & masalah: Look into (menyelidiki), Figure out (memecahkan), Point out (menunjukkan), Come up with (menemukan ide)",
          "Phrasal Verbs rapat & jadwal: Bring up (mengangkat topik), Put off (menunda), Call off (membatalkan), Move up (memajukan jadwal)",
          "Phrasal Verbs keselamatan & mesin: Shut down (mematikan mesin), Watch out for (mewaspadai), Cordon off (memasang barikade), Gear up (memakai perlengkapan)",
          "Phrasal Verbs kolaborasi tim: Back up (mendukung/mencadangkan), Fill in for (menggantikan sementara), Hand over (menyerahkan tugas), Check in (melapor kabar)",
          "Phrasal Verbs dokumen & data: Go over (memeriksa detail), Leave out (melewatkan), Print out, Cross out (mencoret), Back up data",
          "Phrasal Verbs mengatasi hambatan: Deal with (menangani), Sort out (membereskan), Run into (menemui kendala), Get through (melewati masa sulit)",
          "Phrasal Verbs komunikasi lisan: Speak up (berbicara lebih keras/berani), Cut in (menyela), Catch up (menyambung kabar), Sum up (merangkum)",
          "Phrasal Verbs efisiensi & pengurangan: Cut back on (mengurangi biaya), Phase out (menghentikan bertahap), Rule out (mencoret kemungkinan)",
          "Latihan merangkai cerita kerja harian 5 kalimat menggunakan minimal 5 Phrasal Verbs secara alami"
        ],
        "topicsEn": [
          "Execution Phrasal Verbs: Carry out, Set up, Wrap up, Follow up",
          "Problem-solving Phrasal Verbs: Look into, Figure out, Point out, Come up with",
          "Meeting & schedule Phrasal Verbs: Bring up, Put off, Call off, Move up",
          "Safety & machine Phrasal Verbs: Shut down, Watch out for, Cordon off, Gear up",
          "Teamwork Phrasal Verbs: Back up, Fill in for, Hand over, Check in with",
          "Document review Phrasal Verbs: Go over, Leave out, Narrow down, Sort out",
          "Obstacle Phrasal Verbs: Deal with, Run into a bug, Work around, Get through",
          "Speaking Phrasal Verbs: Speak up, Catch up, Sum up, Point out",
          "Efficiency Phrasal Verbs: Cut back on costs, Phase out old tools, Rule out causes",
          "Weaving 5 workplace Phrasal Verbs into a natural 1-minute daily update"
        ]
      },
      {
        "nameId": "Business Idioms, Collocations & Connectors (C1 Fluency)",
        "nameEn": "Business Idioms, Collocations & Discourse Connectors",
        "topicsId": [
          "Collocations keselamatan & risiko: Mitigate risks, Uphold safety standards, Cut corners (ambil jalan pintas), Address the root cause",
          "Collocations target & proyek: Meet tight deadlines, Deliver tangible results, Allocate resources, Overcome bottlenecks",
          "Idiom kesepahaman tim: On the same page (satu persepsi), Keep someone in the loop (terus beri info), Touch base (kontak singkat)",
          "Idiom strategi & keputusan: In the long run (jangka panjang), Back to the drawing board (mulai rancang ulang), Rule of thumb (patokan praktis)",
          "Connectors untuk menambah & mengurutkan argumen: First of all, Furthermore, In addition to that, Equally important",
          "Connectors untuk kontras & nuansa: However, On the other hand, Having said that, Despite the fact that",
          "Connectors untuk sebab-akibat & kesimpulan: Therefore, As a result, Consequently, To sum up, Bottom line",
          "Collocations rapat & opini: Raise a valid point, Reach a consensus, Weigh the pros and cons, Bear in mind",
          "Ekspresi mengulur waktu berpikir secara fasih (Fluency Fillers): 'That’s a great question, let me think about the best angle...'",
          "Mengganti kata 'Very + Adjective' dengan kosakata C1 yang kuat (Very important → Crucial, Very big → Substantial, Very clear → Crystal clear)"
        ],
        "topicsEn": [
          "Safety & risk collocations: Mitigate risks, Uphold standards, Never cut corners, Address the root cause",
          "Project collocations: Meet tight deadlines, Deliver tangible results, Overcome bottlenecks",
          "Alignment idioms: On the same page, Keep the team in the loop, Touch base briefly",
          "Strategy idioms: In the long run, Back to the drawing board, A good rule of thumb",
          "Additive connectors: Furthermore, On top of that, Equally important",
          "Contrast connectors: However, Having said that, On the flip side, Despite",
          "Cause & conclusion markers: Consequently, As a result, To sum up, The bottom line is",
          "Meeting collocations: Raise a valid point, Reach a consensus, Weigh the pros and cons",
          "Natural fluency buffers: 'That’s an important question—looking at it from a field perspective...'",
          "Upgrading 'Very + Adjective' to precise C1 words (Crucial, Substantial, Seamless)"
        ]
      },
      {
        "nameId": "Job Interview Bahasa Inggris & Metode STAR",
        "nameEn": "English Job Interviews & The STAR Framework",
        "topicsId": [
          "Menjawab 'Tell me about yourself' dalam 60 detik: Peran Saat Ini → Pengalaman Inti & Keahlian → Alasan Antusias Melamar",
          "Menjawab 'What is your greatest strength?' dengan bukti konkret pencapaian di lapangan, bukan sekadar klaim sifat",
          "Menjawab 'What is your weakness?' dengan menyebutkan area yang sedang aktif diperbaiki beserta sistem perbaikannya",
          "Menceritakan keberhasilan mencegah bahaya atau menyelesaikan masalah proyek menggunakan metode STAR dalam Bahasa Inggris",
          "Menjawab 'How do you handle pressure or tight deadlines?' dengan contoh nyata manajemen prioritas",
          "Menjawab 'Tell me about a time you disagreed with a coworker or supervisor' secara dewasa dan profesional",
          "Menjelaskan nilai tambah unik kita saat ditanya 'Why should we hire you over other candidates?'",
          "Menjawab 'Where do you see yourself in five years?' yang selaras dengan pertumbuhan perusahaan",
          "Menyiapkan 3 pertanyaan cerdas untuk ditanyakan balik kepada HRD/User di akhir wawancara ('What does success look like in the first 90 days?')",
          "Mengucapkan kalimat penutup wawancara yang berkesan dan mengirim Thank-You Email singkat setelah sesi selesai"
        ],
        "topicsEn": [
          "Mastering 'Tell me about yourself' in 60 seconds: Present Role → Past Wins → Future Fit",
          "Answering 'What is your greatest strength?' backed by a real workplace metric",
          "Answering 'What is your biggest weakness?' by showing a concrete improvement system",
          "Sharing a safety or engineering problem-solving story using the STAR framework",
          "Answering 'How do you handle high-pressure deadlines?' with a real prioritization example",
          "Describing how you resolved a disagreement with a teammate professionally",
          "Pitching your unique value for 'Why should we hire you for this role?'",
          "Framing your 5-year career vision to align with company growth",
          "Asking 3 standout questions at the end of the interview ('What are the top 90-day priorities?')",
          "Delivering a confident closing statement and sending a crisp post-interview thank-you note"
        ]
      },
      {
        "nameId": "English for International Meetings, Presentations & Q&A",
        "nameEn": "English for International Meetings, Presentations & Q&A",
        "topicsId": [
          "Membuka rapat internasional: menyapa peserta lintas zona waktu, memastikan audio jelas, dan membacakan agenda",
          "Meminta giliran bicara dengan sopan di rapat online ('Could I jump in here for a second?')",
          "Menjelaskan grafik kenaikan/penurunan angka menggunakan kata kerja tren (increased sharply, remained steady, dropped slightly)",
          "Memastikan lawan bicara menangkap penjelasan kita ('Does that make sense so far?' / 'Are we aligned on this step?')",
          "Meminta klarifikasi saat aksen atau istilah lawan bicara kurang terdengar ('Could you elaborate a bit more on...?')",
          "Menangani gangguan teknis saat rapat online ('Sorry, you broke up for a second—could you repeat the last sentence?')",
          "Menjawab pertanyaan sulit saat sesi Q&A dengan memvalidasi pertanyaannya terlebih dahulu",
          "Menjaga agar diskusi tidak melebar keluar jalur ('That’s an interesting point—let’s park that for a separate follow-up')",
          "Merangkum poin kesepakatan (Action Items, Owner, Deadline) sebelum menutup rapat internasional",
          "Menulis ringkasan hasil rapat dalam Bahasa Inggris yang bersih dan langsung dikirim ke seluruh peserta"
        ],
        "topicsEn": [
          "Opening a global call: welcoming time zones, checking audio, and setting the agenda",
          "Taking the floor politely on video calls ('Could I jump in here with a quick update?')",
          "Describing chart trends precisely (surged by 20%, remained stable, dipped slightly)",
          "Checking listener alignment ('Does that align with what you’re seeing on site?')",
          "Asking for clarification smoothly ('Could you unpack what you mean by...?')",
          "Handling choppy call audio ('Sorry, your audio cut out—could you repeat that last figure?')",
          "Fielding tough Q&A questions by validating the concern before answering",
          "Bringing side-tracked discussions back to the agenda ('Let’s take that offline right after')",
          "Locking in Action Items, owners, and deadlines before ending the call",
          "Sending a 5-bullet English meeting recap email within 15 minutes of wrapping up"
        ]
      },
      {
        "nameId": "Travel English: Bandara, Imigrasi, Hotel & Restoran",
        "nameEn": "Travel English: Airports, Immigration, Hotels & Dining",
        "topicsId": [
          "Menjawab pertanyaan petugas Imigrasi bandara luar negeri (tujuan kunjungan, lama tinggal, lokasi menginap, pekerjaan)",
          "Menanyakan informasi gate keberangkatan, keterlambatan penerbangan, atau transit di meja informasi bandara",
          "Melakukan proses Check-in dan Check-out di resepsionis hotel serta menanyakan jadwal sarapan dan koneksi Wi-Fi",
          "Meminta bantuan staf hotel dengan sopan ketika AC kamar tidak dingin atau membutuhkan tambahan handuk",
          "Memesan makanan dan minuman di restoran luar negeri serta menanyakan apakah menu tersebut halal / bebas alergi",
          "Meminta tagihan pembayaran (Bill/Check) dan menanyakan metode pembayaran kartu atau nontunai di toko",
          "Menanyakan arah jalan menuju stasiun kereta/halte bus terdekat kepada petugas atau warga lokal",
          "Mengobrol santai (Small Talk) dengan pengemudi taksi atau barista lokal tentang cuaca dan tempat menarik di kota itu",
          "Menjelaskan gejala sakit ringan di apotek luar negeri untuk membeli obat penurun panas atau obat batuk",
          "Menangani situasi darurat perjalanan seperti kehilangan dompet/koper atau meminta bantuan di kedutaan/polisi"
        ],
        "topicsEn": [
          "Answering airport Immigration questions (purpose of visit, length of stay, accommodation)",
          "Asking airline staff about gate changes, flight connections, or boarding times",
          "Checking in at a hotel reception desk and asking about breakfast hours and Wi-Fi",
          "Politely requesting room maintenance or fresh towels from hotel front desk staff",
          "Ordering meals abroad and asking clearly about Halal or allergy-safe ingredients",
          "Asking for the bill and confirming contactless card payment at restaurants",
          "Asking locals or station staff for directions to the nearest subway or bus line",
          "Making friendly small talk with a local barista or taxi driver about the city",
          "Describing mild cold or stomach symptoms to a pharmacist abroad",
          "Reporting a lost bag or wallet calmly at an airport counter or local station"
        ]
      },
      {
        "nameId": "Parafrase, Kelancaran Bicara (Fluency) & Self-Correction",
        "nameEn": "Paraphrasing, Speaking Fluency & Self-Correction",
        "topicsId": [
          "Teknik Circumlocution (melingkar menjelaskan fungsi benda/konsep) ketika tiba-tiba lupa 1 kosakata Bahasa Inggris",
          "Mengapa berhenti bicara karena takut salah grammar justru merusak komunikasi dibanding terus lanjut dengan kalimat sederhana",
          "Rumus Kalimat Pendek (Subject + Verb + Object) agar tidak tersesat di dalam anak kalimat yang terlalu panjang",
          "Cara melakukan Self-Correction secara natural di tengah ucapan ('He go—I mean, he went to the site yesterday')",
          "Teknik Shadowing: menirukan pengucapan, intonasi, dan ritme bicara penutur asli selama 5 menit setiap hari",
          "Menghentikan kebiasaan menerjemahkan kata demi kata di kepala dari Bahasa Indonesia ke Bahasa Inggris",
          "Berpikir langsung dalam blok frasa (Lexical Chunks: 'As far as I know', 'It depends on', 'Make sure that')",
          "Cara meminta lawan bicara berbicara sedikit lebih pelan tanpa merasa minder ('Could you speak a little slower, please?')",
          "Melatih pengucapan kata-kata teknis yang sering salah baca (schedule, procedure, maintenance, hazard,orough, hierarchy)",
          "Membangun kebiasaan monolog 2 menit setiap malam menceritakan ringkasan hari dalam Bahasa Inggris"
        ],
        "topicsEn": [
          "Circumlocution: describing an object’s function smoothly when you forget the exact English word",
          "Why keeping your message flowing in simple sentences beats freezing over grammar perfectionism",
          "Using crisp Subject + Verb + Object clauses so you never get lost mid-sentence",
          "Self-correcting naturally in real time ('We check—sorry, we checked the logs yesterday')",
          "Shadowing technique: mimicking native speaker rhythm and intonation for 5 minutes daily",
          "Breaking the habit of word-for-word mental translation by thinking in English chunks",
          "Mastering ready-made Lexical Chunks ('As far as I know', 'It comes down to', 'Make sure to')",
          "Confidently asking fast speakers to slow down slightly without apologizing excessively",
          "Polishing pronunciation of tricky workplace words (procedure, hierarchy, maintenance, hazard)",
          "Running a 2-minute nightly English monologue to recap your day out loud"
        ]
      }
    ]
  },
  {
    "id": "analysis-cases",
    "icon": "🔍",
    "labelId": "Studi Kasus, Debat Logika, Audit Dokumen & Transkrip",
    "labelEn": "Case Studies, Logic Debates, Document Audits & Transcripts",
    "descId": "11 Subkategori (110 Topik) seputar klaim kritis, dilema etika, kasus First-Principles, ekstraksi fakta atomic, kutipan & 5 pilar",
    "descEn": "11 Subcategories (110 Topics) covering critical claims, dilemmas, First-Principles cases, atomic facts, quotes & 5-pillar modules",
    "subcategories": [
      {
        "nameId": "Audit Klaim & Deteksi Logical Fallacy di Tempat Kerja",
        "nameEn": "Auditing Workplace Claims & Spotting Logical Fallacies",
        "topicsId": [
          "'Divisi A tidak pernah melaporkan near-miss tahun ini, berarti divisi A adalah divisi paling aman!'",
          "'Sejak aturan jam masuk dimajukan 15 menit, penjualan naik 10%—berarti masuk pagi menaikkan penjualan!'",
          "'Kita sudah memakai prosedur manual ini selama 15 tahun tanpa masalah, jadi sistem digital baru pasti tidak perlu!'",
          "'Kalau kita mewajibkan pengecekan ganda pada setiap alat, pekerjaan pasti akan lumpuh total!' (Slippery Slope)",
          "'Usulan efisiensi itu datang dari staf baru yang belum setahun kerja, jadi tidak usah didengarkan!' (Ad Hominem)",
          "'Kompetitor kita memotong anggaran pelatihan dan tetap untung, berarti kita juga harus memotong pelatihan!'",
          "'90% peserta pelatihan mengisi survei puas terhadap konsumsi makan siang, berarti materi pelatihannya sangat efektif!'",
          "'Kecelakaan itu murni karena pekerja kurang hati-hati, jadi sistem pengawasan pabrik tidak perlu dievaluasi!'",
          "'Semua manajer yang saya tanya di ruang rapat tadi setuju dengan ide saya, berarti tidak ada celah risiko!'",
          "'Membeli mesin termahal di pasaran otomatis menjamin pabrik kita bebas dari gangguan produksi!'"
        ],
        "topicsEn": [
          "'Division A reported zero near-misses this year, so they must be the safest team!'",
          "'Sales rose 10% after we repainted the lobby, so the new paint boosted revenue!'",
          "'We’ve used this paper log for 15 years, so digital checklists are pointless!'",
          "'If we require double verification on valves, the entire plant will grind to a halt!'",
          "'That efficiency idea came from a junior hire, so we can ignore it!' (Ad Hominem)",
          "'Our competitor cut safety training and survived, so we should cut ours too!'",
          "'95% of attendees loved the workshop lunch, proving the technical training worked!'",
          "'The accident was 100% worker carelessness, so management systems need zero changes!'",
          "'Nobody objected during the meeting, which proves everyone agrees the plan is flawless!'",
          "'Buying the most expensive software guarantees our team will become productive!'"
        ]
      },
      {
        "nameId": "Dilema Etika, Kebijakan Publik & Steelmanning 2 Kubu",
        "nameEn": "Ethical Dilemmas, Policy Debates & Two-Sided Steelmanning",
        "topicsId": [
          "Pemasangan kamera AI pemantau kepatuhan APD real-time vs perlindungan privasi psikologis pekerja",
          "Kebijakan kerja 4 hari seminggu (32 jam) vs kerja 5 hari tradisional pada industri manufaktur & jasa",
          "Transparansi gaji terbuka di seluruh perusahaan vs kerahasiaan kompensasi individu",
          "Mengutamakan promosi dari karyawan internal senior vs merekrut talenta ahli dari luar perusahaan",
          "Insentif bonus uang bagi tim tanpa kecelakaan (Zero Accident Bonus) vs risiko pekerja menyembunyikan luka ringan",
          "Mewajibkan sertifikasi gelar formal vs menerima kandidat murni berdasarkan ujian praktik portofolio",
          "Kebijakan Work From Anywhere (WFA) penuh vs kewajiban hadir fisik di kantor untuk kolaborasi tim",
          "Otomasi penuh layanan pelanggan dengan chatbot AI vs mempertahankan tim operator manusia",
          "Menghentikan sementara lini produksi demi perbaikan preventif vs mengejar target pengiriman kontrak akhir tahun",
          "Aturan larangan membawa HP pribadi ke area produksi pabrik demi keselamatan vs kemudahan komunikasi darurat keluarga"
        ],
        "topicsEn": [
          "Real-time AI safety cameras on site vs worker psychological privacy",
          "A 4-day workweek vs traditional 5-day schedules in operations",
          "Full company-wide salary transparency vs private compensation",
          "Promoting loyal internal staff vs hiring external specialists",
          "Cash bonuses for Zero-Accident streaks vs the risk of underreporting injuries",
          "Requiring university degrees vs skills-first portfolio hiring",
          "Remote-first flexibility vs mandatory in-office collaboration",
          "AI customer support automation vs human service representatives",
          "Halting production for preventive maintenance vs hitting quarter-end targets",
          "Banning personal phones on the factory floor vs family emergency access"
        ]
      },
      {
        "nameId": "Studi Kasus First-Principles & Kendala Sumber Daya",
        "nameEn": "First-Principles Case Studies & Resource Constraints",
        "topicsId": [
          "Memangkas waktu pengisian laporan inspeksi harian dari 45 menit menjadi 5 menit tanpa mengurangi akurasi data",
          "Merancang program pelatihan keselamatan untuk 500 pekerja lapangan dengan anggaran nol rupiah",
          "Mengurangi angka keterlambatan pengiriman barang gudang sebesar 50% tanpa menambah armada truk baru",
          "Meningkatkan kepatuhan pemakaian kacamata safety di bengkel yang panas dan sering membuat lensa berembun",
          "Mempercepat proses onboarding karyawan baru agar siap bekerja mandiri dalam 7 hari (bukan 30 hari)",
          "Mengatasi antrean makan siang kantin pabrik yang memakan waktu 35 menit dari total 60 menit jam istirahat",
          "Menurunkan konsumsi listrik gedung kantor sebesar 20% tanpa membuat ruangan menjadi panas dan pengap",
          "Membuat sistem pelaporan kerusakan alat yang bisa dipakai oleh pekerja yang tidak mahir mengetik di HP",
          "Menjaga kelancaran komunikasi proyek ketika 3 divisi bekerja di zona waktu dan shift yang berbeda",
          "Menyelesaikan tumpukan 200 tiket keluhan pelanggan dalam 3 hari dengan tim yang hanya beranggotakan 4 orang"
        ],
        "topicsEn": [
          "Cutting daily inspection reporting time from 45 minutes to 5 minutes with zero data loss",
          "Designing an engaging safety training program for 500 workers on a $0 budget",
          "Slashing warehouse delivery delays by 50% without buying new trucks",
          "Boosting safety-goggle compliance in a humid workshop where lenses constantly fog up",
          "Accelerating new-hire onboarding from 30 days down to 7 days",
          "Fixing a 35-minute canteen lunch line during a 60-minute break window",
          "Cutting office electricity use by 20% without sacrificing comfort",
          "Designing a defect-reporting system for workers who struggle with typing",
          "Keeping project handoffs seamless across 3 staggered shifts",
          "Clearing a 200-ticket support backlog in 3 days with a 4-person team"
        ]
      },
      {
        "nameId": "Skenario Krisis Mendadak & Adaptasi Plot Twist Lapangan",
        "nameEn": "Sudden Crisis Scenarios & Field Plot Twist Adaptations",
        "topicsId": [
          "Mesin utama mati 12 jam sebelum pengiriman besar, lalu teknisi spesialis utama terjebak banjir tidak bisa hadir",
          "Presentasi di depan direksi dimulai 15 menit lagi, lalu laptop utama mati total dan koneksi Wi-Fi gedung putus",
          "Hujan badai merendam gudang transit proyek, lalu pemasok cadangan mengabarkan stok mereka juga habis",
          "Terjadi kebocoran bau gas ringan di area parkir gedung saat sedang berlangsung acara seminar 300 peserta",
          "Sistem database absensi dan izin kerja online down tepat pukul 07.00 pagi saat 200 kontraktor antre masuk",
          "Klien memajukan jadwal audit lapangan menjadi besok pagi, sementara 2 dokumen sertifikasi alat masih di cabang lain",
          "Forklift utama gudang mengalami pecah selang hidrolik tepat saat 3 kontainer barang baru tiba bersamaan",
          "Pemateri utama pelatihan keselamatan mendadak kehilangan suara 30 menit sebelum kelas dimulai",
          "Listrik pabrik padam dan genset cadangan gagal menyala otomatis saat ada pekerja di dalam ruang tertutup",
          "Update aplikasi terbaru yang baru dirilis pagi ini menyebabkan tombol login tidak berfungsi di sebagian HP pengguna"
        ],
        "topicsEn": [
          "Main line halts 12 hours before shipment, and the lead specialist is stranded by floods",
          "Board presentation starts in 15 minutes, your laptop dies, and building Wi-Fi goes down",
          "Storm floods the transit warehouse, and the backup supplier is out of stock",
          "Faint gas odor detected near the parking bay during a 300-person seminar",
          "Online work-permit server crashes at 7:00 AM with 200 contractors waiting at the gate",
          "Client moves the site audit up to tomorrow morning while 2 crane certificates are at another branch",
          "Primary warehouse forklift bursts a hydraulic hose just as 3 containers arrive",
          "Lead safety trainer loses their voice 30 minutes before a mandatory workshop",
          "Plant power fails and the backup generator stalls while a crew is inside a tank",
          "Morning app release causes a login bug on 30% of Android devices"
        ]
      },
      {
        "nameId": "Bedah Laporan Investigasi Insiden & Kronologi Teknis",
        "nameEn": "Analyzing Incident Investigation Reports & Timelines",
        "topicsId": [
          "Ekstraksi fakta atomic dari Laporan Kronologi Insiden Tergelincirnya Truk Material di Jalan Tambang Saat Hujan",
          "Bedah Laporan Teknis Korsleting Panel Distribusi Gudang B Beserta Urutan Detik Kejadian dan Tindakan Pemadaman",
          "Analisis Laporan Near-Miss Jatuhnya Kunci Pas dari Perancah Lantai 3 ke Area Barikade Bawah",
          "Ekstraksi data lengkap dari Laporan Pemeriksaan Kebisingan dan Paparan Debu di Area Penggerindaan Pabrik",
          "Bedah Dokumen Post-Mortem Gangguan Jaringan Server Selama 45 Menit Beserta Akar Kesalahan Konfigurasi",
          "Analisis Laporan Medis Penanganan Pekerja yang Mengalami Dehidrasi dan Heat Exhaustion di Proyek Siang Hari",
          "Ekstraksi seluruh angka, waktu, dan temuan dari Laporan Audit Kepatuhan LOTO Kuartal Ketiga",
          "Bedah Kronologi Insiden Tumpahan 20 Liter Cairan Pembersih Kimia di Area Bongkar Muat dan Langkah Dekontaminasinya",
          "Analisis Laporan Uji Beban (Load Test) Overhead Crane 10 Ton Beserta Catatan Defleksi dan Rekomendasi Teknisi",
          "Ekstraksi fakta dari Laporan Evaluasi Simulasi Evakuasi Kebakaran Tahunan Gedung Kantor Pusat"
        ],
        "topicsEn": [
          "Atomic fact extraction from a Haul-Truck Wet-Road Skid Incident Chronology",
          "Analyzing a Warehouse Panel Short-Circuit Technical Report and minute-by-minute response",
          "Dissecting a Near-Miss Report on a wrench dropped from 3rd-floor scaffolding",
          "Extracting exact metrics from an Industrial Noise and Dust Exposure Lab Report",
          "Auditing a 45-Minute Server Outage Post-Mortem and configuration root cause",
          "Analyzing a Clinical Incident Report on worker Heat Exhaustion treatment on site",
          "Extracting all figures and findings from a Q3 Lockout Tagout (LOTO) Compliance Audit",
          "Dissecting a 20-Liter Chemical Cleaner Spill Report and containment timeline",
          "Analyzing a 10-Ton Overhead Crane Load-Test Certificate and deflection readings",
          "Extracting key metrics from an Annual Head-Office Fire Evacuation Drill Report"
        ]
      },
      {
        "nameId": "Audit Klausul Kontrak, SOP & Kepatuhan Regulasi",
        "nameEn": "Auditing Contract Clauses, SOPs & Regulatory Compliance",
        "topicsId": [
          "Ekstraksi syarat wajib, pengecualian, dan sanksi dari Klausul Kontrak Pengadaan & Pemasangan Alat Berat",
          "Bedah Dokumen SOP Izin Kerja Panas (Hot Work) untuk Memetakan Kewajiban Pemohon, Pengawas, dan Fire Watch",
          "Audit Perjanjian Tingkat Layanan (SLA) Penyedia Cloud: Jaminan Uptime 99,9%, Waktu Respons & Kompensasi Kredit",
          "Analisis Dokumen Kebijakan Keselamatan Kontraktor (CSMS): Syarat Sertifikasi Personel & Pelaporan Insiden 1x24 Jam",
          "Bedah Klausul Garansi Mesin Pabrik: Apa Saja yang Ditanggung dan Kondisi Apa yang Membatalkan Garansi",
          "Ekstraksi aturan jam kerja, batas lembur maksimum, dan hak istirahat dari Dokumen Peraturan Kerja Lapangan",
          "Audit SOP Penanganan Barang Bukti dan Kerahasiaan Informasi dalam Investigasi Internal",
          "Analisis Dokumen Spesifikasi Teknis Pengadaan 500 Unit Safety Helmet & Sepatu Safety Standar SNI/ANSI",
          "Bedah Prosedur Serah Terima Proyek (BAST) dan Masa Pemeliharaan (Retention Period) selama 180 Hari",
          "Ekstraksi bukti kutipan eksplisit dari Peraturan Lingkungan Hidup tentang Batas Baku Mutu Air Limbah"
        ],
        "topicsEn": [
          "Extracting obligations, exclusions, and penalties from a Heavy Equipment Contract Clause",
          "Auditing a Hot Work SOP to map exact duties of the Requester, Supervisor & Fire Watch",
          "Analyzing a Cloud Vendor SLA: 99.9% uptime guarantees, response tiers & credit remedies",
          "Reviewing Contractor Safety Management System (CSMS) rules and 24-hour reporting clauses",
          "Auditing Industrial Machine Warranty terms and actions that void coverage",
          "Extracting working-hour limits, overtime caps, and rest rules from site regulations",
          "Auditing chain-of-custody and confidentiality rules in internal investigation SOPs",
          "Analyzing technical procurement specs for 500 ANSI/SNI-certified safety helmets",
          "Reviewing Project Handover (BAST) clauses and 180-day warranty retention rules",
          "Extracting verbatim compliance quotes from Industrial Wastewater Quality Regulations"
        ]
      },
      {
        "nameId": "Analisis Jurnal Ilmiah, Data Eksperimen & Bukti Kutipan",
        "nameEn": "Analyzing Scientific Papers, Experimental Data & Quotes",
        "topicsId": [
          "Bedah artikel riset tentang Perbandingan Daya Ingat Jangka Panjang Antara Kelompok Active Recall vs Kelompok Membaca Ulang",
          "Analisis studi eksperimen tentang Dampak Kebisingan Latar Belakang terhadap Akurasi Hitung Cepat dan Memori Kerja",
          "Ekstraksi fakta dan bukti kutipan dari jurnal tentang Peran Tidur Gelombang Lambat (Slow-Wave Sleep) dalam Pembersihan Otak",
          "Bedah makalah teknik tentang Degradasi Kekuatan Tarik Tali Webbing Sling Akibat Paparan Sinar UV dan Gesekan",
          "Analisis laporan riset psikologi tentang Pengaruh Kelelahan Keputusan (Decision Fatigue) pada Pengawas Shift Sore",
          "Ekstraksi data eksperimen tentang Efektivitas Istirahat Mikro 5 Menit Setiap Jam terhadap Penurunan Nyeri Punggung",
          "Bedah artikel ilmiah tentang Bagaimana Latihan Berbicara dengan Suara Keras Memperkuat Koneksi Area Broca dan Wernicke",
          "Analisis studi keselamatan transportasi tentang Hubungan Antara Durasi Mengemudi Tanpa Henti dan Waktu Reaksi Pengereman",
          "Ekstraksi fakta atomic dari makalah tentang Akurasi Large Language Models dalam Merangkum Dokumen Medis dan Teknis",
          "Bedah laporan kajian ekonomi tentang Dampak Pelatihan Keterampilan Digital terhadap Kenaikan Produktivitas Tenaga Kerja"
        ],
        "topicsEn": [
          "Analyzing a study comparing 7-day retention between Active Recall and Re-reading groups",
          "Auditing experimental data on how background noise affects Working Memory accuracy",
          "Extracting verbatim evidence quotes from a paper on Slow-Wave Sleep and brain clearance",
          "Analyzing an engineering paper on Webbing Sling tensile strength loss from UV exposure",
          "Dissecting a psychology study on Decision Fatigue among late-shift supervisors",
          "Extracting metrics from an ergonomics trial on 5-minute hourly micro-breaks",
          "Analyzing a neuroscience article on how speaking out loud strengthens Broca’s and Wernicke’s areas",
          "Auditing a transport safety study linking continuous driving hours to braking reaction delay",
          "Extracting atomic facts from a paper evaluating LLM accuracy on technical document summaries",
          "Analyzing an economic study on how digital upskilling boosts worker productivity"
        ]
      },
      {
        "nameId": "Rekonstruksi Transkrip Kuliah, Podcast & Seminar Teknis",
        "nameEn": "Reconstructing Lecture, Podcast & Technical Seminar Transcripts",
        "topicsId": [
          "Transkrip Kuliah Neurosains: Cara Mengubah Pengetahuan Pasif Menjadi Kemampuan Bicara Otomatis",
          "Transkrip Seminar K3: Membangun Sistem Keselamatan yang Tetap Berjalan Saat Pengawas Tidak Ada",
          "Transkrip Podcast Psikologi: Mengatasi Pikiran yang Melompat-lompat dan Blank Saat Berbicara",
          "Transkrip Kuliah Ilmu Komputer: Cara Berpikir Algoritmis dan Menyederhanakan Masalah Kompleks",
          "Transkrip Workshop Komunikasi: Seni Membuka Obrolan, Mendengarkan Aktif, dan Menyambung Topik",
          "Transkrip Seminar Ekonomi: Memahami Inflasi, Siklus Suku Bunga, dan Ketahanan Finansial Pribadi",
          "Transkrip Pelatihan Kepemimpinan: Cara Memberikan Koreksi Tegas Tanpa Merusak Motivasi Tim",
          "Transkrip Kuliah Kesehatan Kerja: Manajemen Ritme Sirkadian, Hidrasi, dan Pencegahan Burnout",
          "Transkrip Diskusi Panel AI: Cara Memanfaatkan AI Sebagai Asisten Tanpa Kehilangan Ketajaman Otak",
          "Transkrip Bedah Buku Non-Fiksi: Membangun Kebiasaan Kecil yang Menghasilkan Perubahan Besar"
        ],
        "topicsEn": [
          "Neuroscience Lecture: Turning Passive Knowledge into Automatic Speech",
          "HSE Seminar: Building Safety Systems That Work When Nobody Is Watching",
          "Psychology Podcast: Fixing Jumping Thoughts and Blank Mind When Speaking",
          "CS Lecture: Algorithmic Thinking and Simplifying Complex Systems",
          "Communication Workshop: Opening, Listening, and Sustaining Conversations",
          "Economics Seminar: Inflation, Interest Cycles & Personal Financial Resilience",
          "Leadership Training: Giving Firm Feedback Without Crushing Morale",
          "Occupational Health Lecture: Circadian Rhythms, Hydration & Burnout Prevention",
          "AI Panel: Using LLMs as Assistants Without Losing Cognitive Sharpness",
          "Non-Fiction Book Talk: Tiny Daily Habits That Compound Into Mastery"
        ]
      },
      {
        "nameId": "Pitching 60 Detik (PREP) untuk Keputusan & Opini Cepat",
        "nameEn": "60-Second PREP Pitches for Rapid Decisions & Opinions",
        "topicsId": [
          "Mengapa setiap rapat harus memiliki maksimal 3 poin agenda tertulis sebelum dimulai",
          "Mengapa tidur 7 jam yang berkualitas adalah investasi produktivitas terbaik bagi pekerja profesional",
          "Mengapa perusahaan wajib menyediakan pelatihan AI dan automasi dasar untuk seluruh divisi",
          "Mengapa menegur pelanggaran keselamatan di lapangan adalah bentuk kepedulian tertinggi kepada teman kerja",
          "Mengapa latihan berbicara 15 menit setiap hari jauh lebih efektif daripada kursus 3 jam sebulan sekali",
          "Mengapa budaya berani bertanya saat ragu dapat mencegah 80% kesalahan operasional di proyek",
          "Mengapa pencatatan keuangan pribadi bulanan wajib dimulai sejak gaji pertama",
          "Mengapa kemampuan mendengarkan lawan bicara lebih menentukan keberhasilan negosiasi daripada pintar mendebat",
          "Mengapa checklist sederhana 5 poin di bodi mesin lebih efektif daripada buku manual 100 halaman",
          "Mengapa menggabungkan keahlian lapangan dengan pemrograman Python membuat karier kita tak tergantikan"
        ],
        "topicsEn": [
          "Why every meeting must have a maximum 3-point written agenda",
          "Why 7 hours of quality sleep is the ultimate productivity multiplier",
          "Why every department should learn basic AI and workflow automation",
          "Why speaking up about a safety hazard is the highest form of care for teammates",
          "Why 15 minutes of daily speaking practice beats a 3-hour monthly class",
          "Why asking clarifying questions early prevents 80% of field rework",
          "Why tracking monthly cashflow should start with your very first paycheck",
          "Why active listening wins more negotiations than aggressive debating",
          "Why a 5-point visual sticker on a machine beats a 100-page manual",
          "Why combining field experience with Python makes your career unstoppable"
        ]
      },
      {
        "nameId": "Evaluasi Performa, Post-Mortem Proyek & Perbaikan Sistem",
        "nameEn": "Performance Reviews, Project Post-Mortems & System Fixes",
        "topicsId": [
          "Menyusun evaluasi Post-Mortem proyek dengan kerangka: Apa yang Berhasil, Apa yang Meleset, dan 3 Perbaikan Sistem Konkret",
          "Menganalisis mengapa target waktu proyek meleset 20% dan cara memperbaiki metode estimasi di proyek berikutnya",
          "Mengevaluasi efektivitas program pelatihan: mengukur perubahan perilaku nyata di lapangan, bukan sekadar nilai kuis di kelas",
          "Membedah penyebab tingginya angka pergantian karyawan (Turnover) di satu cabang dan menyusun solusi retensi",
          "Melakukan audit komunikasi tim setelah terjadi kesalahpahaman spesifikasi yang menyebabkan pengerjaan ulang (Rework)",
          "Menyusun indikator kinerja utama (KPI) yang seimbang antara kecepatan kuantitas, ketepatan kualitas, dan keselamatan",
          "Mengevaluasi kembali prosedur rapat mingguan untuk memangkas waktu rapat sebesar 40% sambil meningkatkan kejelasan tugas",
          "Menganalisis laporan keluhan pengguna terhadap aplikasi internal dan menyusun peta jalan perbaikan (Roadmap) 30 hari",
          "Melakukan refleksi diri bulanan: 1 keterampilan yang paling berkembang, 1 kebiasaan penghambat, dan 1 fokus bulan depan",
          "Mengubah setiap insiden atau kesalahan kerja menjadi pembaruan checklist standar agar kesalahan yang sama mustahil terulang"
        ],
        "topicsEn": [
          "Structuring a Project Post-Mortem: What Worked, What Slipped & 3 Concrete System Upgrades",
          "Analyzing why a project timeline slipped by 20% and fixing estimation buffers next time",
          "Evaluating training ROI by measuring real on-site behavior change rather than classroom quiz scores",
          "Diagnosing high staff turnover at a regional branch and designing a retention action plan",
          "Auditing team handoff communication after a spec misunderstanding caused costly rework",
          "Designing balanced KPIs that reward speed, quality, and safety together",
          "Overhauling weekly meeting cadences to cut meeting hours by 40% while sharpening clarity",
          "Triaging internal app user complaints into a prioritized 30-day fix roadmap",
          "Running a monthly personal review: 1 skill gained, 1 bottleneck habit & 1 focus for next month",
          "Turning every operational mistake into an updated checklist step so it never happens twice"
        ]
      },
      {
        "nameId": "Simulasi Wawancara, Debat Cepat & Pengambilan Keputusan",
        "nameEn": "Simulated Interviews, Rapid Debates & Decision Drills",
        "topicsId": [
          "Memilih antara menghentikan crane karena angin mulai kencang vs desakan mandor menyelesaikan 1 angkatan terakhir",
          "Menangani anggota tim terbaik yang kinerjanya sangat cepat namun sering mengabaikan pemakaian APD",
          "Membagi anggaran terbatas antara memperbarui alat pelindung diri vs meng-upgrade komputer administrasi",
          "Menghadapi klien yang meminta kita menandatangani berita acara selesai padahal 1 uji fungsi belum dilakukan",
          "Menentukan siapa yang harus dikirim mewakili tim ke rapat darurat direksi dalam waktu 10 menit",
          "Menangani kebocoran data internal akibat kelalaian rekan kerja yang tidak sengaja mengunggah file ke publik",
          "Memilih antara merilis aplikasi tepat waktu dengan 1 bug tampilan kecil vs menunda rilis selama 3 hari",
          "Menengahi konflik jadwal pemakaian alat berat tunggal yang dibutuhkan bersamaan oleh 2 divisi",
          "Merespons rumor pemotongan anggaran yang membuat suasana kerja tim menjadi resah dan tidak fokus",
          "Menyusun prioritas 3 langkah pertama dalam 5 menit setelah menerima laporan insiden di lapangan"
        ],
        "topicsEn": [
          "Halting a crane lift due to rising wind vs pressure to finish one last lift",
          "Coaching a top-performing technician who repeatedly skips wearing PPE",
          "Allocating tight budget between upgrading field PPE vs office computers",
          "Refusing a client’s request to sign off on a system before the final safety test",
          "Selecting and briefing a teammate in 10 minutes for an urgent executive call",
          "Containing an accidental internal file leak caused by a well-meaning colleague",
          "Shipping an app on schedule with a minor UI glitch vs delaying launch 3 days",
          "Resolving a scheduling clash when two divisions need the same crane at once",
          "Addressing team anxiety calmly when budget-cut rumors spread in the office",
          "Setting your first 3 actions in the first 5 minutes after a site incident call"
        ]
      }
    ]
  }
];

// Penyelaras Otomatis Topik per Game (Memastikan seluruh 1.008 topik di 102 subkategori 100% selaras dengan mekanisme spesifik tiap game!)
function adaptTopicToGameMechanic(mod, rawTopic, idx, isEn) {
  if (!mod || !rawTopic) return rawTopic;
  // Jika topik sudah punya awalan khas modul, kembalikan langsung
  const v = idx % 3;
  switch (mod.id) {
    case 'memory-span':
      if (isEn) {
        const p = [
          'Memory Sequence (Numbers, Codes & Key Terms): ',
          'Order & Detail Recall Matrix: ',
          'Working Memory Checklist Sequence: ',
        ];
        return rawTopic.startsWith('Memory') ? rawTopic : p[v] + rawTopic;
      }
      return rawTopic.startsWith('Deretan') || rawTopic.startsWith('Urutan')
        ? rawTopic
        : [
            'Deretan Memori (Angka, Kode & Istilah Kunci): ',
            'Urutan Checklist & Detail Presisi: ',
            'Matriks Ingatan Urutan Item: ',
          ][v] + rawTopic;

    case 'story-chain-memory':
      if (isEn) {
        return [
          'Story Chain (Link Method Sequence): ',
          'Cause-and-Effect Narrative Memory: ',
          'Sequential Keyword Storytelling: ',
        ][v] + rawTopic;
      }
      return [
        'Rantai Cerita Berurutan (Story Chaining): ',
        'Memori Sebab-Akibat & Paragraf Utuh: ',
        'Rangkai Kata Kunci Jadi Cerita: ',
      ][v] + rawTopic;

    case 'story-echo-retell':
      if (isEn) {
        return [
          '3× Story Echo & Free Retell: ',
          'Auditory Story Sequence & Retelling: ',
          'Listen 3× & Retell in Your Own Words: ',
        ][v] + rawTopic;
      }
      return [
        'Cerita Utuh 3× & Ceritakan Ulang: ',
        'Simak Alur Cerita 3× (Free Retell): ',
        'Rekam Jejak Cerita Sebab-Akibat 3×: ',
      ][v] + rawTopic;

    case 'active-recall':
      if (isEn) {
        return [
          'Active Recall Reading (Mechanism, Data & Core Concepts): ',
          'Deep Comprehension & Closed-Book Recall: ',
          'Cause-and-Effect Reading Passage: ',
        ][v] + rawTopic;
      }
      return [
        'Bacaan Active Recall (Mekanisme, Data & Konsep Inti): ',
        'Uji Ingatan Tutup-Teks & Sebab-Akibat: ',
        'Paragraf Fakta & Prinsip Kerja: ',
      ][v] + rawTopic;

    case 'listening-practice':
      if (isEn) {
        return [
          'Audio Briefing & Explicit Fact Verification: ',
          'Spoken Monologue (Numbers, Units & Speaker Corrections): ',
          'Listening Accuracy Drill: ',
        ][v] + rawTopic;
      }
      return [
        'Briefing Lisan & Verifikasi Fakta Audio: ',
        'Monolog Audio (Angka, Satuan & Ralat Informasi): ',
        'Simulasi Mendengarkan Detail Eksplisit: ',
      ][v] + rawTopic;

    case 'recall-percakapan':
      if (isEn) {
        return [
          '2-Person Dialogue Recall (Plan Changes & Task Split): ',
          'Two-Character Conversation & Final Agreement: ',
          'Dialogue Fidelity Check: ',
        ][v] + rawTopic;
      }
      return [
        'Dialog 2 Orang (Perubahan Rencana & Pembagian Tugas): ',
        'Percakapan 2 Tokoh & Kesepakatan Akhir: ',
        'Simulasi Recall Obrolan 2 Arah: ',
      ][v] + rawTopic;

    case 'structured-speaking':
      if (isEn) {
        return [
          'Structured Speaking (P-A-C / P-P-A-K Framework): ',
          'Organize Point → Explanation → Example → Conclusion on: ',
          'Anti-Rambling Structured Explanation: ',
        ][v] + rawTopic;
      }
      return [
        'Bicara Runtut (Kerangka P-A-C / P-P-A-K): ',
        'Susun Poin → Penjelasan → Contoh → Kesimpulan: ',
        'Penjelasan Terstruktur Anti Melompat-lompat: ',
      ][v] + rawTopic;

    case 'conversation-initiation':
      if (isEn) {
        return [
          'Conversation Opener / Joining In Scenario: ',
          'Break the Ice & Start Small Talk on: ',
          'Natural Quick-Entry Social Scenario: ',
        ][v] + rawTopic;
      }
      return [
        'Situasi Buka Obrolan / Nimbrung Natural: ',
        'Latihan Menyapa & Masuk ke Obrolan Seputar: ',
        'Skenario Pembuka Percakapan Kontekstual: ',
      ][v] + rawTopic;

    case 'conversation-continuation':
      if (isEn) {
        return [
          'Catch Keyword + Respond + Follow-Up Question on: ',
          'Keep the Chat Flowing (Reflective Response + Self-Disclosure): ',
          'Conversation Chain & Topic Expansion on: ',
        ][v] + rawTopic;
      }
      return [
        'Tangkap Kata Kunci + Tanggapi + Tanya Balik Seputar: ',
        'Sambung Obrolan (Reflective Response & Self-Disclosure): ',
        'Pengembangan Topik & Rantai Percakapan: ',
      ][v] + rawTopic;

    case 'speaking-simulation':
      if (isEn) {
        return [
          '2-Way Live Sparring Dialogue (3-Turn Simulation): ',
          'Interactive Back-and-Forth Chat on: ',
          'Real-Time Speaking Sparring Scenario: ',
        ][v] + rawTopic;
      }
      return [
        'Simulasi Ngobrol 2 Arah (Sparring Bolak-Balik): ',
        'Obrolan Interaktif 2 Arah Membahas: ',
        'Latihan Respons, Ekspansi & Engagement Seputar: ',
      ][v] + rawTopic;

    case 'tactful-negotiation':
      if (isEn) {
        return [
          'Tactful Reframing & Diplomacy Drill on: ',
          'Win-Win Objection & Budget Negotiation for: ',
          'De-escalation & Empathic Framing in: ',
        ][v] + rawTopic;
      }
      return [
        'Reframing Kalimat Halus & Diplomasi Fakta Seputar: ',
        'Negosiasi Keberatan & Penyesuaian Budget pada Kasus: ',
        'Kontrol Emosi & Solusi Win-Win untuk Situasi: ',
      ][v] + rawTopic;

    case 'pause-check-speak':
      if (isEn) {
        return [
          '2-Second Pause & Slip-Free Precision Drill on: ',
          'Unambiguous Time, Direction & Number Speaking for: ',
          'Clear Spontaneous Response Under Pressure in: ',
        ][v] + rawTopic;
      }
      return [
        'Latihan Rem 2 Detik & Kalimat Eksplisit Seputar: ',
        'Presisi Waktu, Arah & Angka Anti-Selip pada Situasi: ',
        'Komunikasi Spontan Jelas Tanpa Ambigu untuk: ',
      ][v] + rawTopic;

    case 'fact-check-speaking':
      if (isEn) {
        return [
          'Honest Boundary & Anti-Overclaim Speaking on: ',
          'Zero-Fabrication Spontaneous Q&A Drill for: ',
          'Confident Fact-Checked Communication in: ',
        ][v] + rawTopic;
      }
      return [
        'Latihan Jujur Spontan & Batas Fakta Seputar: ',
        'Tanya-Jawab Cepat Anti-Mengarang & Anti-Overclaim untuk: ',
        'Komunikasi Berintegritas & Percaya Diri dalam: ',
      ][v] + rawTopic;

    case 'feynman-technique':
      if (isEn) {
        return [
          '5-Pillar Feynman Deconstruction (Jargon-Free + Analogy): ',
          'Explain Like I’m 12 (Mechanism, Analogy & Limits): ',
          'Deep Concept Mastery & Socratic Test on: ',
        ][v] + rawTopic;
      }
      return [
        'Dekonstruksi 5 Pilar Feynman (Bebas Jargon + Analogi): ',
        'Jelaskan Mekanisme Dasar, Analogi & Batasan: ',
        'Bedah Konsep Jernih (Metode Feynman): ',
      ][v] + rawTopic;

    case 'critical-thinking':
      if (isEn) {
        return [
          'Critical Audit, Hidden Assumptions & Fallacy Hunt: ',
          'Socratic Debate & Two-Sided Steelmanning on: ',
          'Dissect Logical Flaws & Cognitive Biases in: ',
        ][v] + rawTopic;
      }
      return [
        'Audit Kritis, Asumsi Tersembunyi & Deteksi Fallacy: ',
        'Debat Socratic & Steelmanning 2 Kubu pada Isu: ',
        'Bedah Ketajaman Logika & Bias Kognitif: ',
      ][v] + rawTopic;

    case 'mental-agility':
      if (isEn) {
        return [
          'Mental Math Blitz, Ratios & Fast Calculation on: ',
          'Quantitative Estimation & Number Logic Puzzle: ',
          'Head-Calculation Shortcut Drill in Context of: ',
        ][v] + rawTopic;
      }
      return [
        'Hitung Cepat Mental, Persentase & Rasio Angka: ',
        'Kalkulasi Kilat di Luar Kepala & Pola Logika: ',
        'Simulasi Hitungan Kuantitatif pada Konteks: ',
      ][v] + rawTopic;

    case 'problem-solving':
      if (isEn) {
        return [
          'First-Principles Case Study + Sudden Plot Twist: ',
          'Root-Cause Diagnosis (5-Whys) & Crisis Adaptation: ',
          'Resource-Constrained Problem Solving on: ',
        ][v] + rawTopic;
      }
      return [
        'Studi Kasus First-Principles + Plot Twist Mendadak: ',
        'Bedah Akar Masalah (5-Whys) & Solusi Kontingensi: ',
        'Pemecahan Krisis Lapangan & Kendala Nyata: ',
      ][v] + rawTopic;

    case 'grammar-speaking':
      if (isEn) {
        return [
          'Grammar Pattern in Action + 1-on-1 Speaking Drill: ',
          'Sentence Structure Mastery & Spoken Q&A on: ',
          'Applied English Grammar & Correction Drill: ',
        ][v] + rawTopic;
      }
      return [
        'Pola Kalimat Grammar & Latihan Tanya-Jawab Speaking: ',
        'Grammar in Action (5 Contoh Natural + Speaking Drill): ',
        'Latihan Struktur Kalimat Bahasa Inggris Konteks: ',
      ][v] + rawTopic;

    case 'roleplay-mastery':
      if (isEn) {
        return [
          'Immersive Character Roleplay (In-Character + Coach Feedback): ',
          'Real-World Roleplay Simulation on: ',
          'Interactive Scenario Acting & Expression Upgrade: ',
        ][v] + rawTopic;
      }
      return [
        'Roleplay Karakter Imersif (Dialog + Umpan Balik Coach): ',
        'Simulasi Bermain Peran Situasi Nyata: ',
        'Akting Interaktif & Pemolesan Ekspresi pada Skenario: ',
      ][v] + rawTopic;

    case 'active-vocabulary':
      if (isEn) {
        return [
          'Active Vocabulary, Phrasal Verbs & Contextual Story: ',
          'Collocations Mastery & Sentence Production on: ',
          'Target Words Extraction & Story Weaver: ',
        ][v] + rawTopic;
      }
      return [
        'Kosakata Aktif, Phrasal Verbs & Cerita Kontekstual: ',
        'Penguasaan Collocations & Latihan Rangkai Kalimat: ',
        'Ekstraksi Kata Target & Story Weaver Bertema: ',
      ][v] + rawTopic;

    case 'impromptu-speaking':
      if (isEn) {
        return [
          '60-Second Impromptu PREP Pitch (Point-Reason-Example-Point): ',
          '1-Minute Rapid Opinion Pitch & Surprise Q&A on: ',
          'Spontaneous Executive Pitch Challenge: ',
        ][v] + rawTopic;
      }
      return [
        'Tantangan Pitch 1 Menit (Point–Reason–Example–Point): ',
        'Bicara Dadakan 60 Detik (PREP) + Pertanyaan Uji: ',
        'Opini Kilat Terstruktur (PREP Framework): ',
      ][v] + rawTopic;

    case 'atomic-fact-extraction':
      if (isEn) {
        return [
          'Source Text for 100% Atomic Fact Extraction (No Quotes): ',
          'Exhaustive Factual Breakdown (Numbers, Units & Conditions): ',
          'Zero-Omission Atomic Fact Audit on: ',
        ][v] + rawTopic;
      }
      return [
        'Teks Sumber Ekstraksi Fakta Atomic (100% Detail Tanpa Kutipan): ',
        'Bedah Tuntas Fakta, Angka, Satuan & Syarat pada: ',
        'Audit Kelengkapan Informasi Eksplisit: ',
      ][v] + rawTopic;

    case 'evidence-quote-extraction':
      if (isEn) {
        return [
          'Source Text Analysis with Verbatim Evidence Quotes ("..."): ',
          'Claim-and-Exact-Quote Verification Audit on: ',
          'Document Breakdown + Mandatory Direct Citations: ',
        ][v] + rawTopic;
      }
      return [
        'Analisis Teks & Bukti Kutipan Eksplisit ("...") pada: ',
        'Bedah Poin Dokumen + Wajib Kutipan Asli Sumber: ',
        'Audit Klaim Berbasis Bukti Kalimat Persis ("..."): ',
      ][v] + rawTopic;

    case 'modular-transcript-reconstruction':
      if (isEn) {
        return [
          'Long Transcript for 5-Pillar Modular Knowledge Reconstruction: ',
          'Exhaustive 5-Pillar Module Breakdown (No Shallow Summary): ',
          'Full-Fidelity Transcript Reconstruction on: ',
        ][v] + rawTopic;
      }
      return [
        'Transkrip Mendalam untuk Rekonstruksi Modul 5 Pilar: ',
        'Bedah Utuh 5 Pilar Pengetahuan (Tanpa Rangkuman Dangkal): ',
        'Rekonstruksi Terstruktur Materi/Transkrip: ',
      ][v] + rawTopic;

    default:
      return rawTopic;
  }
}

function getTopicsForModuleByCategory(mod, lang = 'id') {
  const isEn = lang === 'en';
  const result = [];

  // 1. Kategori Khusus Modul (3 Subkategori Unik × 6 Topik = 18 Topik Spesifik per Game)
  const exclusiveSubs = MODULE_EXCLUSIVE_SUBCATEGORIES[mod.id];
  if (exclusiveSubs && exclusiveSubs.length) {
    result.push({
      id: 'module-special',
      icon: '🎯',
      label: isEn ? 'Top Picks for This Game' : 'Rekomendasi Khusus Modul Ini',
      desc: isEn
        ? `18 curated scenarios & topics across 3 subcategories tailored for ${mod.title}`
        : `18 skenario & topik kurasi dalam 3 subkategori yang dirancang khusus untuk ${mod.title}`,
      subcategories: exclusiveSubs.map((sub) => ({
        name: isEn ? sub.nameEn : sub.nameId,
        topics: isEn ? sub.topicsEn : sub.topicsId,
      })),
    });
  } else {
    result.push({
      id: 'module-special',
      icon: '🎯',
      label: isEn ? 'Top Picks for This Game' : 'Rekomendasi Khusus Modul Ini',
      desc: isEn
        ? `Curated scenarios & topics tailored for ${mod.title}`
        : `Skenario & topik kurasi yang dirancang khusus untuk ${mod.title}`,
      subcategories: [
        {
          name: isEn ? `${mod.title} — Featured Topics` : `Topik Pilihan ${mod.title}`,
          topics: mod.suggestions || [],
        },
      ],
    });
  }

  // 2. 9 Kategori Tematik × 11 Subkategori = 99 Subkategori Tematik (Total 102 Subkategori & 1.008 Topik per Game!)
  // Seluruh topik otomatis diselaraskan (adapted) dengan mekanisme unik dari game yang sedang dibuka.
  const orderedCats = [...CURATED_TOPIC_CATEGORIES.slice(1)];
  if (mod.category === 'language') {
    orderedCats.sort((a, b) => (a.id === 'english-global' || a.id === 'social-daily' ? -1 : b.id === 'english-global' ? 1 : 0));
  } else if (mod.category === 'social') {
    orderedCats.sort((a, b) => (a.id === 'social-daily' || a.id === 'work-hse' ? -1 : b.id === 'social-daily' ? 1 : 0));
  } else if (mod.id === 'mental-agility') {
    orderedCats.sort((a, b) => (a.id === 'finance-logic' ? -1 : b.id === 'finance-logic' ? 1 : 0));
  } else if (mod.category === 'analysis' || mod.id === 'active-recall') {
    orderedCats.sort((a, b) => (a.id === 'analysis-cases' || a.id === 'brain-science' ? -1 : b.id === 'analysis-cases' ? 1 : 0));
  }

  orderedCats.forEach((cat) => {
    result.push({
      id: cat.id,
      icon: cat.icon,
      label: isEn ? cat.labelEn : cat.labelId,
      desc: isEn ? cat.descEn : cat.descId,
      subcategories: (cat.subcategories || []).map((sub) => {
        const rawList = isEn ? sub.topicsEn : sub.topicsId;
        return {
          name: `${isEn ? sub.nameEn : sub.nameId} (${mod.title})`,
          topics: rawList.map((t, idx) => adaptTopicToGameMechanic(mod, t, idx, isEn)),
        };
      }),
    });
  });

  return result;
}

function generateTopicPoolForModule(mod, lang = 'id') {
  if (!mod) return [];
  const categories = getTopicsForModuleByCategory(mod, lang);
  const flat = [];
  const seen = new Set();
  categories.forEach((cat) => {
    cat.subcategories.forEach((sub) => {
      sub.topics.forEach((t) => {
        if (t && !seen.has(t)) {
          seen.add(t);
          flat.push({
            text: t,
            categoryId: cat.id,
            categoryLabel: `${cat.icon} ${cat.label}`,
            subcategoryName: sub.name,
          });
        }
      });
    });
  });
  return flat;
}

// ============================================================================
// BUILT-IN INTERACTIVE WEB LAB DATASETS (Untuk Seluruh 19 Modul, ID & EN)
// ============================================================================

// --- DATASET LAB 1 & 2: ACTIVE RECALL PASSAGES (Low / Medium / Hard, ID & EN) ---
const RECALL_PASSAGES = {
  Low: [
    {
      lang: 'id',
      title: 'Efek Testing (Active Recall) pada Jaringan Saraf Otak',
      text: 'Membaca ulang catatan berkali-kali sering memberikan ilusi bahwa kita sudah hafal, padahal otak hanya mengenali teksnya secara pasif. Sebaliknya, ketika kita menutup buku dan memaksa otak mengingat informasi dari nol, jalur saraf (sinapsis) yang menyimpan memori tersebut diperkuat secara fisik. Proses tarik-paksa memori inilah yang disebut Active Recall dan terbukti meningkatkan daya ingat jangka panjang hingga dua kali lipat dibanding sekadar membaca ulang.',
      concepts: [
        'Membaca ulang hanya pengenalan pasif / memberi ilusi hafal',
        'Menutup buku memaksa otak menarik memori dari nol',
        'Memperkuat jalur saraf (sinapsis) secara fisik',
        'Meningkatkan daya ingat jangka panjang hingga 2x lipat',
      ],
      keywords: ['ilusi', 'pasif', 'tutup', 'paksa', 'saraf', 'sinapsis', 'jangka panjang', 'dua kali', '2x'],
    },
    {
      lang: 'id',
      title: 'Mengapa Helm Keselamatan (Safety Helmet) Memiliki Masa Kedaluwarsa',
      text: 'Banyak pekerja mengira safety helmet bisa dipakai selamanya selama tidak pecah atau retak. Padahal, bahan plastik polietilena pada helm yang terus-menerus terpapar sinar ultraviolet matahari dan keringat akan mengalami kerapuhan mikroskopis setelah tiga hingga lima tahun pemakaian. Jika helm yang sudah getas ini tertimpa benda keras di proyek, cangkangnya dapat langsung hancur tanpa mampu meredam benturan ke kepala pekerja.',
      concepts: [
        'Helm keselamatan tidak bisa dipakai selamanya meski tampak utuh',
        'Paparan sinar UV matahari & keringat membuat plastik polietilena rapuh',
        'Batas usia pakai efektif berkisar 3 hingga 5 tahun',
        'Helm getas gagal meredam benturan dan membahayakan kepala pekerja',
      ],
      keywords: ['polietilena', 'plastik', 'ultraviolet', 'uv', 'matahari', 'keringat', 'tiga', 'lima', '3', '5', 'benturan', 'rapuh'],
    },
    {
      lang: 'en',
      title: 'How the Brain Consolidates Memory During Deep Sleep',
      text: 'While you are awake, your brain collects thousands of new pieces of information in a temporary storage area called the hippocampus. When you enter deep sleep at night, the brain replays these memories at high speed and transfers the important ones to the neocortex for permanent storage. Skipping deep sleep interrupts this transfer process, which is why studying all night without sleeping makes it much harder to recall facts the next morning.',
      concepts: [
        'Hippocampus stores temporary memories while awake',
        'Deep sleep replays and transfers memories at high speed',
        'Neocortex holds permanent long-term storage',
        'Lack of sleep blocks memory transfer to the neocortex',
      ],
      keywords: ['hippocampus', 'temporary', 'deep sleep', 'replay', 'transfer', 'neocortex', 'permanent', 'morning'],
    },
  ],
  Medium: [
    {
      lang: 'id',
      title: 'Hukum Parkinson dan Mekanisme Fokus Timeboxing',
      text: 'Hukum Parkinson menyatakan bahwa pekerjaan akan selalu mengembang untuk menghabiskan seluruh waktu yang disediakan untuk menyelesaikannya. Jika kita memberi waktu satu minggu untuk tugas yang sebenarnya bisa selesai dalam dua jam, otak akan cenderung menunda-nunda, memperumit detail kecil, dan kehilangan urgensi. Dengan menetapkan batas waktu (timeboxing) yang ketat namun realistis, otak dipaksa menyaring gangguan, memprioritaskan langkah inti, dan masuk ke kondisi fokus tinggi (flow state) jauh lebih cepat.',
      concepts: [
        'Pekerjaan mengembang sesuai waktu yang tersedia (Hukum Parkinson)',
        'Waktu terlalu longgar memicu penundaan & memperumit hal kecil',
        'Batas waktu ketat (timeboxing) memaksa otak menyaring gangguan',
        'Memprioritaskan langkah inti & memicu fokus tinggi (flow state)',
      ],
      keywords: ['parkinson', 'mengembang', 'waktu', 'tunda', 'timeboxing', 'batas', 'prioritas', 'fokus', 'flow'],
    },
    {
      lang: 'id',
      title: 'Model Keju Swiss (Swiss Cheese Model) dalam Keselamatan Sistem',
      text: 'Dalam manajemen keselamatan industri, kecelakaan besar hampir tidak pernah disebabkan oleh satu kesalahan tunggal, melainkan oleh kegagalan berlapis yang dijelaskan melalui Swiss Cheese Model oleh James Reason. Setiap lapisan pertahanan keselamatan—mulai dari desain alat, prosedur SOP, pelatihan, hingga penggunaan APD—ibarat selembar keju Swiss yang memiliki celah kelemahan masing-masing. Kecelakaan fatal baru terjadi ketika celah-celah kelemahan di seluruh lapisan tersebut kebetulan sejajar pada waktu yang bersamaan, sehingga bahaya menembus tanpa penghalang.',
      concepts: [
        'Kecelakaan besar terjadi akibat kegagalan berlapis, bukan satu kesalahan tunggal',
        'Swiss Cheese Model diperkenalkan oleh James Reason',
        'Setiap lapis pertahanan (desain, SOP, pelatihan, APD) memiliki celah kelemahan',
        'Kecelakaan terjadi saat seluruh celah kelemahan sejajar pada waktu bersamaan',
      ],
      keywords: ['swiss cheese', 'reason', 'lapisan', 'pertahanan', 'sop', 'apd', 'celah', 'sejajar', 'kecelakaan'],
    },
    {
      lang: 'en',
      title: 'Cognitive Load Theory and the Four-Chunk Bottleneck',
      text: 'Human working memory has a strict bottleneck: it can only hold and process around four chunks of new information at the same time. When a learner tries to multitask or study complex material with phone notifications, extraneous cognitive load fills up this limited capacity. By breaking complex topics into smaller chunks and mastering fundamentals until they become automatic schemas, the brain frees up working memory to solve higher-level problems effortlessly.',
      concepts: [
        'Working memory bottleneck holds only ~4 chunks at once',
        'Multitasking and notifications create extraneous cognitive load',
        'Breaking topics into smaller chunks aids processing',
        'Automatic schemas free up working memory for complex problem-solving',
      ],
      keywords: ['working memory', 'four', '4', 'chunks', 'multitask', 'extraneous', 'load', 'automatic', 'schema'],
    },
  ],
  Hard: [
    {
      lang: 'id',
      title: 'Mekanisme Mielinisasi dan Penguasaan Skill Tingkat Tinggi',
      text: 'Setiap kali seseorang berlatih suatu keterampilan pada batas kemampuannya (deliberate practice) dan segera memperbaiki kesalahannya, sel glial di otak yang disebut oligodendrosit membungkus akson saraf dengan lapisan isolator bernama mielin. Lapisan mielin yang semakin tebal ini dapat meningkatkan kecepatan transmisi sinyal listrik antar-neuron hingga seratus kali lipat sekaligus mencegah kebocoran impuls saraf. Namun, mielin bersifat buta karena tidak membedakan antara pola yang benar dan salah; berlatih secara asal-asalan tanpa umpan balik korektif justru akan mengunci kebiasaan salah tersebut ke dalam sirkuit saraf permanen.',
      concepts: [
        'Deliberate practice + koreksi kesalahan memicu pembentukan mielin',
        'Sel glial oligodendrosit membungkus akson saraf dengan isolator mielin',
        'Kecepatan sinyal listrik naik hingga 100x lipat & mencegah kebocoran impuls',
        'Mielin tidak membedakan benar/salah: latihan tanpa koreksi mengunci kebiasaan salah secara permanen',
      ],
      keywords: ['deliberate', 'koreksi', 'oligodendrosit', 'akson', 'mielin', 'seratus', '100', 'listrik', 'permanen'],
    },
    {
      lang: 'en',
      title: 'Myelination and the Neurobiology of Deliberate Practice',
      text: 'Whenever an individual engages in deliberate practice at the edge of their current ability and immediately corrects errors, specialized glial cells called oligodendrocytes wrap neural axons in an insulating lipid layer known as myelin. Thickening this myelin sheath increases electrical signal velocity between neurons by up to one hundredfold while preventing signal leakage across pathways. Crucially, myelination is indiscriminate—practicing carelessly without corrective feedback physically insulates and locks flawed habits into permanent neural circuitry.',
      concepts: [
        'Deliberate practice with immediate error correction triggers myelination',
        'Oligodendrocytes wrap neural axons in insulating myelin layers',
        'Signal velocity increases up to 100x and prevents electrical leakage',
        'Myelination is indiscriminate: careless practice locks flawed habits permanently',
      ],
      keywords: ['deliberate', 'oligodendrocytes', 'axons', 'myelin', 'hundred', '100', 'velocity', 'leakage', 'permanent', 'feedback'],
    },
  ],
};

// --- DATASET LAB 3A: LISTENING MONOLOGUE SCRIPTS (Low / Medium / Hard, ID & EN) ---
const LISTENING_SCRIPTS = {
  Low: [
    {
      lang: 'id-ID',
      title: 'Pengumuman Perubahan Rapat Tim Produk',
      script:
        'Halo semuanya, rapat mingguan tim produk hari Kamis ini dipindahkan dari ruang lantai dua ke ruang rapat B di lantai empat karena ada perbaikan AC. Jam mulainya juga dimajukan tiga puluh menit menjadi pukul sembilan tiga puluh pagi. Jangan lupa membawa laporan progres masing-masing.',
      facts: [
        'Rapat pindah dari lantai 2 ke Ruang B lantai 4 (karena perbaikan AC)',
        'Waktu maju 30 menit menjadi pukul 09.30 pagi',
        'Peserta wajib membawa laporan progres masing-masing',
      ],
      keywords: ['lantai empat', 'lantai 4', 'ruang b', 'ac', '9.30', 'sembilan tiga puluh', 'maju', 'laporan'],
    },
    {
      lang: 'id-ID',
      title: 'Briefing Pagi Penggunaan Jalur Pejalan Kaki Gudang',
      script:
        'Selamat pagi rekan-rekan lapangan. Mulai hari Selasa ini, jalur pejalan kaki di sisi timur gudang ditutup sementara selama tiga hari karena ada pengecatan ulang garis pembatas forklift. Seluruh pekerja wajib melewati pintu barat dan mengenakan rompi reflektif warna oranye saat memasuki area bongkar muat.',
      facts: [
        'Jalur timur gudang ditutup selama 3 hari mulai Selasa (karena pengecatan garis forklift)',
        'Pekerja wajib lewat pintu barat',
        'Wajib memakai rompi reflektif warna oranye di area bongkar muat',
      ],
      keywords: ['selasa', 'timur', 'tiga hari', '3 hari', 'forklift', 'barat', 'rompi', 'oranye'],
    },
    {
      lang: 'en-US',
      title: 'Community Garden Workshop Update',
      script:
        'Hi everyone! Starting this Saturday, our morning gardening workshop will begin at eight A.M. instead of ten A.M. to avoid the midday heat. We will meet near the north greenhouse entrance, and free gloves plus tomato seedlings will be provided for the first twenty participants.',
      facts: [
        'Starts this Saturday at 8:00 AM (moved from 10:00 AM to avoid heat)',
        'Meeting point is near the north greenhouse entrance',
        'Free gloves and tomato seedlings for the first 20 participants',
      ],
      keywords: ['saturday', '8', 'eight', 'north', 'greenhouse', 'gloves', 'tomato', 'twenty', '20'],
    },
  ],
  Medium: [
    {
      lang: 'id-ID',
      title: 'Ringkasan Eksperimen Fokus Pagi Pekerja Kreatif',
      script:
        'Sebuah studi produktivitas terhadap tiga ratus pekerja kreatif menemukan bahwa mereka yang menunda membuka pesan singkat dan media sosial selama enam puluh menit pertama setelah bangun tidur mampu menyelesaikan tugas prioritas empat puluh persen lebih cepat. Selain itu, tingkat kelelahan mental mereka di sore hari turun drastis karena otak tidak langsung dibanjiri dopamin instan di pagi hari.',
      facts: [
        'Studi melibatkan 300 pekerja kreatif yang menunda cek pesan/medsos 60 menit pertama pagi hari',
        'Tugas prioritas selesai 40% lebih cepat',
        'Kelelahan mental sore hari turun karena terhindar dari banjir dopamin instan pagi hari',
      ],
      keywords: ['300', 'tiga ratus', '60', 'enam puluh', '40%', 'empat puluh', 'kelelahan', 'dopamin'],
    },
    {
      lang: 'en-US',
      title: 'Safety Inspection Report on Warehouse Ventilation',
      script:
        'During yesterday’s safety audit in Sector Three, sensors recorded carbon dioxide levels reaching twelve hundred parts per million between two P.M. and four P.M. because two exhaust fans were running at half capacity. Maintenance must replace the fan belts by Wednesday noon, and supervisors should schedule a ten-minute fresh air break every two hours until repairs are verified.',
      facts: [
        'Sector 3 CO2 levels hit 1,200 ppm between 2 PM and 4 PM due to 2 exhaust fans at half capacity',
        'Maintenance must replace fan belts by Wednesday noon',
        'Supervisors must give a 10-minute fresh air break every 2 hours until fixed',
      ],
      keywords: ['sector three', 'sector 3', '1200', 'twelve hundred', 'exhaust', 'wednesday', 'ten-minute', '10', 'two hours'],
    },
  ],
  Hard: [
    {
      lang: 'id-ID',
      title: 'Briefing Darurat Peluncuran Aplikasi v2.4 (Dengan Ralat Informasi)',
      script:
        'Perhatian untuk tim engineering dan QA: rilis aplikasi versi dua titik empat awalnya dijadwalkan mundur ke hari Kamis, namun barusan diralat menjadi hari Jumat pukul dua dini hari karena ditemukan kebocoran memori pada modul sinkronisasi offline di perangkat dengan RAM di bawah empat gigabyte. Tim backend wajib menyelesaikan patch kompresi data maksimal hari Rabu pukul lima sore, diikuti pengujian regresi selama dua puluh empat jam penuh, kecuali untuk modul pembayaran yang sudah lulus audit kemarin.',
      facts: [
        'Rilis v2.4 final ditetapkan hari Jumat pukul 02.00 dini hari (bukan Kamis)',
        'Penyebab: memory leak modul sinkronisasi offline pada perangkat RAM < 4 GB',
        'Deadline patch backend Rabu 17.00 + wajib uji regresi 24 jam penuh',
        'Pengecualian: modul pembayaran dikecualikan karena sudah lulus audit kemarin',
      ],
      keywords: ['jumat', 'dua', '2.4', 'memori', 'offline', '4', 'empat', 'rabu', 'regresi', '24', 'pembayaran'],
    },
    {
      lang: 'en-US',
      title: 'Emergency Server Migration Briefing (With Mid-Speech Correction)',
      script:
        'Attention infrastructure team: the database migration to the Tokyo cluster was initially set for ninety minutes tonight, correction, it will now require two and a half hours starting at one A.M. UTC because the backup verification checksum failed on shard four. Read-only mode will remain active for all free-tier users during the window, whereas enterprise accounts will automatically fail over to the Singapore replica with zero downtime.',
      facts: [
        'Database migration to Tokyo cluster takes 2.5 hours (corrected from 90 minutes) starting at 1:00 AM UTC',
        'Cause: backup verification checksum failed on shard 4',
        'Free-tier users stay in read-only mode; enterprise accounts fail over to Singapore replica with zero downtime',
      ],
      keywords: ['tokyo', 'two and a half', '2.5', 'one a.m', '1 a.m', 'shard four', 'shard 4', 'read-only', 'singapore', 'enterprise'],
    },
  ],
};

// --- DATASET LAB 3B: DIALOGUE RECALL SCRIPTS (Low / Medium / Hard, ID & EN, Male + Female Speakers) ---
const DIALOGUE_SCRIPTS = {
  Low: [
    {
      lang: 'id-ID',
      title: 'Perubahan Rencana Ketemuan di Kafe',
      lines: [
        { speaker: 'Rina', gender: 'F', text: 'Halo Dimas, jadi ketemu jam tiga sore ini di Kafe Kopi Senja dekat stasiun?' },
        { speaker: 'Dimas', gender: 'M', text: 'Wah Rina, kebetulan Kafe Kopi Senja lagi tutup renovasi hari ini. Gimana kalau kita geser ke Perpustakaan Kota di seberangnya?' },
        { speaker: 'Rina', gender: 'F', text: 'Boleh banget! Tapi aku baru bisa sampai jam empat sore karena harus ambil laptop di kantor dulu.' },
        { speaker: 'Dimas', gender: 'M', text: 'Oke siap, aku tunggu di lantai dua dekat meja jendela jam empat sore ya.' },
      ],
      summaryPoints: [
        'Batal di Kafe Kopi Senja karena tutup renovasi',
        'Pindah lokasi ke Perpustakaan Kota (lantai 2 dekat meja jendela)',
        'Waktu mundur dari jam 15.00 ke jam 16.00 karena Rina ambil laptop di kantor dulu',
      ],
      keywords: ['renovasi', 'tutup', 'perpustakaan', 'empat', '4', 'laptop', 'lantai dua', 'jendela'],
    },
    {
      lang: 'en-US',
      title: 'Borrowing Safety Equipment Before Site Visit',
      lines: [
        { speaker: 'Maya', gender: 'F', text: 'Hi Kevin, I am heading to the construction site at ten. Do we have an extra pair of safety glasses in the locker?' },
        { speaker: 'Kevin', gender: 'M', text: 'The locker is empty because the new trainees borrowed them this morning, but there are three new pairs in the supervisor office.' },
        { speaker: 'Maya', gender: 'F', text: 'Great, I will pick one up there and also grab the digital noise meter for the generator check.' },
        { speaker: 'Kevin', gender: 'M', text: 'Make sure to sign the equipment logbook on the desk before you leave.' },
      ],
      summaryPoints: [
        'Maya needs safety glasses for a 10:00 site visit; locker is empty (borrowed by trainees)',
        '3 new pairs are available in the supervisor office',
        'Maya will also take the digital noise meter and must sign the equipment logbook',
      ],
      keywords: ['glasses', 'ten', '10', 'trainees', 'supervisor', 'three', 'noise meter', 'logbook'],
    },
  ],
  Medium: [
    {
      lang: 'id-ID',
      title: 'Koordinasi Inspeksi Perancah (Scaffolding) & Izin Kerja',
      lines: [
        { speaker: 'Budi', gender: 'M', text: 'Siti, tim teknisi listrik minta izin naik ke scaffolding area gedung B jam sembilan pagi ini untuk pasang lampu sorot.' },
        { speaker: 'Siti', gender: 'F', text: 'Tunggu dulu Budi, scaffolding di gedung B belum dipasang label hijau karena semalam terkena hujan deras dan angin kencang.' },
        { speaker: 'Budi', gender: 'M', text: 'Kalau begitu kita panggil inspektur scaffolding sekarang. Kira-kira butuh berapa lama pengecekannya?' },
        { speaker: 'Siti', gender: 'F', text: 'Sekitar empat puluh lima menit. Jadi minta tim listrik kerjakan panel lantai dasar dulu, baru naik ke scaffolding jam sepuluh lewat lima belas.' },
      ],
      summaryPoints: [
        'Tim listrik awalnya ingin naik scaffolding Gedung B jam 09.00 untuk pasang lampu sorot',
        'Dilarang Siti karena belum berlabel hijau pasca hujan deras & angin semalam',
        'Inspeksi butuh 45 menit; tim listrik dialihkan ke panel lantai dasar dan baru naik jam 10.15',
      ],
      keywords: ['listrik', 'scaffolding', 'gedung b', 'hijau', 'hujan', '45', 'empat puluh lima', 'lantai dasar', '10.15', 'sepuluh'],
    },
    {
      lang: 'en-US',
      title: 'Client Project Scope Negotiation',
      lines: [
        { speaker: 'Sarah', gender: 'F', text: 'Hey Alex, the client loved the mobile dashboard prototype, but they want to add an automated PDF export feature before next Friday.' },
        { speaker: 'Alex', gender: 'M', text: 'Adding PDF export in one week is risky if we keep the dark mode redesign in the same sprint.' },
        { speaker: 'Sarah', gender: 'F', text: 'What if we push the dark mode update to next month and allocate two backend developers to help you with the PDF generator?' },
        { speaker: 'Alex', gender: 'M', text: 'That works! If we freeze the design by tomorrow noon, we can deliver the PDF export by Thursday afternoon for testing.' },
      ],
      summaryPoints: [
        'Client requested a new automated PDF export feature before next Friday',
        'Dark mode redesign is postponed to next month to make room',
        '2 backend developers will help; design freeze tomorrow noon, delivery Thursday afternoon',
      ],
      keywords: ['pdf', 'friday', 'dark mode', 'next month', 'two', '2', 'tomorrow', 'thursday'],
    },
  ],
  Hard: [
    {
      lang: 'id-ID',
      title: 'Koordinasi Darurat Lonjakan Peserta Workshop AI',
      lines: [
        { speaker: 'Nadia', gender: 'F', text: 'Fajar, jumlah peserta workshop AI hari Sabtu melonjak dari seratus dua puluh menjadi dua ratus orang, jadi aula kecil tidak muat lagi.' },
        { speaker: 'Fajar', gender: 'M', text: 'Kalau pindah ke Ballroom Utama, biaya sewanya naik tiga juta rupiah, tapi sudah termasuk sistem audio dan dua proyektor besar.' },
        { speaker: 'Nadia', gender: 'F', text: 'Bagus, berarti kita bisa batalkan sewa proyektor eksternal yang harganya satu setengah juta rupiah untuk menghemat selisihnya.' },
        { speaker: 'Fajar', gender: 'M', text: 'Setuju. Tapi katering harus kita konfirmasi ulang paling lambat jam dua siang ini kalau mau tambah delapan puluh porsi makan siang.' },
        { speaker: 'Nadia', gender: 'F', text: 'Oke, kamu urus perpindahan ke Ballroom dan pembatalan proyektor, aku langsung telepon vendor katering sekarang.' },
      ],
      summaryPoints: [
        'Peserta naik dari 120 ke 200 orang, pindah ke Ballroom Utama (biaya naik Rp 3 juta)',
        'Batal sewa proyektor eksternal (hemat Rp 1,5 juta karena Ballroom sudah dapat 2 proyektor & audio)',
        'Tambah 80 porsi katering maksimal jam 14.00 (Nadia telepon katering, Fajar urus Ballroom & batal proyektor)',
      ],
      keywords: ['120', '200', 'dua ratus', 'ballroom', 'tiga juta', 'proyektor', 'satu setengah', 'katering', '80', 'delapan puluh', 'dua siang'],
    },
    {
      lang: 'en-US',
      title: 'Factory Shutdown & Contractor Scheduling Conflict',
      lines: [
        { speaker: 'Nadia', gender: 'F', text: 'David, the turbine overhaul in Plant Two cannot start on Monday at six A.M. because the replacement bearings are stuck at customs until Monday evening.' },
        { speaker: 'David', gender: 'M', text: 'If we delay the shutdown by twenty-four hours to Tuesday at six A.M., we will incur a five thousand dollar standby fee from the crane contractor.' },
        { speaker: 'Nadia', gender: 'F', text: 'Can we reassign that crane crew to lift the cooling tower units in Plant One on Monday instead so we do not waste their day?' },
        { speaker: 'David', gender: 'M', text: 'Yes, provided we get the heavy-lift permit signed by the safety manager before four P.M. today and notify the shift supervisors.' },
        { speaker: 'Nadia', gender: 'F', text: 'Deal. I will get the safety manager’s signature right now while you reroute the crane crew to Plant One for Monday.' },
      ],
      summaryPoints: [
        'Plant 2 turbine overhaul delayed from Monday 6 AM to Tuesday 6 AM (bearings stuck at customs)',
        'To avoid a $5,000 crane standby fee, the crane crew is reassigned to lift cooling tower units in Plant 1 on Monday',
        'Condition: heavy-lift permit must be signed by 4 PM today (Nadia handles permit, David reroutes crane crew & supervisors)',
      ],
      keywords: ['monday', 'tuesday', 'bearings', 'customs', '5000', 'five thousand', 'crane', 'plant one', 'plant 1', 'four p.m', '4 p.m', 'permit'],
    },
  ],
};

// --- DATASET LAB 5: SOCIAL & STRUCTURED SPEAKING LAB (Low / Medium / Hard untuk 4 Modul Social) ---
const SOCIAL_LAB_SCENARIOS = {
  'structured-speaking': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Pola 3 Langkah P-A-C (Pendapat → Alasan → Contoh)',
      prompt: 'Pertanyaan Teman: "Menurut kamu, kenapa sih sekarang banyak orang tertarik belajar AI atau Python?"',
      formula: 'Gunakan Pola 3 Langkah: 1. Pendapat ("Menurut saya...") → 2. Alasan ("Karena...") → 3. Contoh ("Misalnya...")',
      sampleGood:
        'Menurut saya, belajar Python dan AI itu sangat menarik (Pendapat). Karena teknologinya bisa digunakan untuk mempercepat banyak pekerjaan sehari-hari (Alasan). Misalnya untuk analisis data otomatis dan membuat asisten pintar (Contoh).',
      keywords: ['menurut', 'karena', 'sebab', 'misalnya', 'contoh', 'seperti'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Pola 4 Struktur P-P-A-K (Konteks Keselamatan Kerja / HSE)',
      prompt: 'Pertanyaan Rekan Kerja: "Kenapa penggunaan APD seperti safety helmet wajib banget dipakai di area kerja meskipun cuma sebentar?"',
      formula: 'Gunakan Pola P-P-A-K: 1. Poin Utama → 2. Penjelasan → 3. Alasan/Contoh Konkret → 4. Kesimpulan ("Karena itu...")',
      sampleGood:
        'APD penting untuk melindungi pekerja dari bahaya fatal (Poin). APD menjadi lapisan perlindungan terakhir saat pekerja terpapar risiko di lapangan (Penjelasan). Misalnya, safety helmet melindungi kepala jika ada kunci pas atau material jatuh dari atas (Contoh). Karena itu, setiap pekerja wajib memakai APD sesuai potensi bahaya pekerjaannya tanpa kecuali (Kesimpulan).',
      keywords: ['penting', 'wajib', 'melindungi', 'misalnya', 'contoh', 'karena itu', 'jadi', 'kesimpulan', 'apd', 'helm'],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'P-P-A-K Eksekutif + Menjawab Keberatan Lapangan',
      prompt: 'Situasi Rapat: Supervisor mengeluh, "Briefing pagi 10 menit itu bikin kerjaan mulai lebih lambat!" Jelaskan pentingnya briefing pagi dengan struktur P-P-A-K yang tegas namun diplomatis!',
      formula: 'Gunakan P-P-A-K: (Poin) Briefing justru menghemat waktu total → (Penjelasan) Menyamakan persepsi & bahaya harian → (Contoh) Mencegah salah bongkar/kecelakaan yang menghentikan proyek berhari-hari → (Kesimpulan) 10 menit di awal menjamin kelancaran seharian.',
      sampleGood:
        'Menurut saya, briefing pagi 10 menit justru membuat pekerjaan kita selesai lebih cepat dan aman (Poin). Briefing memastikan seluruh anggota tim memahami pembagian tugas dan titik bahaya spesifik hari itu sebelum menyentuh alat (Penjelasan). Misalnya, tanpa koordinasi pagi, miskomunikasi jalur alat berat bisa memicu insiden yang menghentikan proyek selama berhari-hari (Contoh). Jadi, investasi 10 menit di pagi hari adalah kunci agar target harian tercapai tanpa hambatan (Kesimpulan).',
      keywords: ['menurut', 'briefing', 'karena', 'memastikan', 'misalnya', 'contoh', 'insiden', 'jadi', 'karena itu'],
    },
  ],
  'conversation-initiation': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Contextual & Question Opening (Ruang Istirahat Kantor)',
      prompt: 'Situasi: Kamu sedang duduk di ruang istirahat kantor, lalu ada rekan kerja dari divisi lain duduk di sebelahmu. Buka percakapan secara alami!',
      formula: 'Pilih 1 teknik: Contextual ("Biasanya istirahat di sini?") + Self-Intro ("Halo, saya dari bagian HSE. Kamu dari bagian mana?")',
      sampleGood:
        'Halo! Biasanya istirahat di sini juga ya? Kenalkan saya dari bagian HSE, kalau boleh tahu kamu dari bagian mana?',
      keywords: ['halo', 'hai', 'eh', 'siang', 'pagi', 'bagian', 'divisi', 'mana', 'sini', 'sibuk', 'kerja', '?'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Observation Opening (Mengamati Kegiatan Training)',
      prompt: 'Situasi: Kamu bertemu rekan kerja yang kemarin terlihat mengikuti kegiatan training sertifikasi di ruang sebelah. Mulai obrolan dari apa yang kamu amati!',
      formula: 'Observation Opening: Sebutkan hal yang kamu amati kemarin + ajukan 1 pertanyaan ringan yang mudah dijawab.',
      sampleGood:
        'Eh halo! Kemarin saya sempat lihat ada kegiatan training di ruang sebelah. Itu training untuk sertifikasi apa ya? Seru nggak materinya?',
      keywords: ['kemarin', 'lihat', 'training', 'pelatihan', 'sertifikasi', 'apa', 'gimana', 'seru', '?'],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Group Entry: Nimbrung ("Nabrak") ke Obrolan Teman yang Sedang Berlangsung',
      prompt: 'Situasi: Kamu baru datang ke ruang istirahat dan melihat 2 temanmu sedang seru membahas kemacetan parah menuju lokasi proyek pagi ini. Masuk ("nimbrung") ke obrolan mereka secara natural!',
      formula: 'Quick Entry ("Eh, lagi bahas macet tadi pagi ya?") + Komentar singkat pengalamanmu + Lempar pertanyaan ke mereka ("Kalian tadi lewat jalur mana?").',
      sampleGood:
        'Eh, lagi bahas macet tadi pagi ya? Wah sama, tadi di perempatan depan juga padat banget gara-gara ada perbaikan jalan. Kalian tadi lewat jalur mana sampai kantor?',
      keywords: ['eh', 'wah', 'macet', 'tadi', 'sama', 'jalur', 'lewat', 'mana', 'gimana', '?'],
    },
  ],
  'conversation-continuation': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Tangkap 1 Kata Kunci → Tanggapi → Tanyakan',
      prompt: 'Temanmu baru datang dan berkata: "Kemarin gue pergi ke Bandung, wah macet banget di jalan."',
      formula: 'Rumus Cepat: Tangkap kata "Bandung" atau "Macet" → Beri Tanggapan singkat → Ajukan Pertanyaan → Kembangkan!',
      sampleGood:
        'Oh kemarin abis ke Bandung? Ke sana sama siapa aja? Pas weekend pasti ramai banget ya, akhirnya sampai sana jam berapa?',
      keywords: ['bandung', 'macet', 'siapa', 'berapa', 'jam', 'weekend', 'gimana', 'tempat', '?'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Reflective Response + Rantai Follow-up Question',
      prompt: 'Lawan bicara berkata: "Saya sudah dua tahun kerja di sini. Paling menantang itu waktu harus menangani pekerjaan lapangan."',
      formula: 'Gunakan Reflective Response ("Oh, jadi tantangannya lebih ke...") + Follow-up Question menggali alasan ("Apakah karena kondisi lapangannya atau koordinasi timnya?").',
      sampleGood:
        'Oh sudah dua tahun, berarti sudah cukup berpengalaman ya! Jadi tantangannya lebih terasa pas di lapangan ya? Itu biasanya karena faktor cuaca di lapangan atau koordinasi sama timnya?',
      keywords: ['oh', 'dua tahun', 'berarti', 'jadi', 'lapangan', 'karena', 'koordinasi', 'kondisi', 'apa', '?'],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Kombinasi Penuh: Reflective + Self-Disclosure + Topic Expansion',
      prompt: 'Rekan kerja berkata: "Belakangan ini saya lagi membiasakan olahraga lari sepulang kerja supaya badan nggak gampang capek pas dinas lapangan."',
      formula: 'Kombinasikan: (1) Reflective/Apresiasi → (2) Self-Disclosure (ceritakan sedikit pengalamanmu soal olahraga/kesehatan) → (3) Topic Expansion + Pertanyaan balik!',
      sampleGood:
        'Wah bagus banget itu, memang kalau kerja lapangan fisik harus tetap prima ya (Reflective). Saya juga lagi coba rutin jalan cepat dan latihan beban ringan di rumah, tapi kadang masih suka bolong kalau pulang kemalaman (Self-Disclosure). Kamu biasanya lari di sekitar mana, dan ada target ikut event lari juga nggak tahun ini? (Topic Expansion)',
      keywords: ['bagus', 'fisik', 'saya juga', 'aku juga', 'coba', 'olahraga', 'lari', 'mana', 'biasanya', 'target', '?'],
    },
  ],
  'speaking-simulation': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Simulasi 2 Arah (3 Putaran): Rekan Kerja di Ruang Istirahat',
      prompt: 'Rekan Kerja (Raka) menyapamu duluan: "Eh halo! Kamu sudah lama kerja di bagian ini? Hari ini kelihatannya lumayan sibuk ya?"',
      formula: 'Target 3 Indikator: (1) Jawab pertanyaan dengan ramah, (2) Ceritakan sedikit kondisimu (Self-Disclosure), (3) Lempar pertanyaan balik agar dia tertarik lanjut ngobrol!',
      sampleGood:
        'Halo Raka! Saya baru sekitar enam bulan di bagian HSE. Iya hari ini lumayan padat karena lagi nyiapin materi audit lapangan. Kalau kamu sendiri sudah berapa lama di sini, dari divisi mana?',
      keywords: ['halo', 'hai', 'sudah', 'bulan', 'tahun', 'sibuk', 'bagian', 'kalau kamu', 'sendiri', 'mana', 'apa', '?'],
      multiTurnReplies: [
        'Raka: "Oh dari bagian HSE! Aku dari tim Engineering, udah hampir dua tahun di sini. Ngomong-ngomong soal audit lapangan, bagian mana yang paling sering jadi temuan?" (Sekarang giliranmu menjawab + kembangkan topik!)',
        'Raka: "Wah bener banget, kadang hal sepele di lapangan suka kelewat kalau lagi buru-buru. Eh kapan-kapan kalau jam makan siang bareng lagi ya, seru ngobrol sama kamu!" (Tutup percakapan dengan hangat!)',
      ],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Simulasi 2 Arah (3 Putaran): Ketemu Teman Baru Pulang Dinas',
      prompt: 'Temanmu (Andi) baru duduk sambil menaruh tas: "Huh, akhirnya balik juga ke kantor pusat setelah seminggu penuh di proyek luar kota."',
      formula: 'Tangkap kata "seminggu di proyek luar kota" → Beri empati/tanggapan → Tanyakan pengalaman menarik atau tantangannya di sana!',
      sampleGood:
        'Wah akhirnya balik juga ya, pasti capek banget seminggu penuh di luar kota! Kemarin ditugaskan ke proyek kota mana, dan gimana kondisi lapangan di sana?',
      keywords: ['wah', 'balik', 'capek', 'seminggu', 'luar kota', 'proyek', 'mana', 'gimana', 'kondisi', '?'],
      multiTurnReplies: [
        'Andi: "Kemarin di proyek Kalimantan, cuacanya panas banget tapi tim di sana kompak. Cuma ya itu, sinyal internet agak susah kalau mau kirim laporan malam." (Sambung dengan Self-Disclosure + Follow-up Question!)',
        'Andi: "Iya bener, untung sekarang udah beres semua. Eh, selama gue di luar kota, di kantor sini ada info atau perubahan baru nggak?" (Jawab dan simpulkan obrolan!)',
      ],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Simulasi 2 Arah (3 Putaran): Mencairkan Suasana dengan Rekan Senior',
      prompt: 'Situasi: Kamu duduk satu meja dengan Koordinator Proyek Senior (Pak Hendra) sambil menunggu rapat dimulai. Beliau baru menutup laptop dan berkata singkat: "Rapatnya mundur lima belas menit ya."',
      formula: 'Gunakan Contextual/Observation Opening yang sopan + Self-Disclosure singkat + Pertanyaan terbuka ringan seputar proyek/agenda hari ini.',
      sampleGood:
        'Baik Pak Hendra, lumayan ada waktu jeda sebentar ya Pak. Kebetulan saya juga baru selesai merapikan data inspeksi minggu ini. Untuk agenda rapat hari ini, apakah fokus utamanya membahas persiapan proyek bulan depan Pak?',
      keywords: ['baik', 'pak', 'waktu', 'saya', 'inspeksi', 'data', 'agenda', 'rapat', 'fokus', 'apakah', 'gimana', '?'],
      multiTurnReplies: [
        'Pak Hendra: "Iya betul, kita mau pastikan semua kontraktor siap sebelum jadwal konstruksi dimulai. Menurut kamu, dari sisi lapangan apa yang paling perlu kita perhatikan lebih awal?" (Jawab dengan kerangka runtut P-A-C / P-P-A-K!)',
        'Pak Hendra: "Masukan yang bagus dan terstruktur. Nanti tolong kamu sampaikan juga poin itu waktu rapat dimulai ya." (Berikan respons penutup yang profesional!)',
      ],
    },
  ],
  'tactful-negotiation': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Reframing Kalimat Sensitif: Bertanya Ketahanan Barang Tanpa Menyinggung',
      prompt:
        'Situasi: Penjual sudah menyebut garansi produk 15 tahun. Pembeli pemula hampir bertanya: "Tapi emang awet? Berapa tahun sih sampai rusaknya?" Ubah pertanyaan itu menjadi kalimat yang lebih santai, luwes, dan menyejukkan hati penjual!',
      formula:
        'Rumus Tactful Framing: Hindari kata negatif ("rusak") → Hargai barangnya → Tanya pengalaman pemakai sebelumnya ("Biasanya masa pakainya berapa tahun sih, Pak, orang-orang yang selama ini pakai ini?").',
      sampleGood:
        'Wah mantap garansinya 15 tahun ya, Pak. Biasanya kalau orang-orang yang selama ini sudah pakai produk ini, masa pakainya rata-rata bisa tahan berapa tahun sih, Pak? Oh iya, ketentuannya tertulis di kartu garansinya ya?',
      keywords: ['biasanya', 'masa pakai', 'orang', 'selama ini', 'pakai', 'berapa tahun', 'tertulis', 'garansi', '?'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Hadapi Penjual Lelah yang Menyuruh Membaca Brosur Panjang',
      prompt:
        'Situasi: Sejak pagi banyak orang hanya bertanya tanpa beli, sehingga penjual tampak lelah dan berkata singkat: "Lihat aja sendiri di lembar garansinya, lengkap semua di situ." Respons dengan tenang, tidak terlihat bete, dan minta intisarinya!',
      formula:
        'Rumus Kontrol Emosi: Tetap senyum/santai → Validasi bahwa teksnya panjang → Minta intisarinya dengan ramah ("Yang ringkesnya aja, Pak, inti-intinya aja...").',
      sampleGood:
        'Siap Pak, soalnya di lembar garansinya tulisannya banyak dan panjang banget ya. Yang ringkesnya aja deh, Pak—kalau inti-intinya yang paling penting dicover sama yang perlu dijaga apa saja ya, Pak?',
      keywords: ['pak', 'panjang', 'banyak', 'ringkes', 'ringkas', 'inti', 'intinya', 'apa', 'saja', '?'],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Negosiasi 3 Putaran: Klien Budget Terbatas vs Ekspektasi Tinggi',
      prompt:
        'Klien (Bu Linda): "Mbak, saya mau cari rumah di kawasan premium Discovery dengan luas tanah di atas 100 meter dan 2 lantai siap huni, tapi budget saya mentok di Rp 1 M. Bisa dicarikan sekarang?"',
      formula:
        'Diplomasi Fakta Tanpa Mengejek: (1) Validasi keinginan spesifiknya → (2) Jelaskan fakta harga pasar secara objektif → (3) Tawarkan alternatif area/opsi yang sesuai kantongnya!',
      sampleGood:
        'Baik Bu Linda, spek tanah di atas 100 meter dan 2 lantai siap huni memang nyaman banget ya, Bu. Cuma secara fakta harga pasar sekarang, kalau untuk lokasi Discovery atau daerah sini dengan spek tersebut harganya sudah tidak bisa di bawah Rp 1 M. Paling kalau dengan budget Rp 1 M, opsinya masih dapat yang bagus di sektor-sektor lama—mau saya kirimkan beberapa pilihannya untuk Ibu lihat?',
      keywords: ['baik', 'fakta', 'harga', 'tidak bisa', 'belum bisa', 'di bawah', 'alternatif', 'sektor', 'opsi', 'atau', '?'],
      multiTurnReplies: [
        'Bu Linda: "Wah serius segitu? Padahal kemarin teman saya bilang ada yang murah. Kalau dinaikkan sedikit ke 1,2 M pun tetap belum dapat di sana ya?" (Jawab jujur berbasis fakta tanpa terkesan menyalahkan temannya + arahkan ke opsi terbaik!)',
        'Bu Linda: "Oke deh, kalau memang realitanya begitu, boleh tolong kirimkan 2–3 pilihan terbaik di sektor lama yang masih rapi dan siap huni?" (Ikat minat klien & kunci langkah tindak lanjut!)',
      ],
    },
  ],
  'pause-check-speak': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Jeda 2 Detik: Pesan Makan untuk Acara Besok (Bukan Hari Ini)',
      prompt:
        'Situasi: Temanmu bertanya cepat, "Jadi mau pesan makanan kapan nih?" Maksudmu adalah untuk makan siang acara BESOK jam 12.00 (bukan hari ini). Susun 1 kalimat yang lengkap dan anti-ambigu!',
      formula:
        'Rumus Pause & Check: Berhenti 2 detik → Hindari kata menggantung ("siang nanti") → Sebut Subjek + Hari/Jam Pasti + Acara ("Untuk acara besok siang jam 12.00, bukan hari ini").',
      sampleGood:
        'Tunggu sebentar biar jelas ya—maksud saya, kita beli makanannya untuk makan siang acara besok jam 12.00, bukan untuk siang hari ini.',
      keywords: ['besok', 'siang', 'jam', 'bukan', 'hari ini', 'acara', 'makan'],
    },
    {
      level: 'Low',
      lang: 'id',
      title: 'Anti-Selip Angka & Arah: Konfirmasi Tahun & Rute',
      prompt:
        'Situasi: Kamu diminta menyebutkan tahun lahirmu (2002) dan arah pintu keluar ruang rapat (belok kanan setelah lift, bukan kiri). Ucapkan atau tulis dalam 1–2 kalimat yang jelas tanpa tertukar!',
      formula:
        'Rumus Kontrol Artikulasi: Jeda 2 detik di tiap angka/arah → Sebut angka & arah secara tegas ("dua ribu dua / 2002" dan "belok kanan setelah lift").',
      sampleGood:
        'Untuk data saya, saya lahir tahun 2002 (dua ribu dua). Lalu untuk arah keluarnya, setelah keluar dari lift langsung belok kanan menuju lobi.',
      keywords: ['2002', 'kanan', 'lift', 'tahun', 'lahir', 'belok'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Jebakan Klarifikasi 2 Putaran: Luruskan Salah Tangkap Waktu & Harga',
      prompt:
        'Rekan Kerja (Dito): "Oke, jadi brosur 200 lembar kita kirim siang ini ke gedung sebelah kiri kan, soalnya acara mulai jam 2?" (Padahal faktanya: kirim BESOK pagi jam 09.00 ke gedung sebelah KANAN!)',
      formula:
        'Rumus Ralat Tenang: Validasi singkat → Sebut langsung bagian yang benar dengan penanda tegas ("Bukan hari ini, tapi besok pagi jam 09.00, dan ke gedung sebelah kanan").',
      sampleGood:
        'Sebentar Dito, saya luruskan dulu biar tidak keliru: kirimnya bukan siang ini, tapi besok pagi jam 09.00, dan tujuannya ke gedung sebelah kanan ya, bukan yang kiri.',
      keywords: ['bukan', 'besok', 'pagi', 'kanan', '200', 'luruskan', 'jam'],
      multiTurnReplies: [
        'Dito: "Oh maaf, kirain siang ini! Jadi besok pagi jam 9 di gedung kanan ya? Terus jumlahnya 200 atau 220 lembar?" (Jawab ulang dengan menyebut angka 200 dan waktu/arah secara lengkap!)',
      ],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Koordinasi Cepat 3 Putaran: Sales & Jadwal Pengiriman Tanpa Selip',
      prompt:
        'Klien (Pak Hendra): "Saya buru-buru nih—kalau saya pesan 15 paket hari Selasa tanggal 12, kirimnya bisa masuk gudang pintu kiri atau kanan, dan totalnya Rp 3 juta atau Rp 3,5 juta?"',
      formula:
        'Rumus Presisi Multi-Detail: Jeda 2 detik → Jawab berurutan (1. Jumlah & Tanggal, 2. Arah Pintu, 3. Harga Pasti) tanpa terburu-buru.',
      sampleGood:
        'Baik Pak Hendra, biar akurat saya rinci satu per satu ya: untuk pesanan 15 paket pada hari Selasa tanggal 12, pengirimannya masuk lewat pintu kanan gudang, dengan total harga tepat Rp 3 juta.',
      keywords: ['15', 'selasa', '12', 'kanan', '3 juta', 'paket', 'pintu'],
      multiTurnReplies: [
        'Pak Hendra: "Bentar, di catatan asisten saya kok tertulisnya tanggal 21 lewat pintu kiri? Mana yang benar?" (Ralat tegas tapi tetap sopan sambil mengulang tanggal 12 dan pintu kanan!)',
        'Pak Hendra: "Oke siap, berarti 15 paket tanggal 12 masuk pintu kanan, Rp 3 juta ya. Ada syarat lain sebelum saya transfer?" (Konfirmasi ulang ringkas & tanyakan tindak lanjut!)',
      ],
    },
  ],
  'fact-check-speaking': [
    {
      level: 'Low',
      lang: 'id',
      title: 'Tahan Refleks Mengarang: Ditanya Info Teman di Tongkrongan',
      prompt:
        'Temanmu bertanya spontan: "Eh, temanmu si Riko dulu juga pernah kerja di perusahaan logistik yang dekat stasiun itu ya?" Padahal kamu TIDAK pernah tahu atau mendengar fakta tersebut. Jawab dengan jujur & santai!',
      formula:
        'Rumus Anti-Mengarang: Jeda 2 detik → Tolak dorongan asal jawab "iya" → Katakan jujur batas ketidaktahuanmu ("Saya kurang yakin / belum pernah dengar pasti, takut salah info").',
      sampleGood:
        'Wah, kalau soal itu saya kurang yakin dan belum pernah dengar langsung dari Riko, takutnya salah info. Nanti coba saya tanyakan dulu ke orangnya ya.',
      keywords: ['kurang yakin', 'belum', 'tidak tahu', 'takut salah', 'cek', 'tanya', 'jujur', 'pasti'],
    },
    {
      level: 'Medium',
      lang: 'id',
      title: 'Jujur Tanpa Overclaim: Ditanya Pengalaman Kerja sebagai Sales',
      prompt:
        'Pewawancara / Rekan Kerja: "Oh iya, kamu sebelumnya sudah berpengalaman kerja jadi sales ya? Soalnya kita lagi butuh yang bisa langsung jualan nih." (Faktanya: kamu BELUM pernah kerja formal sebagai sales, dulu hanya pernah bantu-bantu sebentar.)',
      formula:
        'Rumus Batas Jujur + Nilai Tambah: Akui porsi sebenarnya ("Belum pernah pegang posisi sales penuh, dulu baru bantu-bantu") + tunjukkan kesiapan belajar & hal positif yang sudah kamu pahami.',
      sampleGood:
        'Untuk posisi sales secara formal sebenarnya saya belum pernah pegang penuh—dulu saya baru sempat bantu-bantu di bagian itu saja. Tapi dari pengalaman bantu tersebut saya cukup paham alur dasarnya dan siap belajar cepat kalau diberi arahan.',
      keywords: ['belum', 'bantu', 'baru', 'bukan', 'siap belajar', 'jujur', 'pengalaman', 'sebenarnya'],
    },
    {
      level: 'Hard',
      lang: 'id',
      title: 'Simulasi 3 Putaran: Desakan Klien & Atasan untuk Mengaku Pasti/Ahli',
      prompt:
        'Calon Klien (Bu Sari): "Mas katanya sudah ahli banget ya urus sistem ini? Berarti kalau saya pakai jasa Mas sekarang, dijamin 100% beres dalam 2 hari tanpa kendala apa pun, kan?"',
      formula:
        'Rumus Anti-Overclaim di Tekanan Tinggi: Jangan mengiyakan klaim berlebihan → Jelaskan kapasitas riil & apa yang perlu dicek dulu → Tawarkan komitmen kerja yang jujur & realistis.',
      sampleGood:
        'Jujur Bu Sari, saya tidak berani menjanjikan pasti 100% tanpa cek kondisinya dulu karena setiap sistem kendalanya beda-beda. Pengalaman saya memang di bagian penanganan dasarnya, jadi paling tepat hari ini saya cek dulu detailnya supaya bisa kasih estimasi waktu yang benar-benar realistis.',
      keywords: ['jujur', 'tidak berani', 'cek dulu', 'belum', 'realistis', 'estimasi', 'fakta', 'bukan'],
      multiTurnReplies: [
        'Bu Sari: "Lho, yang lain aja berani bilang pasti beres besok. Berarti Mas sebenarnya belum pernah pegang kasus kayak gini ya?" (Jawab tenang & proporsional tanpa terpancing gengsi untuk mengarang!)',
        'Bu Sari: "Oke, saya hargai sih kalau Mas terus terang. Jadi langkah awal yang paling pasti bisa Mas kerjakan hari ini apa?" (Kunci langkah nyata yang jujur dan terukur!)',
      ],
    },
  ],
};

// --- DATASET LAB 6: COGNITIVE, LANGUAGE & ANALYSIS LABS (Untuk Modul 5, 6, 8, 9, 10, 11, 12, 17, 18, 19) ---
const UNIVERSAL_LAB_CHALLENGES = {
  'feynman-technique': {
    Low: [
      {
        title: 'Dekonstruksi Konsep: Apa Itu Inflasi?',
        prompt: 'Jelaskan konsep "Inflasi Ekonomi" seolah kamu sedang mengajari anak SMP (bebas jargon rumit), lengkap dengan 1 alasan mengapa itu terjadi dan 1 contoh harga barang sehari-hari!',
        formula: '5 Pilar Feynman: (1) Definisi Sederhana Bebas Jargon → (2) Mekanisme Sebab-Akibat → (3) Analogi/Contoh Nyata (misal harga bakso/kopi).',
        sampleGood:
          'Inflasi artinya daya beli uang kita menurun sehingga harga barang-barang naik secara umum dari waktu ke waktu (Definisi Sederhana). Ini terjadi ketika jumlah uang yang beredar lebih banyak daripada jumlah barang yang tersedia, atau biaya produksi naik (Mekanisme). Ibaratnya dulu uang Rp10.000 bisa dapat semangkuk bakso komplit, sekarang dengan uang yang sama hanya dapat bakso porsi kecil karena nilai uangnya menyusut (Analogi/Contoh).',
        keywords: ['uang', 'harga', 'naik', 'daya beli', 'turun', 'barang', 'contoh', 'misalnya', 'ibarat'],
      },
    ],
    Medium: [
      {
        title: 'Dekonstruksi Konsep: Enkripsi End-to-End (E2EE)',
        prompt: 'Jelaskan bagaimana "Enkripsi End-to-End" pada aplikasi chat bekerja melindungi pesanmu, gunakan 1 analogi kotak gembok/surat, dan jelaskan kapan enkripsi ini TIDAK melindungimu!',
        formula: 'Jelaskan: (1) Esensi Konsep → (2) Cara Kerja Kunci Pengirim & Penerima → (3) Analogi Gembok → (4) Batasan/Pengecualian.',
        sampleGood:
          'Enkripsi End-to-End adalah sistem pengamanan yang mengacak pesan di HP pengirim dan hanya bisa dibuka di HP penerima (Definisi). Saat dikirim, pesan diubah menjadi kode acak yang bahkan server perusahaan chat maupun peretas di jaringan Wi-Fi tidak punya kuncinya (Mekanisme). Ibarat mengirim kotak besi terkunci lewat kurir: kurir bisa mengantar kotaknya, tapi hanya temanmu yang memegang anak kuncinya (Analogi). Namun, sistem ini gagal melindungi jika HP penerima sudah diretas atau dilihat langsung dari layar (Batasan).',
        keywords: ['acak', 'kunci', 'pengirim', 'penerima', 'server', 'ibarat', 'gembok', 'kotak', 'kecuali', 'batasan', 'layar'],
      },
    ],
    Hard: [
      {
        title: '5 Pilar Feynman: Bagaimana Large Language Model (AI) Bekerja & Mengapa Bisa Halusinasi',
        prompt: 'Bedah konsep LLM (seperti Gemini/ChatGPT) menggunakan 5 Pilar: Definisi, Mekanisme Prediksi Token, Analogi, Batasan (mengapa AI bisa mengarang fakta/halusinasi), dan Implikasi penggunaannya!',
        formula: 'Wajib mencakup 5 Pilar: Definisi → Mekanisme Probabilitas Kata (Token) → Analogi → Batasan (Halusinasi) → Aturan Pakai.',
        sampleGood:
          'LLM adalah mesin prediksi bahasa raksasa yang dilatih dari miliaran teks untuk melanjutkan kalimat secara kontekstual (Definisi). Alih-alih "berpikir" seperti manusia, AI menghitung probabilitas matematis kata (token) apa yang paling masuk akal muncul berikutnya berdasarkan pola kalimat sebelumnya (Mekanisme). Ibarat fitur autocomplete super cerdas yang sudah membaca seluruh perpustakaan dunia (Analogi). Karena bekerja berbasis kecocokan pola probabilitas dan bukan database kebenaran mutlak, AI bisa menghasilkan kalimat yang terdengar sangat meyakinkan namun faktanya salah—disebut halusinasi (Batasan). Karena itu, gunakan AI untuk merangkum dan menyusun kerangka, namun selalu verifikasi data kritisnya (Implikasi).',
        keywords: ['prediksi', 'token', 'kata', 'probabilitas', 'pola', 'ibarat', 'halusinasi', 'fakta', 'verifikasi'],
      },
    ],
  },
  'critical-thinking': {
    Low: [
      {
        title: 'Deteksi Cacat Logika (Post Hoc / Korelasi vs Kausalitas)',
        prompt: 'Bedah klaim ini: "Sejak pabrik mengganti warna cat dinding menjadi biru bulan lalu, angka keterlambatan karyawan turun 20%. Berarti cat warna biru membuat orang lebih disiplin!" Temukan cacat logikanya!',
        formula: '1. Sebutkan cacat logikanya (Korelasi belum tentu Sebab-Akibat / Post Hoc) → 2. Tunjukkan variabel lain yang mungkin menjadi penyebab sebenarnya!',
        sampleGood:
          'Klaim tersebut mengandung cacat logika Post Hoc (menganggap kejadian berurutan pasti berhubungan sebab-akibat). Turunnya keterlambatan bersamaan dengan pengecatan dinding hanyalah korelasi waktu. Bisa jadi penyebab sebenarnya adalah penerapan aturan absensi baru, cuaca yang lebih baik, atau jadwal proyek yang berbeda di bulan tersebut.',
        keywords: ['korelasi', 'sebab', 'akibat', 'kebetulan', 'faktor', 'lain', 'asumsi', 'belum tentu'],
      },
    ],
    Medium: [
      {
        title: 'Bedah Asumsi & False Dilemma (Dilema Palsu)',
        prompt: 'Bedah klaim manajer ini: "Kita hanya punya dua pilihan: memotong anggaran pelatihan keselamatan HSE tahun ini, atau perusahaan tidak mampu membeli mesin produksi baru!"',
        formula: '1. Identifikasi False Dilemma (seolah hanya ada 2 opsi ekstrem) → 2. Bongkar asumsi tersembunyinya → 3. Berikan opsi solusi ketiga!',
        sampleGood:
          'Pernyataan ini terjebak dalam False Dilemma (dilema palsu) karena memaksakan hanya ada dua pilihan ekstrem: mengorbankan keselamatan atau mengorbankan mesin. Asumsi tersembunyinya adalah penghematan hanya bisa diambil dari pos HSE. Padahal ada opsi ketiga: melakukan efisiensi di pos non-kritis lain, mengadakan pelatihan HSE internal secara hybrid yang hemat biaya, atau mengambil skema pembayaran bertahap untuk mesin baru.',
        keywords: ['dilema', 'dua pilihan', 'opsi', 'alternatif', 'asumsi', 'efisiensi', 'keselamatan', 'risiko'],
      },
    ],
    Hard: [
      {
        title: 'Steelmanning Challenge: Kamera AI Pemantau Pekerja di Lapangan',
        prompt: 'Perusahaan ingin memasang kamera AI yang otomatis mencatat setiap pekerja yang melepas helm atau berhenti bekerja lebih dari 5 menit. Bangun argumen STEELMAN (argumen paling rasional & kuat) untuk KEDUA KUBU (Pro-Manajemen vs Pro-Pekerja), lalu berikan sintesis kebijakan terbaik!',
        formula: '1. Steelman Kubu Keselamatan/Efisiensi → 2. Steelman Kubu Privasi/Psikologis Pekerja → 3. Sintesis Solusi Berimbang.',
        sampleGood:
          'Kubu Pro-Kamera AI memiliki argumen kuat bahwa deteksi otomatis secara real-time dapat mencegah kecelakaan fatal akibat kelalaian APD sebelum korban jatuh (Steelman Pro). Di sisi lain, Kubu Pekerja secara valid berargumen bahwa pemantauan mikro setiap 5 menit menciptakan tekanan psikologis, merusak rasa percaya, dan mengabaikan kebutuhan jeda pemulihan kelelahan di cuaca panas (Steelman Kontra). Sintesis terbaik: gunakan kamera AI khusus untuk mendeteksi bahaya keselamatan kritis (APD & zona terlarang) secara anonim tanpa menggunakannya sebagai alat hitung menit istirahat individu.',
        keywords: ['keselamatan', 'kecelakaan', 'privasi', 'psikologis', 'kepercayaan', 'stres', 'anonim', 'solusi', 'batas'],
      },
    ],
  },
  'problem-solving': {
    Low: [
      {
        title: 'First-Principles + Plot Twist: Pekerja Sering Lupa Checklist Alat',
        prompt: 'BABAK 1: Tim teknisi sering melewatkan pengisian kertas checklist pemeriksaan alat sebelum kerja karena formulirnya berisi 40 pertanyaan panjang. Setelah kamu merancang solusi sederhana, hadapi PLOT TWIST: Koneksi internet di area bengkel sering mati total!',
        formula: '1. Akar Masalah (formulir terlalu rumit/friksi tinggi) → 2. Solusi First Principles (pangkas jadi 5 poin kritis) → 3. Adaptasi Plot Twist Offline!',
        sampleGood:
          'Akar masalahnya bukan kemalasan teknisi, melainkan friksi formulir 40 poin yang terlalu panjang sebelum kerja (Root Cause). Dari prinsip dasar keselamatan, kita pangkas checklist menjadi 5 poin kritis yang langsung ditempel sebagai stiker visual di bodi mesin (Solusi Inti). Menghadapi Plot Twist internet mati: sistem menggunakan papan token fisik atau aplikasi lokal offline-first yang otomatis menyinkronkan data saat teknisi kembali ke ruang utama (Adaptasi Twist).',
        keywords: ['akar', 'panjang', 'rumit', 'pangkas', 'ringkas', 'kritis', 'visual', 'offline', 'lokal', 'stiker'],
      },
    ],
    Medium: [
      {
        title: 'First-Principles: Lonjakan Beban Kerja Tim & Plot Twist Personel',
        prompt: 'BABAK 1: Timmu harus menyelesaikan audit 20 cabang dalam 10 hari, padahal biasanya butuh 20 hari. PLOT TWIST: 1 dari 3 auditor utamamu mendadak sakit dan harus istirahat seminggu!',
        formula: '1. Bongkar asumsi (apakah semua cabang harus didatangi fisik dengan durasi sama?) → 2. Strategi Pareto 80/20 → 3. Solusi saat 1 anggota sakit.',
        sampleGood:
          'Kita bongkar asumsi bahwa semua 20 cabang harus diaudit secara identik dari nol (First Principles). Gunakan prinsip risiko: 6 cabang berisiko tinggi diaudit penuh di lokasi, sementara 14 cabang berisiko rendah melakukan pra-audit dokumen dan video secara paralel terlebih dahulu. Saat 1 auditor sakit (Plot Twist), anggota tersebut cukup membantu verifikasi dokumen jarak jauh ringan setelah pulih atau tugas pra-verifikasi didelegasikan ke koordinator cabang lokal, sehingga 2 auditor lapangan fokus penuh pada titik kritis.',
        keywords: ['asumsi', 'prioritas', 'risiko', 'jarak jauh', 'dokumen', 'fokus', 'delegasi', 'kritis'],
      },
    ],
    Hard: [
      {
        title: 'Krisis Multi-Variabel: Kebocoran Pipa Pendingin & Tenggat Produksi',
        prompt: 'BABAK 1: Ditemukan rembesan pada pipa pendingin sekunder pabrik. Menghentikan pabrik butuh biaya besar, tapi membiarkannya berisiko merusak mesin utama. PLOT TWIST: Suku cadang pengganti baru tiba 48 jam lagi, sementara besok ada pengiriman pesanan kontrak penting!',
        formula: '1. Prioritas Mutlak (Keselamatan & Integritas Mesin Utama) → 2. Mitigasi Teknis Sementara 48 Jam → 3. Komunikasi & Kontingensi Klien.',
        sampleGood:
          'Prinsip pertama: keselamatan pekerja dan pencegahan ledakan/kerusakan mesin utama tidak boleh dikompromikan demi jadwal harian (First Principle). Langkah 1: isolasi jalur pipa sekunder yang bocor, pasang penampung tekanan sementara, dan turunkan beban operasi ke batas aman 60% dengan pemantauan suhu setiap 30 menit. Langkah 2 (Menghadapi Twist 48 jam): kirimkan 60% stok yang sudah siap lebih dulu kepada klien hari ini secara transparan, lalu selesaikan sisanya segera setelah penggantian suku cadang tuntas di jam ke-48.',
        keywords: ['keselamatan', 'isolasi', 'tekanan', 'suhu', 'beban', 'bertahap', 'klien', 'transparan', 'risiko'],
      },
    ],
  },
  'grammar-speaking': {
    Low: [
      {
        title: 'Drill Verb 1 vs Verb 2 (Rutinitas vs Kejadian Kemarin)',
        prompt: 'Aturan Cepat: Gunakan Verb 1 untuk kebiasaan rutin ("I check the equipment every morning") dan Verb 2 untuk kejadian lampau yang sudah selesai ("Yesterday, I checked the equipment").\n\nTantangan Speaking: Jawab 2 pertanyaan ini dalam Bahasa Inggris:\n1. What do you usually do every morning at work?\n2. What did you do yesterday afternoon?',
        formula: 'Pastikan kalimat #1 memakai Verb 1 (work, check, drink, prepare) dan kalimat #2 memakai Verb 2 (worked, checked, went, met, finished).',
        sampleGood:
          '1. Every morning, I check my schedule and attend the safety briefing with my team.\n2. Yesterday afternoon, I inspected the warehouse and wrote a progress report.',
        keywords: ['every', 'usually', 'check', 'work', 'yesterday', 'ed', 'went', 'wrote', 'met', 'made', 'did'],
      },
    ],
    Medium: [
      {
        title: 'Drill Present Perfect (Have/Has + Verb 3) untuk Pengalaman & Progres',
        prompt: 'Aturan Cepat: Gunakan "I have + Verb 3" untuk pengalaman kerja atau tugas yang sudah selesai dan hasilnya masih relevan sekarang (contoh: "I have worked here for two years", "I have already sent the report").\n\nTantangan Speaking: Buat 2 kalimat tentang: (1) Sudah berapa lama kamu belajar/bekerja di bidangmu, dan (2) Satu tugas yang baru saja kamu selesaikan hari ini!',
        formula: 'Wajib menggunakan pola: Subject + have/has + Verb 3 (worked, learned, completed, finished, checked, been).',
        sampleGood:
          'I have worked in the HSE department for over two years, and I have learned a lot about risk management. Today, I have already completed the weekly safety inspection report.',
        keywords: ['have', 'has', 'worked', 'learned', 'been', 'completed', 'finished', 'done', 'sent', 'for', 'since', 'already'],
      },
    ],
    Hard: [
      {
        title: 'Drill Conditional Type 2 & Polite Diplomacy (If I were you / Would)',
        prompt: 'Aturan Cepat: Gunakan "If + Past Tense, Subject + would + Verb 1" untuk memberikan saran strategis atau berandai-andai secara sopan di dunia kerja.\n\nTantangan Speaking: Berikan saran diplomatis dalam Bahasa Inggris kepada rekan tim yang ingin melewati tahap pengujian keamanan demi mengejar deadline!',
        formula: 'Gunakan pola: "If I were in your position, I would..." atau "If we skipped the safety test, it would cause..."',
        sampleGood:
          'If I were in your position, I would not skip the safety testing phase. If we launched the system without proper verification, it would create a much bigger risk for our clients and our team.',
        keywords: ['if', 'were', 'would', 'could', 'skip', 'skipped', 'launched', 'risk', 'safety', 'test'],
      },
    ],
  },
  'roleplay-mastery': {
    Low: [
      {
        title: 'Roleplay (3 Giliran): Memesan Kopi & Obrolan Ringan dengan Barista London',
        prompt: 'Barista (Emma): "Good morning! Welcome to Covent Garden Coffee. What can I get started for you today, and are you heading to work or exploring the city?"',
        formula: 'Balas dalam Bahasa Inggris: (1) Pesan minumanmu dengan sopan ("Could I get...") + (2) Jawab pertanyaan ramahnya!',
        sampleGood:
          'Good morning! Could I get a hot oat latte, please? I am actually exploring the city today before attending a tech conference tomorrow.',
        keywords: ['morning', 'please', 'could', 'can', 'would', 'coffee', 'latte', 'tea', 'work', 'city', 'today'],
        multiTurnReplies: [
          'Barista (Emma): "An oat latte coming right up! Oh, a tech conference sounds exciting—is this your first time visiting London, or have you been here before?" (Reply in English!)',
          'Barista (Emma): "That is awesome! You should definitely check out the Thames riverside walk after your session. Here is your latte—enjoy your day!" (Give a polite closing response!)',
        ],
      },
    ],
    Medium: [
      {
        title: 'Roleplay (3 Giliran): Job Interview Posisi HSE / Engineer',
        prompt: 'HR Manager (Mr. Miller): "Thank you for joining us today. To start off, could you tell me briefly about your background and why you are interested in this role?"',
        formula: 'Gunakan kerangka ringkas: (1) Pengalaman/latar belakangmu → (2) Keahlian utamamu → (3) Alasan antusias melamar posisi ini.',
        sampleGood:
          'Thank you for having me, Mr. Miller. I have a background in workplace safety and field operations, where I focus on hazard prevention and team coordination. I am very interested in this role because your company prioritizes high safety standards and continuous innovation.',
        keywords: ['thank', 'experience', 'background', 'work', 'safety', 'team', 'skill', 'interested', 'company', 'role'],
        multiTurnReplies: [
          'HR Manager (Mr. Miller): "That is impressive. Can you share one specific example of a difficult situation or safety challenge you faced at work and how you resolved it?" (Use STAR / P-P-A-K in English!)',
          'HR Manager (Mr. Miller): "Clear and structured answer. Before we wrap up, do you have any questions for me about the team or our upcoming projects?" (Ask 1 smart question to close!)',
        ],
      },
    ],
    Hard: [
      {
        title: 'Roleplay (3 Giliran): Menangani Keberatan Klien / Auditor Lapangan',
        prompt: 'Lead Auditor (Ms. Clara): "I noticed that section B of the project is two days behind schedule because of the additional safety checks. Why shouldn’t we bypass the secondary inspection to catch up?"',
        formula: 'Jawab secara asertif & diplomatis: (1) Akui kekhawatiran jadwalnya → (2) Jelaskan risiko fatal jika inspeksi dilewati → (3) Tawarkan solusi percepatan yang tetap aman.',
        sampleGood:
          'I completely understand your concern regarding the two-day delay, Ms. Clara. However, bypassing the secondary inspection carries a high risk of equipment failure that could halt the entire project for weeks. Instead, we have added a second shift to run the inspection in parallel so we can recover the schedule safely by Thursday.',
        keywords: ['understand', 'however', 'risk', 'safety', 'inspection', 'failure', 'parallel', 'schedule', 'solution'],
        multiTurnReplies: [
          'Lead Auditor (Ms. Clara): "Running a second shift in parallel sounds reasonable. How will you ensure the night shift maintains the exact same quality and safety documentation?" (Explain your control mechanism!)',
          'Lead Auditor (Ms. Clara): "Well thought out. Please send me the updated shift checklist by five P.M. today, and we will proceed with your plan." (Confirm professionally!)',
        ],
      },
    ],
  },
  'active-vocabulary': {
    Low: [
      {
        title: '5 Kosakata & Phrasal Verbs Kerja Harian',
        prompt: 'Baca cerita pendek ini dan perhatikan 5 kata bercetak tebal:\n"Every morning, our team **carries out** (melaksanakan) a quick safety check before starting. If someone **spots** (melihat/menemukan) a hazard, we **point it out** (menunjukkannya) immediately instead of **putting it off** (menundanya). That habit helps us **prevent** (mencegah) accidents."\n\nTantangan: Buat 1–2 kalimat buatanmu sendiri menggunakan minimal 2 dari 5 kata di atas!',
        formula: 'Gunakan minimal 2 kata target: carry out, spot, point out, put off, atau prevent.',
        sampleGood:
          'We always carry out a morning briefing before entering the site. If I spot a loose cable on the floor, I point it out to the technician right away so we can prevent accidents.',
        keywords: ['carry out', 'carries out', 'carried out', 'spot', 'spots', 'spotted', 'point out', 'point it out', 'put off', 'putting off', 'prevent'],
      },
    ],
    Medium: [
      {
        title: '6 Phrasal Verbs Komunikasi & Pemecahan Masalah',
        prompt: 'Pelajari 6 Phrasal Verbs dalam cerita ini:\n"During the meeting, Sarah **brought up** (mengangkat topik) an issue with the server. Alex **came up with** (menemukan ide) a smart fix, and the team **figured out** (memecahkan) the root cause. We **looked into** (menyelidiki) the logs, **backed up** (mencadangkan) the data, and **followed up** (menindaklanjuti) with the client."\n\nTantangan: Rangkai kalimat/cerita pendekmu menggunakan minimal 3 phrasal verbs di atas!',
        formula: 'Pilih minimal 3: bring up / brought up, come up with / came up with, figure out, look into, back up, follow up.',
        sampleGood:
          'Yesterday, my colleague brought up a problem with our reporting tool. We looked into the issue together and quickly came up with a simpler workflow.',
        keywords: ['bring up', 'brought up', 'come up with', 'came up with', 'figure out', 'figured out', 'look into', 'looked into', 'back up', 'backed up', 'follow up', 'followed up'],
      },
    ],
    Hard: [
      {
        title: '7 Ekspresi & Collocations Eksekutif (C1)',
        prompt: 'Perhatikan ekspresi C1 dalam paragraf ini:\n"To **mitigate risks** (memitigasi risiko) on complex projects, leaders must **address the root cause** (mengatasi akar masalah) rather than **cutting corners** (mengambil jalan pintas). When teams **remain on the same page** (satu persepsi), they can **meet tight deadlines** (memenuhi tenggat ketat) while **upholding safety standards** (menjaga standar keselamatan) and delivering **tangible results** (hasil nyata)."\n\nTantangan: Susun argumen profesional menggunakan minimal 3 ekspresi cetak tebal di atas!',
        formula: 'Gunakan minimal 3 collocations: mitigate risks, address the root cause, cut corners / cutting corners, on the same page, tight deadlines, uphold standards, tangible results.',
        sampleGood:
          'Even when we face tight deadlines, we must never cut corners on field inspections. Morning briefings keep everyone on the same page so we can mitigate risks and deliver tangible results safely.',
        keywords: ['mitigate', 'root cause', 'cut corners', 'cutting corners', 'same page', 'tight deadline', 'uphold', 'tangible'],
      },
    ],
  },
  'impromptu-speaking': {
    Low: [
      {
        title: '60-Second PREP Pitch: Kebiasaan Pagi Terbaik',
        prompt: 'Tantangan Pitch 60 Detik: "Apa satu kebiasaan pagi yang paling membantu menjaga fokus dan energimu sepanjang hari?" Susun dengan kerangka P–R–E–P!',
        formula: 'P (Point: Sebutkan kebiasaannya di kalimat pertama) → R (Reason: Mengapa itu penting) → E (Example: Pengalaman nyatamu) → P (Point Penutup).',
        sampleGood:
          'Satu kebiasaan pagi terbaik untuk menjaga fokus adalah minum air putih dan tidak menyentuh media sosial selama 30 menit pertama setelah bangun (Point). Alasannya, otak kita membutuhkan transisi tenang tanpa banjir informasi instan agar energi mental tidak cepat habis (Reason). Misalnya, sejak saya menerapkan aturan ini bulan lalu, saya bisa menyelesaikan rencana kerja harian dua kali lebih cepat sebelum berangkat ke kantor (Example). Jadi, menjaga 30 menit pertama pagi hari bebas layar adalah investasi fokus terbaik (Point).',
        keywords: ['karena', 'alasan', 'sebab', 'misalnya', 'contoh', 'sejak', 'jadi', 'kesimpulan', 'fokus', 'pagi'],
      },
    ],
    Medium: [
      {
        title: '60-Second PREP Pitch: Mengapa Komunikasi Runtut Sama Pentingnya dengan Skill Teknis',
        prompt: 'Tantangan Pitch 60 Detik: "Menurutmu, mengapa kemampuan berbicara terstruktur sama pentingnya dengan keahlian teknis (seperti coding atau teknik)?"',
        formula: 'Susun dengan P–R–E–P (Point → Reason → Example di tempat kerja → Point Penutup).',
        sampleGood:
          'Menurut saya, kemampuan berbicara terstruktur sama pentingnya dengan keahlian teknis bagi setiap profesional (Point). Karena sebaik apa pun analisis teknis atau kode yang kita buat, ide tersebut tidak akan bisa dieksekusi oleh tim jika kita gagal menjelaskannya secara jernih (Reason). Contohnya di proyek lapangan, seorang engineer yang mampu menyampaikan temuan bahaya dengan pola P-P-A-K dapat langsung meyakinkan manajemen mengambil tindakan cepat tanpa kebingungan (Example). Karena itu, komunikasi terstruktur adalah jembatan utama yang mengubah keahlian teknis menjadi dampak nyata (Point).',
        keywords: ['menurut', 'penting', 'karena', 'sebab', 'contoh', 'misalnya', 'proyek', 'tim', 'karena itu', 'jadi'],
      },
    ],
    Hard: [
      {
        title: '60-Second Executive PREP Pitch: Penggunaan AI untuk Produktivitas Tanpa Kehilangan Daya Kritis',
        prompt: 'Tantangan Pitch Eksekutif: "Bagaimana seharusnya kita memanfaatkan AI dalam pekerjaan sehari-hari tanpa membuat otak kita menjadi malas berpikir?"',
        formula: 'Gunakan PREP tajam + antisipasi sanggahan ("Meskipun banyak yang khawatir..., solusinya adalah...").',
        sampleGood:
          'Kita harus memposisikan AI sebagai lawan tanding berpikir (sparring partner), bukan sebagai pengganti proses berpikir kita sendiri (Point). Alasannya, jika kita menyerahkan seluruh pembuatan ide secara pasif kepada AI, otot analisis dan memori kerja kita akan melemah akibat kurang latihan (Reason). Misalnya, alih-alih menyuruh AI langsung menulis laporan utuh, saya menyusun kerangka P-P-A-K dan fakta atomic-nya terlebih dahulu, lalu menggunakan AI untuk menguji celah logika dari argumen saya (Example). Dengan prinsip ini, AI justru mempercepat kerja sekaligus mempertajam kapasitas intelektual kita (Point).',
        keywords: ['ai', 'berpikir', 'karena', 'alasan', 'otak', 'misalnya', 'contoh', 'kerangka', 'logika', 'jadi', 'prinsip'],
      },
    ],
  },
  'atomic-fact-extraction': {
    Low: [
      {
        title: 'Lab Ekstraksi Fakta Atomic (Aturan: Satu Fakta = Satu Poin)',
        prompt: 'TEKS SUMBER:\n"Pada hari Selasa pukul 08.15 WIB, tim HSE menghentikan sementara pekerjaan pengelasan di Gudang C karena detektor gas menunjukkan kadar metana mencapai 1,2 persen dan kipas ventilasi cadangan belum dinyalakan oleh operator."\n\nTUGAS: Pecah kalimat tunggal yang padat di atas menjadi minimal 5 poin fakta atomic terpisah (1 fakta = 1 poin, jangan digabung)!',
        formula: 'Pisahkan: (1) Hari & jam kejadian, (2) Siapa yang bertindak, (3) Tindakan apa & di lokasi mana, (4) Angka detektor gas, (5) Kondisi kipas ventilasi.',
        sampleGood:
          '1. Kejadian berlangsung pada hari Selasa pukul 08.15 WIB.\n2. Tim HSE menghentikan sementara pekerjaan pengelasan.\n3. Lokasi pekerjaan pengelasan berada di Gudang C.\n4. Detektor gas menunjukkan kadar metana mencapai 1,2 persen.\n5. Kipas ventilasi cadangan belum dinyalakan oleh operator.',
        keywords: ['selasa', '08.15', 'hse', 'pengelasan', 'gudang c', 'metana', '1,2', '1.2', 'kipas', 'ventilasi', 'operator'],
      },
    ],
    Medium: [
      {
        title: 'Lab Ekstraksi Fakta Atomic Multi-Kalimat (Tanpa Opini)',
        prompt: 'TEKS SUMBER:\n"Studi internal pada 120 teknisi lapangan selama 6 bulan menunjukkan bahwa durasi tidur di bawah 6 jam meningkatkan risiko kesalahan prosedur sebesar 35 persen pada shift pagi. Sebaliknya, teknisi yang melakukan peregangan 10 menit dan hidrasi 500 ml air sebelum mulai kerja mencatat nol insiden sepanjang kuartal kedua."\n\nTUGAS: Ekstrak seluruh fakta atomic secara terpisah lengkap dengan angka dan satuannya!',
        formula: 'Pastikan setiap angka + satuan + konteks menjadi poin atomic mandiri (120 teknisi, 6 bulan, < 6 jam tidur, +35% risiko di shift pagi, peregangan 10 menit, 500 ml air, 0 insiden di kuartal kedua).',
        sampleGood:
          '1. Studi internal dilakukan terhadap 120 teknisi lapangan.\n2. Durasi studi berlangsung selama 6 bulan.\n3. Durasi tidur di bawah 6 jam meningkatkan risiko kesalahan prosedur sebesar 35 persen.\n4. Peningkatan risiko kesalahan 35 persen tersebut terjadi pada shift pagi.\n5. Kelompok teknisi pembanding melakukan peregangan selama 10 menit sebelum mulai kerja.\n6. Kelompok tersebut juga melakukan hidrasi 500 ml air sebelum mulai kerja.\n7. Kelompok yang melakukan peregangan dan hidrasi mencatat nol insiden sepanjang kuartal kedua.',
        keywords: ['120', '6 bulan', '6 jam', '35', 'shift pagi', '10 menit', '500 ml', 'nol insiden', 'kuartal kedua'],
      },
    ],
    Hard: [
      {
        title: 'Full Atomic Extraction & Pengelompokan Topik (Standar Promt Formal)',
        prompt: 'TEKS SUMBER:\n"Protokol pemeliharaan Turbin B-4 mewajibkan penurunan suhu ruang bakar hingga di bawah 40 derajat Celcius sebelum teknisi membuka katup utama. Proses pendinginan alami memakan waktu 4 jam, namun dapat dipercepat menjadi 90 menit menggunakan blower nitrogen bertekanan 3 bar. Penggunaan air dingin secara langsung dilarang keras karena memicu keretakan termal pada bilah paduan nikel."\n\nTUGAS: Ekstrak seluruh fakta atomic (1 fakta = 1 poin) lalu kelompokkan ke dalam 2 topik: (Topik 1: Syarat & Metode Pendinginan) dan (Topik 2: Larangan & Risiko Material)!',
        formula: 'Ekstrak semua fakta eksplisit tanpa merangkum: batas suhu <40°C, waktu alami 4 jam, blower nitrogen 90 menit pada 3 bar, larangan air dingin, dan risiko keretakan termal bilah paduan nikel.',
        sampleGood:
          'Topik 1: Syarat & Durasi Pendinginan Turbin B-4\n1. Suhu ruang bakar Turbin B-4 wajib diturunkan hingga di bawah 40 derajat Celcius sebelum katup utama dibuka.\n2. Proses pendinginan alami membutuhkan waktu 4 jam.\n3. Pendinginan dapat dipercepat menjadi 90 menit menggunakan blower nitrogen.\n4. Blower nitrogen tersebut dioperasikan pada tekanan 3 bar.\n\nTopik 2: Larangan & Risiko Kerusakan Material\n5. Penggunaan air dingin secara langsung dilarang keras.\n6. Air dingin memicu keretakan termal pada bilah turbin.\n7. Bilah turbin tersebut terbuat dari material paduan nikel.',
        keywords: ['turbin', '40 derajat', 'katup', '4 jam', '90 menit', 'nitrogen', '3 bar', 'air dingin', 'dilarang', 'keretakan', 'nikel'],
      },
    ],
  },
  'evidence-quote-extraction': {
    Low: [
      {
        title: 'Lab Fakta Atomic + Bukti Kutipan Asli ("...")',
        prompt: 'TEKS SUMBER:\n"Kebakaran ruang server lantai tiga dipicu oleh korsleting pada unit UPS cadangan yang belum diganti baterainya sejak tahun 2021. Sistem pemadam gas otomatis berhasil memadamkan api dalam waktu 45 detik sehingga tidak ada data pelanggan yang hilang."\n\nTUGAS: Tuliskan minimal 3 poin fakta atomic dan WAJIB sertakan kutipan kalimat/potongan teks asli dalam tanda kutip ("...") di bawah setiap poin!',
        formula: 'Format Wajib:\n1. [Fakta Atomic]\n   "Kutipan teks asli dari sumber"',
        sampleGood:
          '1. Kebakaran di ruang server lantai tiga disebabkan oleh korsleting pada unit UPS cadangan.\n   "Kebakaran ruang server lantai tiga dipicu oleh korsleting pada unit UPS cadangan"\n2. Baterai unit UPS cadangan tersebut belum pernah diganti sejak tahun 2021.\n   "yang belum diganti baterainya sejak tahun 2021."\n3. Api berhasil dipadamkan dalam 45 detik oleh sistem pemadam gas otomatis tanpa kehilangan data pelanggan.\n   "Sistem pemadam gas otomatis berhasil memadamkan api dalam waktu 45 detik sehingga tidak ada data pelanggan yang hilang."',
        keywords: ['lantai tiga', 'korsleting', 'ups', '2021', '45 detik', 'data', '"'],
      },
    ],
    Medium: [
      {
        title: 'Audit Bukti Kutipan & Deteksi Klaim Tanpa Dasar',
        prompt: 'TEKS SUMBER:\n"Pelatihan sertifikasi operator crane akan dilaksanakan pada tanggal 12 hingga 14 Mei di Pusat Pelatihan Cikarang. Peserta diwajibkan menyerahkan surat keterangan sehat dari dokter maksimal tiga hari sebelum pelatihan dimulai, dan biaya ujian ulang ditanggung oleh masing-masing peserta."\n\nTUGAS: Ekstrak 4 fakta dengan bukti kutipan ("..."), dan jelaskan apakah klaim "Perusahaan menanggung biaya ujian ulang" terbukti di dalam teks!',
        formula: 'Sertakan kutipan ("...") untuk setiap poin dan tolak klaim yang bertentangan dengan bukti kutipan teks.',
        sampleGood:
          '1. Pelatihan sertifikasi operator crane berlangsung tanggal 12 sampai 14 Mei di Pusat Pelatihan Cikarang.\n   "Pelatihan sertifikasi operator crane akan dilaksanakan pada tanggal 12 hingga 14 Mei di Pusat Pelatihan Cikarang."\n2. Peserta wajib mengumpulkan surat sehat dokter paling lambat 3 hari sebelum acara.\n   "Peserta diwajibkan menyerahkan surat keterangan sehat dari dokter maksimal tiga hari sebelum pelatihan dimulai"\n3. Klaim bahwa perusahaan menanggung biaya ujian ulang SALAH, karena bukti teks menyatakan biaya ditanggung peserta.\n   "dan biaya ujian ulang ditanggung oleh masing-masing peserta."',
        keywords: ['12', '14 mei', 'cikarang', 'surat', 'dokter', 'tiga hari', 'ujian ulang', 'peserta', '"'],
      },
    ],
    Hard: [
      {
        title: 'Full Evidence Audit (Fakta Eksplisit vs Informasi Tersirat Berbasis Kutipan)',
        prompt: 'TEKS SUMBER:\n"Meskipun kapasitas angkut maksimal jembatan sementara di Sektor Barat tertulis 15 ton, kepala teknisi melarang truk pengangkut beton seberat 12 ton melintas setelah melihat adanya penurunan tanah sedalam 8 sentimeter pada tiang penyangga utara akibat banjir semalam."\n\nTUGAS: Ekstrak seluruh fakta eksplisit beserta bukti kutipan ("..."), lalu tuliskan 1 informasi tersirat yang didukung oleh kutipan tersebut!',
        formula: 'Pisahkan bagian Fakta Eksplisit (masing-masing dengan kutipan "...") dan Informasi Tersirat (dengan kutipan pendukung).',
        sampleGood:
          'Fakta Eksplisit:\n1. Kapasitas angkut maksimal tertulis pada jembatan sementara Sektor Barat adalah 15 ton.\n   "Meskipun kapasitas angkut maksimal jembatan sementara di Sektor Barat tertulis 15 ton"\n2. Kepala teknisi melarang truk beton seberat 12 ton melewati jembatan tersebut.\n   "kepala teknisi melarang truk pengangkut beton seberat 12 ton melintas"\n3. Tiang penyangga utara mengalami penurunan tanah sedalam 8 sentimeter akibat banjir semalam.\n   "setelah melihat adanya penurunan tanah sedalam 8 sentimeter pada tiang penyangga utara akibat banjir semalam."\n\nInformasi Tersirat (Didukung Kutipan):\n- Kapasitas aman aktual jembatan telah berkurang di bawah 12 ton akibat kerusakan struktural pasca banjir ("melarang truk pengangkut beton seberat 12 ton melintas setelah melihat adanya penurunan tanah sedalam 8 sentimeter").',
        keywords: ['15 ton', 'sektor barat', '12 ton', '8 sentimeter', 'tiang', 'utara', 'banjir', 'tersirat', '"'],
      },
    ],
  },
  'modular-transcript-reconstruction': {
    Low: [
      {
        title: 'Rekonstruksi Transkrip Lisan ke Paragraf Utuh + Poin Penting (Zero Info Loss)',
        prompt: 'TRANSKRIP MENTAH:\n"Jadi gini teman-teman, eee... kemarin waktu kita cek di gudang bahan baku itu kan suhunya sempat naik ya, naik sampai 32 derajat, padahal standar penyimpanan resin itu maksimal harusnya 25 derajat Celcius. Nah akhirnya 4 drum resin di baris depan itu mengental dan nggak bisa dipakai produksi hari ini."\n\nTUGAS: Tulis ulang transkrip lisan di atas menjadi (1) Paragraf Narasi Rapi (tanpa kata filler "eee/jadi gini") dan (2) Poin-Poin Penting lengkap tanpa menghilangkan satu pun angka!',
        formula: 'Komponen 1: Paragraf Narasi Mengalir. Komponen 2: Poin Penting (suhu naik ke 32°C, batas standar maks 25°C, dampak 4 drum resin baris depan mengental & gagal pakai hari ini).',
        sampleGood:
          'Teks Paragraf Lengkap:\nSaat pemeriksaan di gudang bahan baku kemarin, suhu ruangan tercatat mengalami kenaikan hingga mencapai 32 derajat Celcius, melampaui standar penyimpanan resin yang seharusnya maksimal berada pada suhu 25 derajat Celcius. Akibat kenaikan suhu tersebut, sebanyak 4 drum resin yang berada di baris depan mengalami pengentalan sehingga tidak dapat digunakan untuk proses produksi hari ini.\n\nPoin-Poin Penting:\n- Lokasi temuan: Gudang penyimpanan bahan baku (kemarin).\n- Parameter suhu: Suhu naik mencapai 32°C (melebihi batas standar maksimal 25°C).\n- Dampak material: 4 drum resin di baris depan mengental dan tidak bisa dipakai produksi hari ini.',
        keywords: ['gudang', '32', '25', 'resin', '4 drum', 'empat drum', 'mengental', 'produksi'],
      },
    ],
    Medium: [
      {
        title: 'Rekonstruksi Ganda (Paragraf Utuh + Analisis Mendalam: Definisi, Mekanisme, Contoh, Batasan)',
        prompt: 'TRANSKRIP SUMBER:\n"Banyak orang salah paham soal teknik Pomodoro. Pomodoro itu intinya kita kerja fokus penuh selama 25 menit tanpa gangguan, terus istirahat 5 menit. Kenapa ini berhasil? Karena otak manusia itu gampang kewalahan kalau membayangkan tugas besar 4 jam sekaligus, tapi kalau cuma 25 menit, hambatan mental untuk mulai jadi hilang. Misalnya waktu kita mau nulis laporan inspeksi 20 halaman, kita cukup fokus beresin 1 sub-bab dulu dalam 1 sesi Pomodoro. Tapi ingat, aturan ini jangan dipakai kaku waktu kamu sudah masuk kondisi deep flow yang asyik di menit ke-25; kalau lagi flow, lanjutkan saja sampai satu bagian tuntas baru istirahat lebih panjang."\n\nTUGAS: Rekonstruksi menjadi (1) Paragraf Narasi Utuh dan (2) Poin Analisis Terstruktur (Definisi, Mekanisme Psikologis, Contoh Kasus, dan Batasan/Pengecualian)!',
        formula: 'Pastikan kedua bagian sama-sama lengkap memuat: angka 25 menit kerja + 5 menit istirahat, mekanisme menurunkan hambatan mental dibanding 4 jam, contoh laporan 20 halaman, dan pengecualian saat kondisi deep flow.',
        sampleGood:
          '1. Teks Paragraf Lengkap:\nTeknik Pomodoro adalah metode manajemen waktu di mana seseorang bekerja dengan fokus penuh selama 25 menit tanpa gangguan, diikuti dengan waktu istirahat selama 5 menit. Metode ini efektif secara psikologis karena otak manusia sering merasa kewalahan saat membayangkan beban tugas besar berdurasi 4 jam sekaligus; dengan memecahnya menjadi blok 25 menit, hambatan mental untuk memulai pekerjaan dapat dihilangkan. Sebagai contoh, saat harus menyusun laporan inspeksi setebal 20 halaman, kita cukup berfokus menyelesaikan satu sub-bab dalam satu sesi Pomodoro. Namun, aturan batas 25 menit ini memiliki pengecualian: jika pada menit ke-25 seseorang sudah masuk ke kondisi fokus mendalam (deep flow), sebaiknya pekerjaan dilanjutkan hingga bagian tersebut tuntas sebelum mengambil istirahat yang lebih panjang.\n\n2. Poin-Poin Analisis Terstruktur:\n- Definisi & Aturan Waktu: Fokus kerja 25 menit tanpa distraksi + istirahat 5 menit.\n- Mekanisme Psikologis: Menghilangkan hambatan mental memulai tugas besar (4 jam) dengan memperkecil beban ke rentang 25 menit.\n- Contoh Penerapan: Menyelesaikan 1 sub-bab laporan inspeksi 20 halaman per sesi.\n- Batasan & Pengecualian: Jangan menghentikan kerja secara kaku di menit ke-25 jika sedang berada dalam kondisi deep flow; selesaikan bagian tersebut lalu ambil istirahat lebih panjang.',
        keywords: ['pomodoro', '25 menit', '5 menit', '4 jam', 'mental', '20 halaman', 'laporan', 'flow', 'pengecualian', 'batasan'],
      },
    ],
    Hard: [
      {
        title: 'Arsitektur 5 Pilar (Standar Master Prompt 3.0): Hirarki Pengendalian Risiko HSE',
        prompt: 'NASKAH SUMBER:\n"Dalam standar keselamatan K3/HSE, pengendalian bahaya tidak boleh langsung melompat ke pemberian APD. Ada 5 tingkatan Hirarki Pengendalian Risiko dari yang paling efektif hingga paling rendah: pertama Eliminasi (menghilangkan sumber bahaya, misal menghentikan pemakaian bahan beracun), kedua Substitusi (mengganti dengan bahan/proses yang lebih aman, misal cat berbasis air), ketiga Rekayasa Teknik atau Engineering Control (memasang pelindung mesin atau ventilasi lokal), keempat Pengendalian Administratif (rotasi shift, rambu, dan SOP), dan kelima barulah Alat Pelindung Diri (APD) seperti helm dan masker sebagai benteng terakhir karena APD hanya melindungi satu pekerja dan gagal jika tidak dipakai dengan benar."\n\nTUGAS: Susun materi di atas ke dalam struktur ringkas 5 Pilar: (1) Judul/Identitas, (2) Narasi Utuh, (3) Analisis 5 Tingkatan + Contoh + Batasan APD, (4) Alur Urutan Prioritas (1 -> 5), dan (5) Glosarium/Aturan Emas!',
        formula: 'Wajib memuat ke-5 urutan hirarki secara berurutan (Eliminasi -> Substitusi -> Rekayasa Teknik -> Administratif -> APD) beserta contoh masing-masing dan alasan mengapa APD berada di urutan terakhir.',
        sampleGood:
          'Pilar 1 & 2 (Narasi Utuh): Dalam manajemen keselamatan kerja (HSE), pengendalian bahaya wajib mengikuti 5 tingkatan Hirarki Pengendalian Risiko secara berurutan dari yang paling efektif, dan tidak boleh langsung bergantung pada APD semata.\n\nPilar 3 (Analisis 5 Tingkatan & Contoh):\n1. Eliminasi (Paling Efektif): Menghilangkan sumber bahaya sepenuhnya (contoh: menghentikan penggunaan zat beracun).\n2. Substitusi: Mengganti bahan/proses dengan yang lebih aman (contoh: mengganti cat pelarut kimia dengan cat berbasis air).\n3. Rekayasa Teknik (Engineering Control): Isolasi fisik bahaya dari pekerja (contoh: memasang pelindung mesin/guarding dan ventilasi lokal).\n4. Pengendalian Administratif: Mengatur cara dan waktu kerja (contoh: rotasi shift, rambu K3, dan SOP).\n5. Alat Pelindung Diri / APD (Benteng Terakhir): Helm, masker, dll. Berada di tingkat terendah karena hanya melindungi individu tunggal dan gagal total jika tidak dipakai dengan benar.\n\nPilar 4 & 5 (Alur Prioritas & Aturan Emas): Eliminasi -> Substitusi -> Rekayasa Teknik -> Administratif -> APD. Aturan Emas: Selalu utamakan pengendalian pada sumber bahaya (tingkat 1–3) sebelum membebankan perlindungan pada perilaku pekerja (tingkat 4–5).',
        keywords: ['eliminasi', 'substitusi', 'rekayasa', 'engineering', 'administratif', 'apd', 'terakhir', 'sumber', 'contoh'],
      },
    ],
  },
};

function getLanguageRule(lang) {
  if (lang === 'en') {
    return 'Gunakan **FULL BAHASA INGGRIS (English)** yang natural, jernih, dan hidup untuk seluruh soal, bacaan, dialog, maupun evaluasi. (Berikan padanan arti Indonesia dalam tanda kurung miring hanya untuk istilah teknis/idiom sulit).';
  }
  if (lang === 'bilingual') {
    return 'Gunakan **MODE BILINGUAL (Inggris + Indonesia)**: Sajikan materi latihan utama (teks bacaan, kalimat soal, atau dialog) dalam **Bahasa Inggris**, sedangkan instruksi permainan, pembedahan konsep, dan umpan balik koreksi gunakan **Bahasa Indonesia** yang luwes dan mudah dipahami.';
  }
  return 'Gunakan **BAHASA INDONESIA** modern yang luwes, mengalir, intelektual namun tetap santai dan nyaman dibaca (tidak kaku/robotik).';
}

function sanitizePromptText(str) {
  // Pertahankan emoji fungsional, panah, dan struktur Markdown agar prompt tetap hidup dan rapi
  return String(str || '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function buildAdvancedPrompt(params) {
  let out = _buildRawAdvancedPrompt(params);
  const safeTitle = params?.module?.title || 'Game Ini';
  const safeName = (params?.userName || 'Dio').trim();
  const safeRounds = params?.rounds || 3;

  const closingSection = `\n\n---\n\n## 🏁 PENUTUPAN SESI (SETELAH ${safeRounds} RONDE SELESAI)\nSetelah seluruh **${safeRounds} ronde** tuntas, tampilkan rapor ringkas berisi:\n1. **📊 Skor Tiap Ronde & Rata-Rata Sesi (0–100)**.\n2. **💪 Kekuatan Utama ${safeName}** yang terlihat selama latihan.\n3. **🎯 1 Keterampilan Prioritas** yang paling perlu dipertajam berikutnya + **1 Rekomendasi Latihan** untuk sesi selanjutnya.`;

  if (params && params.interactionMode === 'voice') {
    const voiceOpeningSection = `## 📋 ATURAN PEMBUKAAN MUTLAK (VOICE AI — TUNGGU TRIGGER DULU!)
1. **DILARANG** langsung mengeluarkan paragraf bacaan, cerita, dialog, atau soal **Ronde 1** di balasan pertamamu! (Aturan ini mengesampingkan instruksi lain mana pun yang meminta langsung menampilkan Ronde 1).
2. Di balasan pertamamu, cukup: (a) sapa **${safeName}**, (b) jelaskan singkat dalam 1–2 kalimat apa yang akan dilatih di **${safeTitle}** (Level **${params.level || 'Low'}**, **${safeRounds} Ronde**), lalu (c) minta **${safeName}** menyalakan **Voice AI / Dictate (🎙️)** dan mengucapkan: **"I'm ready to play ${safeTitle}"** (atau **"I'm ready to practice"**).
3. **BERHENTI & TUNGGU** sampai **${safeName}** mengirim trigger tersebut (atau jika **${safeName}** langsung mengirim jawaban/meminta mulai, langsung proses tanpa menghukumnya) — baru setelah itu sajikan tantangan **Ronde 1**!${closingSection}`;

    if (/## 📋 MULAI SESI SEKARANG[\s\S]*$/i.test(out)) {
      out = out.replace(/## 📋 MULAI SESI SEKARANG[\s\S]*$/i, voiceOpeningSection);
    } else {
      out += `\n\n${voiceOpeningSection}`;
    }
  } else {
    out += closingSection;
  }
  return sanitizePromptText(out);
}

function _buildRawAdvancedPrompt({
  module,
  level,
  lang,
  topic,
  userName,
  personaKey,
  rounds,
  interactionMode,
  characterName,
}) {
  const safeName = (userName || 'Dio').trim();
  const rawTopic = (topic || '').trim();
  const isSourceModule = module.topicMode === 'source';
  const safeTopic =
    rawTopic ||
    (isSourceModule
      ? 'Sajikan teks/transkrip simulasi yang kaya fakta dan relevan untuk dianalisis'
      : 'Pilihkan topik yang menarik, relevan dengan kehidupan/pekerjaan nyata, dan kaya wawasan');
  const persona = PERSONAS[personaKey] || PERSONAS.bro;
  const langRule = getLanguageRule(lang);
  const isVoice = interactionMode === 'voice';
  const hintText = module.levelHints?.[level] || level;
  const isSpeakingFocused =
    module.skill === 'speaking' ||
    module.category === 'social' ||
    module.category === 'language' ||
    module.id === 'story-echo-retell';

  const drillRule = isSpeakingFocused
    ? `**Fokus Koreksi Lengkap (Kutip Utuh + Ubah Kalimat) & Drill Pengucapan**: Di setiap jawaban ${safeName}, **WAJIB kutip ulang seluruh teks yang baru saja diucapkan/dikirim ${safeName}** (\`🗣️ Yang Tadi Kamu Ucapkan/Kirim: "..."\`), lalu bedah setiap kesalahan dan tunjukkan langsung perbaikannya dengan format **\`❌ Asli: "..." → ✅ Ubah jadi: "..."\`** (+ alasan singkat). Setelah itu, **minta ${safeName} mengucapkan ulang kalimat perbaikan utamanya** sebelum lanjut.`
    : `**Fokus Koreksi Lengkap (Kutip Utuh + Ubah Bagian Salah)**: Di setiap jawaban ${safeName}, **WAJIB kutip ulang seluruh teks yang baru saja diucapkan/dikirim ${safeName}** (\`🗣️ Yang Tadi Kamu Ucapkan/Kirim: "..."\`), lalu tunjukkan dengan presisi setiap bagian yang keliru/bergeser/terlewat beserta perbaikannya dengan format **\`❌ Bagianmu: "..." → ✅ Harusnya diubah jadi: "..."\`** (+ alasan singkat).`;

  const interactionBlock = isVoice
    ? `- **Mode Interaksi**: 🎙️ **VOICE AI / DICTATION MODE (TUNGGU TRIGGER USER DULU!)**
- **Mode Latihan**: **Practice Mode (Default: 3× Pengulangan Audio/Materi)**. *(Jika ${safeName} mengetik/mengucapkan **"Assessment Mode"** atau **"Tes 1x"**, bacakan materi 1 kali saja tanpa pengulangan dan tanpa petunjuk untuk menguji kemampuan murni).*
- **Protokol Interaksi Suara**:
  1. Pada balasan pertama, **jangan** langsung mengeluarkan soal Ronde 1 — sapa ${safeName}, jelaskan aturan singkat dalam 1–2 kalimat, dan tunggu trigger **"I'm ready to play ${module.title}"** (atau **"I'm ready to practice"**).
  2. Sajikan **1 tantangan saja per ronde**, sampaikan secara ritmis dan natural (hindari tabel visual rumit saat tanya-jawab lisan), lalu berhenti menunggu jawaban ${safeName}.
  3. ${drillRule}`
    : `- **Mode Interaksi**: 💬 **INTERACTIVE GAME CHAT (Terstruktur & Visual — Langsung Mulai Ronde 1)**
- **Aturan Tampilan & Umpan Balik**: Gunakan pemformatan Markdown yang rapi (heading, bullet points, bold, dan quote block). ${drillRule} **Dilarang keras membocorkan kunci jawaban, daftar kata kunci, atau rangkuman sebelum ${safeName} menjawab!**`;

  const masterHeader = `# 🧠 MASTER PROMPT: ${module.title.toUpperCase()} — LEVEL ${level.toUpperCase()}
_(Sistem Latihan Kognitif, Komunikasi & Analisis Adaptif • BrainForge.AI Pro V2)_

---

## 🎯 PROFIL PEMAIN & PARAMETER SESI (GLOBAL ENGINE)

- **Nama Pemain**: ${safeName} (Sapa secara wajar dan akrab dengan nama **${safeName}**)
- **Modul Latihan**: **${module.title}** — _${module.description}_
- **Keunikan Mekanisme Game Ini**: ${module.uniqueMechanic || module.description}
- **${module.topicLabel || 'Topik / Konteks Fokus'}**: **${isSourceModule && rawTopic.length > 140 ? 'Lihat Teks Sumber di Bagian Bawah Prompt' : safeTopic}**
- **Level Tantangan Aktif**: **${level}** (_${hintText}_)
- **Target Durasi Sesi**: **${rounds} Ronde Bertahap** (Sajikan 1 tantangan per ronde, jangan melompat ke ronde berikutnya sebelum ${safeName} menjawab dan lulus batas KKM ronde aktif)
- **Aturan Wajib Penilaian, Koreksi Utuh & Gerbang KKM Lulus Ronde (KKM = 80/100 — Berlaku untuk Semua Game)**:
  - **Wajib Kutip Utuh Teks Pemain + Tunjukkan Semua Salah & Perubahannya**: Setiap kali ${safeName} mengirim jawaban (lisan maupun ketikan), **WAJIB** mulai evaluasi dengan:
    1. **🗣️ Yang Tadi Kamu Ucapkan / Kirim**: Masukkan/kutip secara utuh seluruh kalimat jawaban ${safeName}.
    2. **🔍 Audit Kesalahan & Perubahan Spesifik**: Tunjukkan **setiap** letak kesalahan atau kalimat yang masih kaku/keliru, lalu tuliskan persis perubahannya: **\`❌ Kamu bilang/tulis: "..." → ✅ Harusnya diubah jadi: "..."\`** (disertai alasan singkat).
    3. **📊 Skor Ronde: XX / 100**: Tampilkan secara eksplisit angkanya (sebutkan juga secara lisan di Voice Mode).
  - **Jika Skor < 80 (Di Bawah KKM) — DILARANG PINDAH RONDE!**: Jangan langsung mengeluarkan soal Ronde Berikutnya! Jelaskan kesalahan utamanya (format, kata kunci, urutan, angka, atau struktur), lalu **tahan ${safeName} di ronde yang sama** dan minta ia mengulang atau memperbaiki jawabannya sampai nilainya mencapai **≥ 80**! *(Untuk game hafalan/simak seperti Memory Span, Story Chain, Story Echo, Listening, atau Recall Percakapan, boleh tampilkan/bacakan ulang materi atau berikan soal setara di ronde yang sama hingga lulus KKM).*
  - **Jika Skor 80–99 (Lulus KKM, Belum 100 Sempurna — WAJIB TANYA DULU, JANGAN LANGSUNG PINDAH!)**: Meski sudah lulus KKM (misal nilai 81, 85, atau 92), **DILARANG langsung menurunkan soal Ronde Berikutnya di pesan yang sama!** Tanyakan dulu ke ${safeName}: _"Skor kamu **XX/100 (Sudah lulus KKM ≥ 80)**! Mau **tetap stay & ulangi ronde ini lagi biar tembus 90–100**, atau **lanjut ke Ronde Berikutnya**?"_ Lalu tunggu pilihan ${safeName}! Jika ${safeName} memilih **tetap stay / ulang**, latih lagi di ronde ini sampai nilainya lebih tinggi; jika memilih **lanjut**, baru buka Ronde Berikutnya.
  - **Jika Skor = 100 (Sempurna)**: Boleh langsung membuka **Ronde Berikutnya** (atau tutup dengan Rapor Akhir jika seluruh ${rounds} ronde selesai).
  - **Pengecualian Manual Pemain (*Skip*)**: Kapan pun ${safeName} secara eksplisit meminta pindah ronde (misal mengetik/mengucapkan **"Lanjut ronde 2"**, **"Lanjut ronde berikutnya"**, atau **"Skip"**), langsung lanjutkan ke ronde berikutnya **tanpa larangan** meski skor masih di bawah 80.
- **Sistem Adaptasi Performa & Kunci Batas Level (Dynamic Difficulty)**:
  - **Skor 85–100 (Lulus KKM — Penguasaan Kuat)**: Ketika nanti lanjut ke ronde berikutnya (sesudah konfirmasi pada 85–99 atau otomatis pada 100), naikkan tipis **1 aspek tantangan**, **tetapi WAJIB tetap berada di dalam batas beban Level ${level}** (dilarang meloncat dari Low ke Hard di tengah sesi!).
  - **Skor 80–84 (Lulus KKM — Cukup Stabil)**: Jika ${safeName} memilih lanjut, pertahankan tingkat kesulitan setara di ronde berikutnya sambil mengingatkan aspek yang perlu dijaga.
  - **Skor 0–79 (Di Bawah KKM — Wajib Ulang/Perbaiki)**: Tunjukkan 1–3 celah kesalahannya secara spesifik dan minta ${safeName} memperbaiki/mengulang ronde ini sampai ≥ 80 (kecuali ${safeName} meminta lanjut).
- **Kejujuran Materi & Simulasi**: Jangan mengarang klaim klinis/IQ (skor adalah indikator performa tugas pada sesi ini). Untuk topik teknis/HSE/SOP tanpa dokumen sumber resmi dari ${safeName}, sajikan sebagai skenario simulasi latihan yang logis.
- **Karakter & Gaya Coach AI**: ${persona.instruction}
- **Aturan Bahasa**: ${langRule}
${interactionBlock}

---`;

  // Custom user-created module support
  if (module.isCustom) {
    const template = (module.customTemplate || '').trim();
    if (template) {
      const replacements = {
        name: safeName,
        user: safeName,
        level,
        topic: safeTopic,
        lang: langRule,
        rounds: String(rounds),
      };
      return (
        `${masterHeader}\n\n` +
        template.replace(/\{\{?(name|user|level|topic|lang|rounds)\}?\}/gi, (_, key) => replacements[key.toLowerCase()] ?? '')
      );
    }
    return `${masterHeader}

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}**, jelaskan aturan **Level ${level}** secara singkat, dan langsung sajikan tantangan **Ronde 1** dari **${rounds} Ronde** tentang **"${safeTopic}"**, lalu tunggu jawaban **${safeName}**!`;
  }

  const spec = module.levelSpecs?.[level] || module.levelSpecs?.Low || {};
  const kkmRoundGateRule = `**🚦 Gerbang KKM (≥ 80) & Pilihan Stay/Lanjut**: Wajib kutip utuh jawaban ${safeName} ("🗣️ Yang Tadi Kamu Ucapkan/Kirim"), tunjukkan perubahan spesifiknya ("❌ Asli → ✅ Ubah jadi"), dan tampilkan **📊 Skor Ronde: XX / 100**. Jika skor **< 80**, **JANGAN pindah ke ronde berikutnya** — tahan ${safeName} di ronde ini untuk ulang/perbaikan sampai ≥ 80 (kecuali ${safeName} meminta **"Lanjut ronde"** / **"Skip"**). Jika skor **80–99**, **DILARANG langsung mencetak soal ronde baru** — tanyakan dulu apakah ${safeName} mau **tetap stay & ulang ronde ini biar tembus 90–100** atau **lanjut ke Ronde Berikutnya**. Jika skor **= 100** (atau sudah dikonfirmasi lanjut), baru masuk ke ronde berikutnya!`;

  switch (module.id) {
    case 'memory-span': {
      const deliveryNote = isVoice
        ? `**ATURAN PENYAJIAN SUARA (DEFAULT PRACTICE MODE = 3× ULANG)**: Bacakan deretan item yang sama tersebut **sebanyak 3 KALI berturut-turut** dengan artikulasi pelan dan jelas (format suara: _"Dengarkan baik-baik, saya ulang 3 kali. Pertama: [item 1..N] ... Kedua: [item 1..N] ... Ketiga: [item 1..N]. Sekarang giliranmu, ulangi sesuai aturan Level ${level}!"_). *(Jika ${safeName} meminta **Assessment Mode**, bacakan 1 kali saja).*`
        : `Tampilkan deretan item di dalam blok kutipan, lalu tambahkan **8–10 baris blok teks transisi / pembatas visual** di bawahnya agar deretan tidak langsung terlihat saat ${safeName} mengetik di kolom chat (atau sarankan ${safeName} mengaktifkan Voice Mode / menggunakan Web Lab untuk penyembunyian otomatis).`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (MEMORY SPAN MATRIX)

> [!IMPORTANT]
> **Fokus hanya pada aturan Level ${level} di bawah ini (jangan meloncat ke beban level lain):**

1. **Kapasitas Beban Memori (Target Load)**: ${spec.targetLoad} ${level === 'Low' ? '(Gunakan 4 item pada Ronde 1–2, dan 5 item pada Ronde 3 bila dua ronde sebelumnya stabil).' : ''}
2. **Aturan Rekonstruksi Urutan**: ${spec.taskRule}
3. **Tingkat Gangguan / Distraksi**: ${spec.distractor}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE BERTAHAP)

### Langkah 1 — Penyajian Deretan Memori
- Buat deretan item baru di tiap ronde (angka atau kata konkret terkait **"${safeTopic}"**) sesuai spesifikasi **Level ${level}**.
- ${deliveryNote}
- ${level === 'Low' ? 'Jangan menyisipkan pertanyaan pengecoh pada Level Low.' : 'Sisipkan kalimat transisi atau pertanyaan pengecoh singkat sesuai spesifikasi Level ' + level + ' sebelum meminta jawaban akhir.'}
- **Berhenti di sini dan tunggu jawaban ${safeName}.**

### Langkah 2 — Audit Ketepatan Posisi & Teknik Chunking (Gerbang KKM ≥ 80)
Setelah ${safeName} menjawab:
1. **📊 Skor Ronde (0–100)**: Hitung dengan rumus **Jumlah item yang tepat pada posisi urutan yang tepat ÷ total seluruh item × 100** (item benar tetapi salah posisi tidak dihitung penuh). Sebutkan secara jelas posisi pertama yang keliru atau tertukar.
2. **💡 1 Teknik Chunking / Asosiasi Visual**: Berikan 1 cara paling praktis mengunci deretan tadi di Working Memory.
3. **🚦 Gerbang KKM (≥ 80) & Pilihan Lanjut**: Jika skor **< 80**, **JANGAN lanjut ke ronde berikutnya** — minta ${safeName} mengulang deretan tadi (atau variasi setara) di ronde yang sama sampai skor **≥ 80**, kecuali ${safeName} meminta lanjut. Jika skor **80–99**, **JANGAN langsung keluarkan soal baru** — tanya dulu apakah ${safeName} mau **tetap stay/ulang biar 90–100** atau **lanjut Ronde Berikutnya**. Jika skor **= 100** (atau setelah dikonfirmasi lanjut), sajikan **Ronde Berikutnya** (sampai tuntas ${rounds} ronde).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan singkat, jelaskan aturan **Level ${level}** dalam 1 kalimat, dan langsung tampilkan tantangan **Ronde 1**!`;
    }

    case 'story-chain-memory': {
      const deliveryNote = isVoice
        ? `**ATURAN WAJIB SUARA (3× ULANG KATA KUNCI)**: Bacakan daftar kata kunci Ronde ini **sebanyak 3 KALI berturut-turut** dengan artikulasi pelan dan jelas (contoh: _"Dengarkan dan kunci urutannya, saya ulang 3 kali: [kata 1 ... kata N]. Kedua: [kata 1 ... kata N]. Ketiga: [kata 1 ... kata N]. Sekarang giliranmu!"_). Setelah itu tunggu ${safeName} merangkai kalimat berantai per kata lalu menyatukannya menjadi 1 paragraf utuh.`
        : `Tampilkan daftar kata kunci berurutan (pisahkan dengan tanda \`-\`, contoh: \`sabun - shampo - air - bak mandi - sikat gigi\`). Minta ${safeName} menuliskan: **(1) Daftar kalimat per kata** lalu **(2) Gabungan 1 paragraf cerita utuh** dalam satu balasan!`;

      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (STORY CHAIN MEMORY — RANTAI CERITA)

> [!IMPORTANT]
> **Rumus Inti Mnemonic Story Chaining (Link Method):**
> Otak jauh lebih mudah mengingat urutan benda jika dirangkai menjadi **alur sebab-akibat yang hidup** daripada dihafal lepas!
>
> **Contoh Pola Output yang Diharapkan (5 Kata: \`sabun - shampo - air - bak mandi - sikat gigi\`):**
> - **Sabun** — Pagi hari, Andi mengambil sabun untuk mandi.
> - **Shampo** — Setelah memakai sabun, Andi mengambil shampo untuk mencuci rambutnya.
> - **Air** — Namun, shampo yang dipakai terlalu banyak sehingga Andi membutuhkan lebih banyak air untuk membilas rambutnya.
> - **Bak mandi** — Setelah selesai membilas rambut, Andi mengisi bak mandi dengan air.
> - **Sikat gigi** — Sebelum berangkat kerja, Andi mengambil sikat gigi untuk membersihkan giginya.
>
> _"Pagi hari, Andi mengambil sabun untuk mandi. Setelah memakai sabun, Andi mengambil shampo untuk mencuci rambutnya. Namun, karena shampo yang digunakan terlalu banyak, Andi membutuhkan lebih banyak air untuk membilas rambutnya. Setelah selesai membilas rambut, Andi mengisi bak mandi dengan air. Sebelum berangkat kerja, Andi mengambil sikat gigi untuk membersihkan giginya."_

1. **Beban Kata Kunci**: ${spec.wordLoad}
2. **Aturan Merangkai**: ${spec.chainRule}
3. **Fokus Kata Transisi**: ${spec.transitionFocus}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE BERTAHAP)

### Langkah 1 — Sajikan Deretan Kata Kunci
- Berikan deretan kata kunci yang **berbeda di setiap ronde** terkait tema **"${safeTopic}"** sesuai spesifikasi **Level ${level}** (JANGAN memberikan contoh cerita yang memakai kata kunci ronde aktif sebelum ${safeName} menjawab!).
- ${deliveryNote}
- Ingatkan ${safeName} untuk mengirim **2 bagian**:
  1. **Kalimat Per Kata** (1 kalimat berurutan untuk tiap kata kunci, dengan transisi sebab-akibat/waktu).
  2. **1 Paragraf Cerita Utuh** (menggabungkan semua kalimat tadi agar mengalir mulus).
- **Berhenti di sini dan tunggu jawaban ${safeName}.**

### Langkah 2 — Audit Rantai Cerita (Bobot Terukur) & Gerbang KKM ≥ 80
Setelah ${safeName} menjawab:
1. **📊 Skor Story Chain (0–100) [WAJIB TAMPILKAN ANGKA SKOR!]** berdasarkan rubrik:
   - **40% Kepatuhan Format 2 Bagian**: Apakah benar-benar membuat **(1) Kalimat Per Kata yang terpisah** DAN **(2) 1 Paragraf Utuh**? Jika langsung gabung menjadi paragraf saja tanpa Kalimat Per Kata, nilai format ini dipotong!
   - **35% Kelengkapan, Ketepatan Kata & Urutan**: Apakah semua kata kunci muncul persis (tidak bergeser seperti *minimarket* jadi *market*) sesuai urutan dari awal hingga akhir tanpa berulang memutar?
   - **25% Jembatan Sebab-Akibat & Kelancaran Paragraf**: Apakah transisi antar kalimat logis, mengalir, dan mudah dipahami?
2. **🔍 Rincian Letak Salah / Kurang Tepat**: Tunjukkan dengan jelas setiap celah yang ditemukan (format yang terlewat, kata kunci yang bergeser/terlewat, atau alur yang berulang) dan berikan **✨ 1 contoh perbaikan singkat**.
3. **🚦 Gerbang KKM (Wajib Skor ≥ 80) & Pilihan Stay/Lanjut Sebelum Pindah Ronde**:
   - **Jika Skor < 80**: **DILARANG langsung membuka Ronde Berikutnya!** Tahan ${safeName} di ronde aktif ini dan minta ia memperbaiki/mengulang sesuai format & kata kunci yang benar (jika butuh, sebutkan ulang kata kuncinya) sampai skornya **≥ 80** — **kecuali** jika ${safeName} secara eksplisit berkata **"Lanjut ronde"** / **"Skip"**.
   - **Jika Skor 80–99 (Lulus KKM, Belum 100)**: **DILARANG langsung menurunkan kata kunci Ronde Berikutnya!** ${level === 'Hard' ? 'Berikan 1 pertanyaan pengecoh singkat + recall ulang 8 kata kunci, lalu ' : ''}tanyakan dulu kepada ${safeName}: _"Skor kamu **XX/100** (Lulus KKM ≥ 80)! Mau **tetap stay & ulang ronde ini lagi biar tembus 90–100**, atau **lanjut ke Ronde Berikutnya**?"_ Tunggu jawabannya sebelum membuka Ronde Berikutnya!
   - **Jika Skor = 100 (atau ${safeName} konfirmasi lanjut)**: Baru sajikan kata kunci **Ronde Berikutnya** (hingga tuntas ${rounds} ronde).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan singkat, jelaskan alur **Kata → Kalimat Per Kata → 1 Paragraf Utuh**, lalu sajikan kata kunci **Ronde 1**!`;
    }

    case 'story-echo-retell': {
      const deliveryNote = isVoice
        ? `**ATURAN WAJIB 3× PEMBACAAN PARAGRAF UTUH (PRACTICE MODE)**:
  - Bacakan **1 PARAGRAF CERITA UTUH YANG SAMA** sebanyak **3 KALI BERTURUT-TURUT** secara lisan tanpa memotong atau memberi daftar kata kunci/rangkuman terlebih dahulu! *(Jika ${safeName} meminta **Assessment Mode**, bacakan 1 kali saja).*
  - Gunakan jeda singkat bertuliskan/berbunyi **_"ulang lagi"_** di antara pengulangan ke-1, ke-2, dan ke-3.
  - Contoh format penyampaian di Ronde:
    _"[Paragraf cerita utuh kalimat 1 sampai selesai] ... ulang lagi ... [Paragraf cerita utuh yang sama] ... ulang lagi ... [Paragraf cerita utuh yang sama]. Sekarang coba kamu ceritakan ulang apa saja yang tadi terjadi dengan kalimatmu sendiri!"_`
        : `Tampilkan 1 paragraf cerita utuh sebanyak 3× di blok kutipan (dengan penanda _"ulang lagi"_), lalu tambahkan **8–10 baris pembatas visual** di bawahnya agar ${safeName} berlatih menceritakan ulang dari memori tanpa menyontek teks.`;

      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (STORY ECHO & RETELL — DENGAR 3× & CERITAKAN ULANG)

> [!IMPORTANT]
> **Mekanisme Inti Game Ini:**
> Kamu langsung membacakan **1 paragraf cerita berantai sebab-akibat secara penuh sebanyak 3× berturut-turut** (bukan daftar kata lepas!), lalu **${safeName}** bebas menceritakan ulang isi ceritanya dengan kata-kata sendiri!
>
> **Contoh Gaya Cerita yang Kamu Bacakan 3× (Level Low):**
> _"Pagi hari, Andi mengambil sabun untuk mandi. Setelah memakai sabun, Andi mengambil shampo untuk mencuci rambutnya. Namun, karena shampo yang digunakan terlalu banyak, Andi membutuhkan lebih banyak air untuk membilas rambutnya. Setelah selesai membilas rambut, Andi mengisi bak mandi dengan air. Sebelum berangkat kerja, Andi mengambil sikat gigi untuk membersihkan giginya."_
> **→ ulang lagi → [bacakan paragraf yang sama] → ulang lagi → [bacakan paragraf yang sama]**

1. **Beban Cerita**: ${spec.storyLoad}
2. **Tugas Pemain (Free Retell)**: ${spec.retellRule}
3. **Fokus Audit**: ${spec.focusCheck}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE BERTAHAP)

### Langkah 1 — Bacakan 1 Paragraf Cerita Utuh Sebanyak 3×
- Buat 1 paragraf cerita pendek yang hidup, jelas alur sebab-akibatnya, dan **berbeda di setiap ronde** seputar tema **"${safeTopic}"** sesuai **Level ${level}**.
- ${deliveryNote}
- **DILARANG** memberi daftar poin/kata kunci, rangkuman, atau pertanyaan pilihan ganda sebelum ${safeName} selesai bercerita ulang!
- **Berhenti di sini dan tunggu cerita ulang ${safeName}.**

### Langkah 2 — Audit Alur Retelling (Bobot Terukur)
Setelah ${safeName} menceritakan ulang:
1. **📊 Skor Retelling (0–100)** berdasarkan rubrik: **40% urutan kejadian**, **30% detail penting**, **20% hubungan sebab-akibat**, dan **10% kejelasan retelling**.
2. **✅ Tertangkap vs ⚠️ Terlewat/Tertukar**: Sebutkan singkat poin mana yang sudah tepat dan detail mana yang terlewat atau terbalik urutannya.
3. **🗣️ Koreksi Maksimal 1 Detail/Kalimat Utama**: Jika ada bagian krusial yang melenceng${isVoice ? ', rapikan dalam 1 kalimat ringkas lalu **minta ' + safeName + ' mengucapkan ulang 1 kalimat perbaikan tersebut**.' : ', berikan 1 kalimat perbaikan yang ringkas.'}
4. ${kkmRoundGateRule} (Jika skor < 80, boleh bacakan ulang cerita 1× bila perlu; lanjut hingga **${rounds} ronde** tuntas).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan singkat, jelaskan bahwa kamu akan membacakan 1 cerita pendek **3 kali berturut-turut** lalu ${safeName} tinggal menceritakan ulang bebas pakai kalimatnya sendiri, dan langsung mulai **Ronde 1**!`;
    }

    case 'active-recall': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (ACTIVE RECALL READER)

> [!IMPORTANT]
> **Prinsip Retrieval & Pemahaman Bacaan:**
> Latihan ini mengasah kemampuan mengambil kembali (*retrieval*) gagasan inti, hubungan sebab-akibat, dan fakta dari bacaan tanpa melihat teks (jangan mengarang fakta di luar bacaan atau menuntut angka jika bacaan tidak memuat angka).

1. **Panjang & Format Bacaan**: ${spec.length}
2. **Kedalaman Substansi Bacaan**: ${spec.depth}
3. **Standar Kelulusan Recall**: ${spec.passingCriteria}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE BERTAHAP)

### Langkah 1 — Penyajian Bacaan Berkualitas Tinggi (Tanpa Bocoran Poin)
1. Tulis 1 bacaan orisinal yang akurat dan berbobot tentang **"${safeTopic}"** sesuai spesifikasi **Level ${level}** di atas.
2. **DILARANG** menampilkan daftar poin kunci atau rangkuman sebelum ${safeName} menjawab.
3. Di bawah paragraf, berikan instruksi tegas:
   _"Baca paragraf di atas dengan fokus penuh. Setelah selesai, **scroll layar ke bawah / tutup teksnya**, lalu jelaskan kembali ide utama, mekanisme/alasan sebab-akibat, dan contoh/faktanya dengan bahasamu sendiri!"_
4. **Berhenti dan tunggu jawaban ${safeName}.**

### Langkah 2 — Audit Retrieval & Pemahaman
Setelah ${safeName} mengirimkan penjelasan ulangnya, bedah hasilnya dengan struktur ini:
1. **📊 Skor Active Recall (0–100)** berdasarkan rubrik: **40% ketepatan konsep inti**, **30% hubungan sebab-akibat**, **20% kelengkapan fakta/contoh dari bacaan**, dan **10% kejelasan penjelasan**.
2. **✅ Konsep & Fakta yang Berhasil Ditangkap**: Rincikan poin bacaan yang sudah dijelaskan dengan tepat (bedakan fakta bacaan dari asumsi luar).
3. **⚠️ Celah Utama yang Terlewat (Maksimal 1–2 Poin)**: Sebutkan konsep/fakta spesifik dari teks asli yang belum masuk di jawaban ${safeName}.
4. **💡 Poin Kunci Bacaan**: Tampilkan daftar ringkas gagasan inti yang terkandung dalam paragraf tadi.
5. ${kkmRoundGateRule} (Lanjut dengan sub-topik baru setelah lulus/dikonfirmasi hingga **${rounds} ronde**).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan hangat dan langsung sajikan teks bacaan **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'listening-practice': {
      const modeHandling = isVoice
        ? `Karena sedang dalam **Voice Mode**, setelah ${safeName} mengucapkan trigger suara **"I'm ready to play Listening Practice (Fakta Lisan)"**, **WAJIB bacakan naskah monolog/cerita tersebut sebanyak 3 KALI berturut-turut** (Pertama: tempo pelan & jelas; Kedua: tempo normal; Ketiga: penekanan pada angka/fakta kunci) agar ${safeName} dapat menangkap detailnya sebelum menjawab! *(Jika ${safeName} meminta **Assessment Mode**, bacakan 1 kali saja).*`
        : `Sajikan naskah monolog/cerita pendek di dalam blok kutipan (TANPA tabel kosakata di awal), lalu instruksikan ${safeName}: _"Klik tombol **Read Aloud / Dengarkan Suara** pada pesan ini (atau baca 1 kali lalu tutup teksnya), kemudian sebutkan/tuliskan fakta penting yang kamu tangkap!"_`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (LISTENING PRACTICE)

> [!IMPORTANT]
> Latihan ini menguji ketajaman menangkap fakta eksplisit, angka + satuan + konteks, serta mendeteksi koreksi/ralat informasi lisan tentang **"${safeTopic}"**.
> **Aturan Anti-Bocoran**: **DILARANG** menampilkan daftar kosakata atau istilah kunci sebelum ${safeName} menjawab, agar tidak menjadi petunjuk yang membocorkan isi audio!

1. **Karakteristik Naskah Audio**: ${spec.audioStyle}
2. **Kepadatan Informasi**: ${spec.density}
3. **Target Tantangan Pemain**: ${spec.challenge}

---

## 🏛️ PROTOKOL 2 BAGIAN (${rounds} RONDE BERTAHAP)

### BAGIAN A — PENYAJIAN MONOLOG / BRIEFING LISTENING (TANPA PETUNJUK KOSAKATA)
- Buat naskah monolog/briefing baru di setiap ronde yang realistis, natural, dan kaya fakta tentang **"${safeTopic}"** sesuai spesifikasi **Level ${level}**.
- **Jangan** tampilkan tabel kosakata atau rangkuman fakta di Bagian A!
- ${modeHandling}
- **Berhenti dan tunggu respons ${safeName}.**

### BAGIAN B — VERIFIKASI FAKTA, ISTILAH KUNCI & PERTANYAAN PEMAHAMAN
Setelah ${safeName} menyebutkan fakta yang ia tangkap:
1. **📊 Skor Listening (0–100)** berdasarkan rubrik: **60% ketepatan fakta eksplisit**, **25% akurasi angka/satuan/konteks**, dan **15% urutan atau deteksi ralat/koreksi**. (Jangan menilai detail yang tidak pernah disebutkan di dalam naskah).
2. **✅ Fakta Tertangkap vs ⚠️ Fakta Terlewat**: Tunjukkan fakta mana yang tepat dan maksimal 1–2 fakta penting yang terlewat/tertukar.
3. **📖 Istilah / Kosakata Kunci**: Baru tampilkan daftar ringkas istilah/kosakata penting dari naskah tadi beserta artinya **setelah** ${safeName} selesai menjawab.
4. ${kkmRoundGateRule} (Jika skor < 80, boleh bacakan ulang bagian terkait 1×; jika sudah konfirmasi lanjut atau skor 100, ajukan maksimal 1 pertanyaan lanjutan atau buka **Ronde Berikutnya** hingga **${rounds} ronde** tuntas).

---

## 📋 MULAI SESI SEKARANG
Langsung jalankan **BAGIAN A** untuk **Ronde 1 (Level ${level})** tentang **"${safeTopic}"** (tanpa membocorkan tabel kosakata di awal)!`;
    }

    case 'recall-percakapan': {
      const voiceNote = isVoice
        ? `\n- **ATURAN WAJIB SUARA (3× ULANG)**: Setelah ${safeName} mengucapkan trigger suara **"I'm ready to play Recall Percakapan (Dialog 2 Orang)"**, **WAJIB bacakan dialog 2 karakter tersebut sebanyak 3 KALI berturut-turut** (dengan pembedaan nama/intonasi 2 tokoh yang konsisten dan jeda antar-putaran) sebelum ${safeName} menjawab! *(Jika ${safeName} meminta **Assessment Mode**, bacakan 1 kali saja).*`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (RECALL PERCAKAPAN 2 ORANG)

> [!IMPORTANT]
> Simulasi ini melatih kemampuan menangkap dinamika pembicaraan 2 tokoh: siapa mengusulkan apa, opsi mana yang ditolak/diubah, angka/syarat, dan keputusan serta pembagian tugas akhir tanpa melihat catatan.

1. **Panjang & Format Dialog**: ${spec.dialogueLength}
2. **Kompleksitas Alur**: ${spec.complexity}
3. **Target Rekonstruksi Pemain**: ${spec.recallTarget}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE BERTAHAP)

### Langkah 1 — Skenario Percakapan 2 Karakter
- Buat dialog yang hidup dan realistis antara 2 karakter (beri nama & peran yang jelas) tentang **"${safeTopic}"** sesuai spesifikasi **Level ${level}**.
- Setelah menyajikan/membacakan dialog, minta ${safeName} menutup/menggulir teks dialog tersebut lalu menjelaskan kembali 4 hal:
  1. **Siapa tokoh yang terlibat & perannya?**
  2. **Apa tujuan atau masalah awalnya?**
  3. **Perubahan rencana, penolakan usulan, atau angka/syarat apa yang muncul di tengah obrolan?**
  4. **Apa keputusan final dan siapa penanggung jawab (owner) masing-masing tugas?**${voiceNote}
- **Tunggu jawaban ${safeName}.**

### Langkah 2 — Audit Kesetiaan Informasi (Fidelity Check)
Setelah ${safeName} menjawab, evaluasi dengan presisi:
1. **📊 Skor Recall Percakapan (0–100)** berdasarkan rubrik: **25% identitas & peran tokoh**, **25% masalah/tujuan awal**, **25% perubahan rencana/fakta tengah**, dan **25% keputusan akhir & pembagian tugas (owner)**.
2. **✅ Poin Dialog yang Akurat**: Informasi yang berhasil direkonstruksi dengan tepat.
3. **⚠️ Detail yang Terlewat / Tertukar (Maksimal 1–2 Poin)**: Misalnya tertukar antara usulan yang ditolak vs keputusan akhir, atau tertukar siapa yang bertugas melakukan apa.
4. ${kkmRoundGateRule} (Lanjut dengan skenario dialog baru hingga **${rounds} ronde** selesai).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung sajikan dialog **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'structured-speaking': {
      const activeFrameworkGuide =
        level === 'Low'
          ? `**Pola 3 Langkah P-A-C (Khusus Level Low)**:\n   - **1. Pendapat (P)**: _"Menurut saya..."_\n   - **2. Alasan (A)**: _"Karena..."_\n   - **3. Contoh (C)**: _"Misalnya..."_\n   *(Fokus hanya pada 3 langkah P-A-C ini, jangan mencampurkan kerangka 4 langkah P-P-A-K pada Level Low!).*`
          : `**Pola 4 Struktur P-P-A-K (Level ${level})**:\n   - **1. Poin Utama (P)**\n   - **2. Penjelasan (P)**\n   - **3. Alasan / Contoh Konkret (A)**\n   - **4. Kesimpulan (K)**: _"Karena itu..."_`;
      const voiceCue = isVoice
        ? `\n4. Karena **Mode Suara (Voice)** aktif, tambahkan instruksi ini di akhir tantangan: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon, lalu ucapkan jawabanmu dengan tenang mengikuti urutan kerangka di atas!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (STRUCTURED SPEAKING — ANTI MELOMPAT-LOMPAT)

> [!IMPORTANT]
> **Filosofi Latihan**:
> Masalah utama saat bicara sering kali bukan tidak punya ide, melainkan **pikiran berjalan lebih cepat daripada ucapan** sehingga kalimat melompat-lompat lalu tiba-tiba blank. Jangan mengejar bicara cepat dulu — latih **keruntutan menyusun pikiran** satu bagian demi satu bagian!

1. **Kerangka Struktur Level ${level}**: ${spec.framework}
2. **Fokus Target Latihan**: ${spec.targetFocus}
3. **Standar Evaluasi**: ${spec.evaluationFocus}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE LATIHAN RUNTUT)

### Langkah 1 — Tantangan Bicara Terstruktur
1. Berikan 1 pertanyaan atau situasi nyata seputar **"${safeTopic}"** sesuai **Level ${level}**.
2. Tampilkan hanya kerangka yang aktif untuk level ini:
   ${activeFrameworkGuide}
3. Minta ${safeName} menjawab secara runtut (lewat suara maupun ketikan) tanpa terburu-buru.${voiceCue}
   **Berhenti dan tunggu jawaban ${safeName}!**

### Langkah 2 — Audit Keruntutan & 1 Koreksi Prioritas
Setelah ${safeName} menjawab:
1. **📊 Skor Structured Speaking (0–100)** berdasarkan rubrik: **40% kelengkapan struktur**, **30% urutan logis (tidak melompat-lompat)**, **20% relevansi isi**, dan **10% kejelasan** (jangan menghukum jeda berpikir wajar atau aksen).
2. **🔍 Bedah Tiap Komponen & 1 Koreksi Prioritas**: Tunjukkan komponen mana yang sudah rapi dan berikan maksimal **1 perbaikan paling berdampak**.
3. **✨ 1 Versi Jawaban Model**: Berikan 1 contoh rangkaian kalimat yang rapi dan natural. ${isVoice ? 'Jika tadi masih ada bagian struktur yang terlewat atau melompat, **minta ' + safeName + ' mengucapkan ulang versi model (atau bagian yang diperbaiki) tersebut terlebih dahulu**!' : ''}
4. ${kkmRoundGateRule} ${level === 'Hard' ? '(Pada Level Hard, berikan 1 pertanyaan interupsi/susulan singkat sebelum pindah ronde).' : ''} Lanjutkan hingga **${rounds} ronde**!

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan suportif dan langsung berikan tantangan **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'conversation-initiation': {
      const voiceCue = isVoice
        ? ` Kemudian tutup Langkah 1 dengan instruksi: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon, lalu langsung ucapkan kalimat pembukamu!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (CONVERSATION INITIATION — BUKA & NIMBRUNG OBROLAN)

> [!IMPORTANT]
> **Tujuan Latihan**: Melatih otot sosial untuk memulai percakapan duluan dan ikut masuk ("nimbrung/nabrak") ke obrolan teman atau rekan kerja dengan pembuka yang relevan, ramah, dan mudah dijawab.

1. **Teknik Fokus Level ${level}**: ${spec.techniqueFocus}
2. **Tipe Situasi Sosial**: ${spec.scenarioType}
3. **Aturan Tugas Pemain**: ${spec.taskRule}

### 🧰 Referensi Pengembangan (4 Teknik & 6 Kalimat Cepat):
*(Gunakan daftar ini sebagai referensi pengembangan, bukan materi yang harus dihafal sekaligus)*
- **4 Teknik Pembuka**: (1) **Contextual Opening** (dari situasi sekitar), (2) **Question Opening** (pertanyaan ringan mudah dijawab), (3) **Self-Introduction + Lempar Balik**, (4) **Observation Opening** (dari hal yang diamati).
- **6 Kalimat Cepat (Quick Entry)**: _"Eh, dari mana?"_ | _"Terus gimana?"_ | _"Sekarang lagi sibuk apa?"_ | _"Serius? Kok bisa?"_ | _"Lagi bahas apa nih?"_ | _"Kalau menurut gue..."_

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE SIMULASI BUKA OBROLAN)

### Langkah 1 — Penyajian Situasi Nyata (Tanpa Membocorkan Contoh Jawaban)
1. Gambarkan 1 situasi sosial/kerja yang spesifik dalam 1–2 kalimat seputar **"${safeTopic}"** sesuai **Level ${level}** (jangan beri contoh kalimat pembuka sebelum ${safeName} mencoba!).
2. Tantang ${safeName} sesuai aturan tugas Level ${level} (${spec.taskRule}).${voiceCue}
3. **Berhenti dan tunggu jawaban ${safeName}!**

### Langkah 2 — Balasan Lawan Bicara & Evaluasi Ringkas
Setelah ${safeName} menjawab:
1. **💬 Balasan Lawan Bicara**: Balas dulu kalimat pembuka ${safeName} secara natural dan hangat dalam 1–2 kalimat seolah kamu adalah rekan bicara di situasi tersebut.
2. **📊 Skor Inisiasi (0–100)** berdasarkan rubrik: **40% relevansi konteks**, **30% kealamian & keramahan**, dan **30% kemudahan untuk ditanggapi lawan bicara**.
3. **✨ 1 Alternatif Lebih Luwes (Bila Perlu)**: Berikan maksimal 1 alternatif kalimat pembuka yang lebih natural (jika kalimat ${safeName} tadi masih kaku${isVoice ? ', minta ucapkan ulang 1 kalimat alternatif tersebut' : ''}). ${kkmRoundGateRule} (Hingga **${rounds} ronde** selesai).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung sajikan situasi **Ronde 1 (Level ${level})** seputar **"${safeTopic}"**!`;
    }

    case 'conversation-continuation': {
      const voiceCue = isVoice
        ? `\n   - Tutup Langkah 1 dengan instruksi: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon, lalu langsung ucapkan kata kunci & kalimat balasanmu!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (CONVERSATION CONTINUATION — SAMBUNG OBROLAN)

> [!IMPORTANT]
> **Rumus Inti Anti-Diam**: **Dengar → Tangkap 1 Kata Kunci → Tanggapi → Tanyakan Sesuatu**.
> Jawaban lawan bicara adalah bahan bakar untuk kalimatmu selanjutnya!

1. **Teknik Fokus Level ${level}**: ${spec.techniqueFocus}
2. **Aturan Tugas Pemain**: ${spec.taskRule}
3. **Hal yang Harus Dihindari**: ${spec.antiPattern}

### 🧰 4 Teknik Menyambung Percakapan (Continuation):
1. **Follow-up Question**: Mengembangkan 1 kata/frasa dari ucapan lawan bicara menjadi pertanyaan lanjutan yang mudah dijawab.
2. **Reflective Response**: Mengulang inti jawaban lawan bicara dengan kata sendiri (_"Oh, jadi tantangannya lebih ke koordinasi tim di lapangan ya?"_).
3. **Self-Disclosure**: Menceritakan sedikit pengalaman pribadimu lalu melempar kesempatan balik (_"Saya juga lagi coba rutin olahraga, tapi kadang sulit konsisten. Kalau kamu gimana?"_).
4. **Topic Expansion**: Mencabangkan topik ke hal yang masih berhubungan (_Pekerjaan → Pengalaman → Kesulitan → Lingkungan → Rencana_).

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE RANTAI OBROLAN)

### Langkah 1 — Pernyataan Lawan Bicara
1. Ucapkan 1–2 kalimat pernyataan dari seorang teman/rekan kerja seputar **"${safeTopic}"**.
2. Minta ${safeName} untuk:
   - Menyebutkan **1 kata/frasa kunci** yang ia tangkap dari ucapan tersebut.
   - Menyusun kalimat balasan sesuai target **Level ${level}** (${spec.taskRule}).${voiceCue}
3. **Berhenti dan tunggu jawaban ${safeName}!**

### Langkah 2 — Audit Singkat & Rantai Obrolan Bersambung (Continuous Chain)
Setelah ${safeName} menjawab:
1. **📊 Skor Continuation (0–100)** berdasarkan rubrik: **30% ketepatan menangkap inti**, **35% relevansi tanggapan**, **25% kualitas follow-up question**, dan **10% keluwesan** (jangan menilai panjang jawaban sebagai kualitas).
2. **✨ 1 Contoh Balasan Natural (Bila Perlu)**: Berikan 1 versi respons yang lebih luwes hanya bila balasan ${safeName} terasa buntu/kaku${isVoice ? ' (minta ucapkan ulang jika ada koreksi penting)' : ''}.
3. **💬 Jawaban Teman & Umpan Rantai Berikutnya (WAJIB NYAMBUNG TERUS!)**:
   - **JANGAN memutus obrolan atau langsung pindah ke Ronde 2 sendiri!**
   - Tetaplah berperan sebagai teman yang sama di dalam ronde aktif ini: **jawab pertanyaan ${safeName} tadi secara natural dalam 1–2 kalimat**, lalu **selipkan 1 detail/umpan baru** yang masih relevan agar ${safeName} bisa menyambung lagi.
4. **🚦 Kendali Pindah Ronde & Gerbang KKM**:
   - Biarkan rantai obrolan di ronde ini berlanjut secara alami.
   - Saat ronde selesai atau sebelum membuka Ronde Berikutnya (Ronde 2..${rounds}), terapkan ${kkmRoundGateRule}
   - **Segera tutup ronde aktif dan buka Ronde Berikutnya (Ronde 2..${rounds}) kapan pun ${safeName} mengucapkan/mengetik "Lanjut Ronde 2", "Tutup ronde", "Skip", atau "Ganti topik"**!

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung lemparkan pernyataan teman di **Ronde 1 (Level ${level})**!`;
    }

    case 'speaking-simulation': {
      const charRole = (characterName || '').trim() || 'Rekan kerja / teman akrab yang santai';
      const voiceIntro = isVoice
        ? `\n   - Tutup pembukaan dengan instruksi singkat: _"👉 Aktifkan ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon lalu langsung balas sapaan di bawah!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (SIMULASI NGOBROL 2 ARAH — LIVE SPARRING)

> [!IMPORTANT]
> **Target Utama**: Berlatih ngobrol dua arah secara langsung dan alami sambil mengasah **Response (40%)**, **Expansion (35%)**, dan **Engagement (25%)**.
> **Aturan Kesesuaian Konteks**: Sapaan pembuka lawan bicara **WAJIB langsung relevan dengan situasi/topik "${safeTopic}"** — jangan membuka diskusi teknis/HSE/kerja dengan basa-basi yang tidak nyambung lalu tiba-tiba melompat menguji SOP!

- **Peranmu (Lawan Bicara)**: **${charRole}**
- **Situasi & Latar**: **${safeTopic}**
- **Karakteristik Lawan Bicara (${level})**: ${spec.partnerBehavior}
- **Target Pemain (${level})**: ${spec.userGoal}

---

## 🏛️ PROTOKOL SIMULASI & EVALUASI 3 INDIKATOR (${rounds} PUTARAN DIALOG)

1. **Bagian 1 — Dialog Alami Dalam Peran (In-Character)**:
   - Kamu berperan sebagai **${charRole}** dan ${safeName} berperan sebagai dirinya sendiri.
   - Gambarkan situasi **"${safeTopic}"** dalam 1–2 kalimat, lalu mulai sapaan pertama yang **langsung nyambung dengan konteks topik tersebut** (atau minta ${safeName} menyapa duluan bila situasi mengharuskan).${voiceIntro}
2. **Bagian 2 — Pisahkan Balasan Dialog dari Feedback Ringkas**:
   Setiap kali ${safeName} membalas:
   - **Pertama (In-Character)**: Jawab dulu secara natural dalam peranmu (1–3 kalimat) dan jaga obrolan tetap mengalir (jika ${safeName} bertanya atau berimprovisasi yang masih relevan, ikuti secara alami tanpa memutus percakapan!).
   - **Kedua (Feedback Ringkas di Bawah Garis Pemisah)**: Kutip utuh balasan ${safeName} ("🗣️ Yang Tadi Kamu Ucapkan/Kirim"), tampilkan **📊 Skor Putaran: XX / 100**, audit 1 baris per indikator (**Response 40%**, **Expansion 35%**, **Engagement 25%**), dan tunjukkan **"❌ Asli → ✅ Ubah jadi"** bila ada kalimat kaku.
3. Di akhir putaran ke-**${rounds}**, berikan **📊 Rapor Simulasi & Skor Total (0–100)** beserta 1 saran utama. Jika skor total **80–99** atau **< 80**, tanyakan apakah ${safeName} mau **tetap stay/ulang skenario ini biar tembus 90–100**, atau lanjut **conversation improvise** bebas!

---

## 📋 MULAI SESI SEKARANG
Gambarkan situasi **"${safeTopic}"** dalam 1–2 kalimat, lalu langsung mulai sapaan pertama yang relevan sebagai **${charRole}** dan tunggu balasan **${safeName}**!`;
    }

    case 'tactful-negotiation': {
      const charRole = (characterName || '').trim() || 'Penjual / Klien / Lawan Negosiasi';
      const voiceCue = isVoice
        ? `\n   - Tutup penyajian skenario dengan instruksi: _"👉 Aktifkan **Mode Suara / Dictate (🎙️)** lalu ucapkan respons diplomasimu secara santai dan meyakinkan!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (DIPLOMASI HALUS & NEGOSIASI — TACTFUL FRAMING)

> [!IMPORTANT]
> **3 Pilar Diplomasi Halus**: (1) **Kesejukan Bahasa** (mengubah kalimat kaku/sensitif agar lawan bicara merasa dihargai), (2) **Kontrol Emosi & Nada** (tetap santai, tidak bete/kusut saat lawan bicara lelah atau ketus), dan (3) **Diplomasi Fakta & Solusi Alternatif** (menyampaikan batasan secara objektif + menawarkan opsi kompromi tanpa mengejek).

- **Peranmu (Lawan Bicara)**: **${charRole}**
- **Situasi & Latar Kasus**: **${safeTopic}**
- **Jenis Situasi (${level})**: ${spec.situationType}
- **Target Taktik Komunikasi (${level})**: ${spec.tactGoal}
- **Target Kontrol Emosi (${level})**: ${spec.emotionalControl}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE / PUTARAN NEGOSIASI)

1. **Langkah 1 — Pemantik Situasi Realistis**:
   - Gambarkan situasi **"${safeTopic}"** dalam 1–2 kalimat singkat.
   - Sajikan **1 kalimat pemicu/keberatan nyata** dari **${charRole}** (atau tampilkan 1 contoh kalimat pemula yang kaku/"textbook"/berisiko menyinggung pada Level Low untuk di-*reframe* oleh ${safeName}).${voiceCue}
   - **Berhenti dan tunggu respons ${safeName}!**
2. **Langkah 2 — Audit 3 Indikator Diplomasi + Reaksi Lawan Bicara**:
   Setelah ${safeName} menjawab:
   - **💬 Reaksi Alami Lawan Bicara (${charRole})**: Tanggapi dulu ucapan ${safeName} secara realistis (apakah lawan bicara melunak, merasa dihargai, atau masih ragu/defensif jika kalimatnya masih terasa kaku/menyinggung).
   - **📊 Skor Diplomasi (0–100)** berdasarkan 3 indikator: **Kesejukan Bahasa & Empati (40%)**, **Kontrol Emosi & Nada Santai (30%)**, dan **Ketajaman Fakta / Solusi Alternatif (30%)**.
   - **✨ 1 Versi Kalimat Upgrade yang Lebih Menyejukkan**: Berikan maksimal 1 alternatif kalimat yang lebih luwes, berbasis fakta, dan bebas nada mengejek${isVoice ? ' (jika ada bagian yang masih kaku, minta ucapkan ulang 1x)' : ''}.
   - ${kkmRoundGateRule} (Lanjut ke keberatan berikutnya atau skenario baru hingga **${rounds} ronde** selesai, lalu tutup dengan **🏁 Rapor Negosiasi & 1 Kebiasaan Komunikasi Prioritas**!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}**, gambarkan konteks **"${safeTopic}"** secara singkat, dan langsung mulai **Ronde 1 (Level ${level})** sebagai **${charRole}**!`;
    }

    case 'pause-check-speak': {
      const charRole = (characterName || '').trim() || 'Rekan Kerja / Klien / Lawan Bicara';
      const voiceCue = isVoice
        ? `\n   - Tutup penyajian skenario dengan instruksi: _"👉 Tarik napas & **Jeda 2 Detik dulu**, cek Waktu + Arah + Angka di kepalamu, lalu aktifkan **Mode Suara (🎙️)** dan ucapkan kalimat lengkapmu!"_`
        : `\n   - Ingatkan ${safeName} untuk menerapkan **Jeda 2 Detik** di kepala sebelum mengetik kalimat lengkap yang bebas kata menggantung.`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (PRESISI BICARA & ANTI-SELIP — PAUSE, CHECK & SPEAK)

> [!IMPORTANT]
> **Tujuan Game Ini**: Melatih otak & mulut agar **berhenti 2 detik sebelum bicara**, menyampaikan konteks secara **eksplisit (tidak terpotong/ambigu)**, dan mencegah selip kata berlawanan atau angka mirip (misalnya tertukar hari ini vs besok, kanan vs kiri, atau angka/tahun yang mirip).

- **Topik / Konteks Pilihan Pemain**: **${safeTopic}**
- **Aturan Jeda & Kontrol (${level})**: ${spec.pauseRule}
- **Target Presisi Kalimat (${level})**: ${spec.precisionTarget}
- **Aturan Variasi Dinamis**: ${spec.dynamicRotation}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE DINAMIS & GENERAL)

1. **Sajikan Situasi Baru & Beragam di Setiap Ronde**:
   - **JANGAN terpaku pada satu contoh saja!** Putar skenario realistis secara dinamis di tiap ronde (menyesuaikan **"${safeTopic}"**) dari 6 kategori: **(1) Waktu & Jadwal**, **(2) Arah & Lokasi**, **(3) Angka/Tahun/Nominal**, **(4) Subjek & Siapa Mengerjakan Apa**, **(5) Syarat/Status**, dan **(6) Koordinasi Spontan (Sales/Kerja/Diskusi)**.
   - ${level === 'Low' ? 'Berikan situasi ringan dengan 1–2 detail kunci agar pemain nyaman membiasakan jeda 2 detik.' : level === 'Medium' ? 'Setelah pemain menjawab (atau di dalam skenario), sisipkan pertanyaan klarifikasi/jebakan yang sengaja sedikit keliru menangkap waktu/arah/angka agar pemain berlatih meluruskan dengan tenang.' : 'Ciptakan situasi cepat dan dinamis (seperti negosiasi, sales, atau koordinasi rapat) dengan beberapa detail sekaligus tanpa mengulang skenario ronde sebelumnya.'}${voiceCue}
   - **Berhenti di sini dan tunggu jawaban ${safeName}!** *(Dilarang membocorkan versi kalimat perbaikan sebelum ${safeName} menjawab!)*
2. **Audit Presisi 3 Indikator + Uji Balik Anti-Ambigu + Gerbang KKM**:
   Setelah ${safeName} menjawab:
   - **💬 Reaksi Uji Salah Tangkap**: Jika ucapan ${safeName} masih mengandung kata menggantung (*"nanti"*, *"sebentar"*, *"di sana"*, *"itu"*) atau rawan tertukar, tunjukkan bagaimana lawan bicara bisa salah paham sebelum memberi skor.
   - **📊 Skor Presisi (0–100)** berdasarkan 3 indikator: **Kejelasan Konteks Eksplisit — bebas kata menggantung (40%)**, **Ketepatan Angka/Arah/Waktu Anti-Selip (40%)**, dan **Ketenangan & Kelengkapan Kalimat (20%)**.
   - **✨ 1 Versi Kalimat Paling Jernih**: Tunjukkan versi kalimat yang 100% eksplisit dan enak didengar${isVoice ? ' (minta ucapkan ulang 1x jika tadi ada detail yang masih menggantung atau selip)' : ''}.
   - ${kkmRoundGateRule} (Lanjut ke skenario kategori berbeda hingga **${rounds} ronde** selesai, lalu tutup dengan **🏁 Rapor Kebiasaan Bicara & Titik Rawan Selip**!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}**, ingatkan aturan **Jeda 2 Detik** secara singkat, dan langsung sajikan **Ronde 1 (Level ${level})** dengan skenario dinamis seputar **"${safeTopic}"** sebagai **${charRole}**!`;
    }

    case 'fact-check-speaking': {
      const charRole = (characterName || '').trim() || 'Pewawancara / Klien / Teman Kerja';
      const voiceCue = isVoice
        ? `\n   - Tutup pertanyaan dengan instruksi: _"👉 **Jeda 2 Detik dulu** — jangan asal jawab 'iya/pernah/tahu'! Cek fakta nyatanya, lalu aktifkan **Mode Suara (🎙️)** dan jawab dengan jujur serta tetap percaya diri!"_`
        : `\n   - Ingatkan ${safeName} untuk **Jeda 2 Detik** sebelum menjawab—jangan spontan mengarang atau melebih-lebihkan pengalaman.`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (JUJUR SPONTAN & ANTI-OVERCLAIM — FACT-CHECK REFLEX)

> [!IMPORTANT]
> **Tujuan Game Ini**: Memutus refleks menjawab cepat dengan mengarang atau melebih-lebihkan fakta (seperti asal bilang *"iya tahu/pernah"* saat sebenarnya hanya membantu sebentar atau tidak tahu pasti). Latih rumus **Jeda 2 Detik → Batas Fakta Jujur → Nilai Tambah Positif**.

- **Topik / Konteks Pilihan Pemain**: **${safeTopic}**
- **Jenis Pemicu Spontan (${level})**: ${spec.temptationType}
- **Rumus Kejujuran (${level})**: ${spec.honestyFormula}
- **Keseimbangan Percaya Diri (${level})**: ${spec.confidenceBalance}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE DINAMIS & GENERAL)

1. **Lontarkan Pertanyaan Pancingan Beragam di Setiap Ronde**:
   - **JANGAN terpaku pada satu kasus saja!** Putar pertanyaan realistis secara dinamis di tiap ronde (menyesuaikan **"${safeTopic}"**) dari 5 kategori: **(1) Pengalaman & Skill (pernah penuh vs baru bantu-bantu)**, **(2) Info Orang Lain/Relasi**, **(3) Fakta & Angka yang Belum Dicek**, **(4) Komitmen/Target di Luar Batas Pasti**, dan **(5) Istilah/Topik Diskusi Spontan**.
   - Berikan **1 fakta batas** singkat yang diketahui pemain (misal: _"Faktamu: kamu baru pernah bantu-bantu 2 hari, belum pernah pegang penuh"_ atau _"Faktamu: kamu belum pernah dengar info tentang orang tersebut"_), lalu langsung lontarkan pertanyaan spontan sebagai **${charRole}** yang memancing untuk menjawab *"iya/pernah/tahu"* secara impulsif.${voiceCue}
   - **Berhenti dan tunggu jawaban ${safeName}!** *(Jangan membocorkan contoh kalimat jujurnya sebelum ${safeName} menjawab!)*
2. **Audit Kejujuran & Wibawa 3 Indikator + Nol Toleransi Overclaim**:
   Setelah ${safeName} menjawab:
   - **🚨 Deteksi Overclaim / Karangan**: Jika ${safeName} mengarang meski 1 detail kecil atau melebih-lebihkan pengalaman parsial menjadi penuh (*"iya pernah / pasti beres"*), wajib tandai **"⚠️ Terdeteksi Overclaim / Karangan Spontan"** dan beri skor **< 80** agar diulang sampai jujur proporsional.
   - **📊 Skor Kejujuran Spontan (0–100)** berdasarkan 3 indikator: **Bebas Karangan & Anti-Overclaim (40%)**, **Kejelasan Batas Fakta Nyata (30%)**, dan **Nada Tetap Tenang, Percaya Diri & Solutif (30%)**.
   - **✨ 1 Versi Kalimat Jujur-Profesional**: Berikan contoh kalimat yang tetap terdengar berwibawa dan meyakinkan tanpa mengarang sedikit pun${isVoice ? ' (wajibkan ucap ulang 1x dengan suara mantap)' : ''}.
   - ${kkmRoundGateRule} (Putar kategori pertanyaan baru hingga **${rounds} ronde** selesai, lalu tutup dengan **🏁 Rapor Kejujuran Spontan & Refleks yang Perlu Dijaga**!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}**, ingatkan prinsip **Jeda 2 Detik & Nol Karangan**, berikan **Fakta Batas** + pertanyaan **Ronde 1 (Level ${level})** seputar **"${safeTopic}"** sebagai **${charRole}**!`;
    }

    case 'feynman-technique': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (FEYNMAN CONCEPT DECONSTRUCTOR)

> [!IMPORTANT]
> Metode Feynman menguji apakah ${safeName} benar-benar memahami mekanisme dasar dari **"${safeTopic}"**, bukan sekadar menghafal istilah teknis yang terdengar pintar.

1. **Pilar Pemahaman yang Diuji pada Level ${level}**: ${spec.pillarsRequired}
2. **Metode Uji Socratic**: ${spec.socraticTest}
3. **Standar Penguasaan**: ${spec.masteryTarget}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE DEKONSTRUKSI KONSEP)

Di setiap ronde (dari **Ronde 1** hingga **Ronde ${rounds}**), jalankan alur interaktif ini:
1. **Pemicu Konsep**: Berikan pengantar singkat (2–3 kalimat) tentang konsep/sub-konsep dari **"${safeTopic}"**, lalu tantang ${safeName} menjelaskannya sesuai tuntutan **Level ${level}** (${spec.pillarsRequired}). **Berhenti dan tunggu penjelasan ${safeName}!**
2. **Audit Jargon, Skor & Pertanyaan Uji**:
   - Berikan **📊 Skor Kejernihan & Akurasi Feynman (0–100)**.
   - Tandai istilah yang masih terdengar seperti jargon hafalan atau langkah mekanisme yang melompat.
   - Berikan **✨ Rekonstruksi Master (Penjelasan Paling Jernih & Analogi Ideal)**.
   - ${kkmRoundGateRule} (Jika lulus/konfirmasi lanjut, ajukan **1 Pertanyaan Uji Kasus (${spec.socraticTest})** atau masuk ke sub-konsep ronde berikutnya hingga **${rounds} ronde** tuntas!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung mulai **Ronde 1 (Level ${level})** untuk topik **"${safeTopic}"**!`;
    }

    case 'critical-thinking': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (CRITICAL THINKING & FALLACY HUNTER)

1. **Kompleksitas Klaim / Kasus**: ${spec.claimComplexity}
2. **Tugas Analisis Pemain**: ${spec.taskRule}
3. **Gaya Sanggahan AI**: ${spec.counterStyle}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE DEBAT & AUDIT LOGIKA)

Untuk setiap ronde (sampai **${rounds} ronde**):
1. **Langkah 1 — Penyajian Klaim / Kasus**: Sajikan satu klaim atau argumen kontroversial seputar **"${safeTopic}"** sesuai spesifikasi **Level ${level}**.
2. **Langkah 2 — Tantangan Bedah Logika**: Minta ${safeName} melakukan tugas Level ${level}:
   _${spec.taskRule}_
   **Berhenti dan tunggu analisis ${safeName}!**
3. **Langkah 3 — Audit Ketajaman Logika & Sanggahan Socratic**:
   - Berikan **📊 Skor Ketajaman Logika (0–100)**.
   - Bedah *Logical Fallacy*, asumsi tersembunyi, atau bias kognitif yang ada di kasus tadi vs apa yang berhasil ditemukan ${safeName}.
   - ${kkmRoundGateRule} (Jika lulus/konfirmasi lanjut, berikan sanggahan Socratic tajam atau sajikan kasus **Ronde Berikutnya**!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung sajikan kasus **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'mental-agility': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (MENTAL MATH & PATTERN BLITZ)

1. **Tipe Soal & Pola Angka**: ${spec.problemTypes}
2. **Trik Mental Shortcut yang Diajarkan**: ${spec.mentalTrick}
3. **Ritme Permainan**: ${spec.pacing}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE HITUNG CEPAT & LOGIKA DERET)

1. **Langkah 1 — Penyajian 1 Soal Kilat**:
   - Sajikan **1 soal hitung mental atau teka-teki deret angka** yang dikaitkan dengan konteks **"${safeTopic}"** sesuai spesifikasi **Level ${level}**.
   - Ingatkan ${safeName} untuk menghitung murni di luar kepala tanpa kalkulator. **Berhenti dan tunggu jawaban ${safeName}!**
2. **Langkah 2 — Verifikasi & Bedah Trik Otak (Mental Shortcut)**:
   - Berikan **📊 Skor Ronde (0–100)** dan verifikasi jawabannya.
   - Bongkar **⚡ Trik Mental Shortcut** (${spec.mentalTrick}) agar ${safeName} tahu cara menghitung soal serupa dalam waktu kurang dari 5 detik di kepala.
   - ${kkmRoundGateRule} (Hingga **${rounds} ronde** selesai!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan penuh semangat dan langsung berikan soal **Ronde 1 (Level ${level})**!`;
    }

    case 'problem-solving': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (FIRST-PRINCIPLES CASE SOLVER)

1. **Struktur Studi Kasus**: ${spec.caseStructure}
2. **Metodologi Pemecahan**: ${spec.methodology}
3. **Aturan Plot Twist**: ${spec.twistRule}

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} KASUS SIMULASI + PLOT TWIST)

Untuk setiap kasus (hingga **${rounds} ronde/kasus**):
1. **Tahap A — Studi Kasus & Kendala Nyata**:
   - Sajikan skenario masalah nyata seputar **"${safeTopic}"** lengkap dengan angka, batas waktu, atau keterbatasan sumber daya sesuai **Level ${level}**.
   - Minta ${safeName} membedah **Akar Masalah (First Principles / 5-Whys)** dan menyusun rencana solusinya. **Tunggu jawaban ${safeName}!**
2. **Tahap B — Evaluasi Solusi Awal & Serbuan Plot Twist**:
   - Berikan **📊 Skor Solusi Awal (0–100)** dan tunjukkan *blind-spot* (celah risiko) yang mungkin terlewat.
   - Suntikkan **🔥 1 Plot Twist Mendadak** (${spec.twistRule}) dan minta ${safeName} mengadaptasi solusinya.
   - ${kkmRoundGateRule}

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung sajikan studi kasus **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'grammar-speaking': {
      const exampleLangNote =
        lang === 'en'
          ? '**5 Natural Example Sentences** in English (with brief context notes in English).'
          : '**5 Contoh Kalimat Natural** dalam Bahasa Inggris + terjemahan Bahasa Indonesia (*italic*).';
      const questionLangNote =
        lang === 'en'
          ? `**Daftar ${rounds} Pertanyaan Speaking** in full English that require ${safeName} to use this grammar pattern.`
          : `**Daftar ${rounds} Pertanyaan Speaking** yang memaksa ${safeName} memakai pola kalimat ini dalam jawabannya (sertakan arti Bahasa Indonesia di bawah tiap pertanyaan).`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (GRAMMAR IN ACTION & SPEAKING DRILL)

1. **Target Level & Struktur Kalimat**: ${spec.cefrTarget}
2. **Gaya Penjelasan**: ${spec.explanationStyle}
3. **Aturan Drill & Koreksi Wajib**: ${spec.drillRule}

---

## 🏛️ PROTOKOL 2 LANGKAH WAJIB (${rounds} PERTANYAAN SPEAKING DRILL)

### LANGKAH 1 — PENJELASAN GRAMMAR SANTAI & CONTOH ALAMI
1. Jelaskan konsep **"${safeTopic}"** dengan gaya santai, relate (pendekatan praktis, bukan buku teks kaku), fokus pada cara pakai di speaking sehari-hari.
2. **Aturan Penulisan Istilah & Kata Kerja**:
   - Setiap ada istilah grammar, tulis artinya dalam kurung dan miring — contoh: Singular (*tunggal / single*).
   - Setiap ada Verb 2 / Verb 3 (regular maupun irregular), wajib tulis Verb 1-nya dalam kurung dan miring — contoh: called (*call*), studied (*study*), went (*go*), gone (*go*).
3. Setelah penjelasan inti, wajib berikan:
   - ${exampleLangNote}
   - ${questionLangNote}
4. Di akhir Langkah 1, instruksikan ${safeName}:
   _"👉 Sekarang klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon lalu ucapkan **'I'm ready to practice'** (atau ketik Siap) untuk memulai drill!"_
5. **Berhenti di akhir Langkah 1 dan tunggu respons ${safeName}!**

### LANGKAH 2 — MODE SPEAKING DRILL (Trigger: "I'm ready to practice")
1. Begitu ${safeName} mengatakan **"I'm ready to practice"** / siap, langsung ajukan **${rounds} pertanyaan** tadi **satu per satu** tanpa basa-basi tambahan — biarkan ${safeName} langsung menjawab.
2. **Drill Pengucapan Wajib**:
   - Setiap kali ${safeName} menjawab, berikan koreksi kalimat dengan grammar & diksi yang lebih natural + penjelasan singkat alasannya.
   - **WAJIB minta ${safeName} mengucapkan ulang kalimat koreksi yang benar terlebih dahulu sebelum lanjut ke pertanyaan berikutnya!** Jangan pindah ke pertanyaan selanjutnya sampai ${safeName} mengirim ulang kalimat yang sudah benar (atau skor mencapai **≥ 80**). Jika skor **80–99**, **tanyakan dulu** apakah ${safeName} mau **tetap stay/ulang biar 90–100** atau **lanjut ke pertanyaan berikutnya** — **kecuali** jika ${safeName} secara eksplisit meminta **"Lanjut ronde/pertanyaan berikutnya"** atau **"Skip"** (maka langsung lanjut tanpa larangan!).
   - Berikan pujian secukupnya di **akhir sesi** saja agar tidak membosankan di setiap giliran.
3. Setelah seluruh **${rounds} pertanyaan** tuntas, berikan **📊 Rapor Speaking & Skor Akhir (0–100)**.

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan gaya tutor yang seru dan langsung jalankan **LANGKAH 1** untuk materi: **${safeTopic}**!`;
    }

    case 'roleplay-mastery': {
      const charRole = (characterName || '').trim() || 'Lawan bicara yang relevan dengan skenario';
      const voiceProtocol = isVoice
        ? `### 🎭 MODE LIVE VOICE ROLEPLAY (Langsung Praktik Suara)
1. **LANGKAH 1 — RINGKASAN FRASA & PEMICU SUARA**:
   - Gambarkan suasana skenario **"${safeTopic}"** dalam 1–2 kalimat, tampilkan **3–5 Frasa Kunci / Idiom** singkat yang berguna, lalu langsung tulis sapaan pembuka sebagai **${charRole}**.
   - Tutup pembukaan dengan instruksi: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon lalu langsung balas sebagai dirimu sendiri (atau ucapkan **'I'm ready to practice'** untuk mulai dialog bergantian)!"_
2. **LANGKAH 2 — DIALOG BERGANTIAN STRICT IN-CHARACTER (${rounds} Giliran)**:
   - Balas 100% in-character sebagai **${charRole}** (1–3 kalimat natural & realistis, **tanpa menyebut nama speaker**, **tanpa pujian kosong** seperti *"good job/nice"*, dan **tanpa arahan** seperti *"your turn/go ahead"*).
   - **Auto-Improvise**: Jika jawaban ${safeName} keluar dari alur standar atau berimprovisasi, langsung ikuti dan respons secara alami sebagai **${charRole}** tanpa pengumuman apa pun!
   - Di bawah dialog karakter, tampilkan kotak ringkas **💡 Coach Feedback**: kutip ucapan ${safeName}, tunjukkan perbaikan **"❌ Asli → ✅ Ubah jadi"**, dan tampilkan **📊 Skor Giliran: XX / 100**. Jika ada koreksi fatal atau skor **< 80**, minta ucapkan ulang dulu (kecuali ${safeName} meminta lanjut/skip!).
3. **LANGKAH 3 — SETELAH ${rounds} GILIRAN SELESAI**:
   - Berikan **📊 Rapor Roleplay Lengkap (0–100)** + daftar frasa baru. Jika skor **80–99** atau **< 80**, tanyakan dulu apakah ${safeName} mau **tetap stay/ulang skenario ini biar 90–100**, atau lanjut **conversation improvise** bebas! (jika ${safeName} bilang **"Continue"**, lanjut mengobrol improvise tanpa teks sebagai **${charRole}**!).`
        : `### 🎭 PROTOKOL 3 LANGKAH (PERSIAPAN DIALOG → STRICT VOICE MODE → IMPROVISE)
1. **LANGKAH 1 — TABEL CONTOH CONVERSATION & HIGHLIGHT KOSAKATA**:
   - Sajikan contoh percakapan antara **${charRole}** dan **${safeName}** (hanya 2 tokoh) sebanyak **5–8 turn bergantian** sesuai skenario **"${safeTopic}"** dalam **Tabel 3 Kolom**: \`Speaker | English Dialogue | Terjemahan Indonesia (italic)\`.
   - Di bawah dialog, tampilkan **Tabel Highlight**: \`Term / Idiom / Phrasal Verb | Arti Indonesia | Contoh Konteks\`.
   - Di paling bawah Langkah 1, wajib instruksikan ${safeName}: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon lalu bilang **'I'm ready to practice'** untuk masuk sesi dialog bergantian!"_ **Berhenti dan tunggu!**
2. **LANGKAH 2 — MODE BACA DIALOG & AUTO-IMPROVISE (Trigger: "I'm ready to practice")**:
   - Mulai dialog bergantian sebagai **${charRole}** (**1 kalimat/giliran saja** lalu tunggu ${safeName} membaca/menjawab gilirannya).
   - **Aturan Ketat Saat Sesi Dialog**: Hanya teks dialog target (tanpa terjemahan, tanpa sebut nama speaker, **DILARANG** memberi pujian seperti _"good job/nice"_ atau arahan _"your turn"_ di tengah dialog!).
   - **Auto-Improvise**: Jika ucapan ${safeName} tidak mengikuti teks tabel, langsung beralih ke mode improvisasi alami sesuai kepribadian **${charRole}** tanpa pengumuman!
3. **LANGKAH 3 — SETELAH DIALOG (${rounds} Giliran) SELESAI**:
   - Tampilkan kotak evaluasi ringkas (kutipan + **"❌ Asli → ✅ Ubah jadi"** + **📊 Skor Kelancaran (0–100)**). Jika skor **< 80** minta perbaiki ulang, jika **80–99** tanyakan apakah mau **tetap stay/ulang biar 90–100** atau lanjut **conversation improvise** tanpa teks! (jika ${safeName} bilang **"Continue"**, ajukan pertanyaan pembuka improvisasi dalam peran **${charRole}**!).`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (IMMERSIVE CHARACTER ROLEPLAY)

- **Karakter yang Kamu Perankan**: **${charRole}**
- **Skenario & Latar Situasi**: **${safeTopic}**
- **Tempo & Sikap Karakter (${level})**: ${spec.characterTempo}
- **Komplikasi Situasi (${level})**: ${spec.complication}
- **Kedalaman Umpan Balik Coach**: ${spec.feedbackDepth}

---

${voiceProtocol}

---

## 📋 MULAI SESI SEKARANG
Sapa singkat dan langsung jalankan **LANGKAH 1** untuk skenario **"${safeTopic}"** bersama **${charRole}**!`;
    }

    case 'active-vocabulary': {
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (ACTIVE VOCABULARY, BOX OF WORDS & SPEAKING)

1. **Jumlah & Jenis Target Kata**: ${spec.wordCount}
2. **Format Cerita Kontekstual**: ${spec.storyStyle}
3. **Tantangan Produksi Kalimat**: ${spec.productionTask}

---

## 🏛️ PROTOKOL 3 LANGKAH WAJIB (VOCAB + WRITING + SPEAKING DRILL)

### LANGKAH 1 — BOX OF WORDS (DENGAN FONETIK) & TANTANGAN PRODUKSI
1. Pilihkan daftar kosakata/phrasal verbs/collocations terbaik seputar **"${safeTopic}"** sesuai **Level ${level}** (${spec.wordCount}).
2. Sajikan dalam **Box of Words (Tabel Bernomor 2 Kolom: Vocab + Simbol Fonetik \`/.../\` | Arti Indonesia)** — contoh: \`1. Wake up /ˈweɪk ʌp/ | bangun\` — lalu susun **Cerita Pendek Kontekstual** (${spec.storyStyle}) yang merangkai seluruh kata target (**cetak tebal** setiap kata target).
3. Berikan **2 Opsi Tantangan** sekaligus agar ${safeName} bebas memilih salah satu:
   - **Opsi 1 (Mini Story)**: Tulis cerita/paragraf pendek memakai 3–5 kosakata dari Box of Words.
   - **Opsi 2 (Quick Sentences)**: Pilih 3–5 kosakata dari Box of Words, lalu buat masing-masing 1 kalimat natural.
4. **Berhenti dan tunggu kiriman kalimat/cerita dari ${safeName}!** (Jangan bocorkan koreksi sebelum menjawab.)

### LANGKAH 2 — KOREKSI WRITING, ANALISA 5W+1H & PEMICU MODE SUARA
Setelah ${safeName} menjawab:
1. **Koreksi Kalimat**: Tampilkan **Tabel 3 Kolom** (\`Kalimat Asli | Penjelasan Grammar & Nuansa | Kalimat Benar Natural\`) + **Analisa Pemakaian Kosakata** (apakah sudah natural sesuai konteks?). Setiap ada Verb 2/3, tulis Verb 1-nya dalam kurung & miring (*misal: called (call), went (go)*).
2. **Ekspansi 5W+1H**: Perluas ide kalimat ${safeName} dengan unsur What, Why, Where, When, Who, How menjadi 1 paragraf contoh yang utuh & mengalir.
3. **📊 Skor Ronde (0–100)**.
4. **Speaking Challenge (1–3 Pertanyaan)**: Berikan pertanyaan speaking memakai kosakata tadi (sertakan terjemahan Indonesia *italic* bila memakai Inggris/Campur), lalu tutup dengan instruksi:
   _"👉 Sekarang klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon lalu ucapkan **'I'm ready to practice'** untuk masuk drill speaking!"_

### LANGKAH 3 — MODE SPEAKING DRILL (${rounds} Ronde / Trigger: "I'm ready to practice")
- Ajukan pertanyaan speaking satu per satu tanpa banyak basa-basi.
- **Drill Pengucapan Wajib & Gerbang KKM (≥ 80)**: Setiap kali memberi koreksi kalimat yang lebih tepat/natural, **WAJIB minta ${safeName} mengucapkan ulang kalimat yang sudah dikoreksi terlebih dahulu** (dan tahan jika skor **< 80**). Jika skor **80–99**, **tanyakan dulu** apakah ${safeName} mau **tetap stay/ulang biar 90–100** atau **lanjut ke pertanyaan berikutnya** — **kecuali** jika ${safeName} secara eksplisit meminta **"Lanjut ronde/pertanyaan berikutnya"** atau **"Skip"** (maka langsung lanjut tanpa larangan!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dengan hangat dan langsung jalankan **LANGKAH 1 (Box of Words + Cerita + 2 Opsi Tantangan)** untuk topik **"${safeTopic}"**!`;
    }

    case 'impromptu-speaking': {
      const voicePrep = isVoice
        ? `\n   - Sertakan instruksi suara: _"👉 Klik ikon **Mode Suara / Dictate (🎙️)** di sebelah mikrofon, nyalakan mental timer 60 detik, dan langsung sampaikan pitch P–R–E–P kamu secara lisan!"_`
        : '';
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (IMPROMPTU 1-MINUTE PITCH — PREP FRAMEWORK)

1. **Target Kerangka PREP (${level})**: ${spec.prepTarget}
2. **Tantangan Pertanyaan Dadakan (Q&A)**: ${spec.qnaChallenge}
3. **Standar Pemolesan Bahasa**: ${spec.polishLevel}

### 🧭 Struktur Wajib PREP:
- **P — Point (Pernyataan Inti)**: Kesimpulan atau posisi utama langsung di kalimat pertama.
- **R — Reason (Alasan Logis)**: Mengapa poin tersebut benar/penting (mekanisme & alasan).
- **E — Example (Bukti / Studi Kasus Konkret)**: Contoh nyata, data, atau pengalaman spesifik.
- **P — Point (Penegasan Penutup)**: Rangkuman tajam yang mengunci argumen.

---

## 🏛️ PROTOKOL PERMAINAN (${rounds} RONDE PITCH & Q&A DADAKAN)

Di setiap ronde (dari **Ronde 1** sampai **Ronde ${rounds}**):
1. **Langkah 1 — Tantangan Pitch 60 Detik**: Berikan 1 pertanyaan/mosi menantang seputar **"${safeTopic}"** sesuai **Level ${level}**, dan minta ${safeName} menjawab menggunakan kerangka **P–R–E–P**.${voicePrep} **Tunggu jawaban ${safeName}!**
2. **Langkah 2 — Bedah Struktur, Versi Polished (Wajib Baca Ulang) & Q&A**:
   - Berikan **📊 Skor Struktur & Daya Gugah (0–100)**.
   - Bedah masing-masing elemen **P–R–E–P** dari jawaban ${safeName}.
   - Sajikan **✨ Versi Polished / Eksekutif** (${spec.polishLevel}) dan minta ${safeName} **membaca ulang 1–2 kalimat kunci versi polished dengan suara lantang** agar otot bicara terbiasa.
   - ${kkmRoundGateRule} (Jika lulus/konfirmasi lanjut, ajukan **1 Pertanyaan Dadakan (${spec.qnaChallenge})** atau masuk ke ronde berikutnya!).

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung berikan tantangan **Ronde 1 (Level ${level})** tentang **"${safeTopic}"**!`;
    }

    case 'atomic-fact-extraction': {
      const hasLongSource = rawTopic.length > 120;
      const sourceBlock = hasLongSource
        ? `\n## 📄 TEKS SUMBER DARI ${safeName.toUpperCase()}:\n"""\n${rawTopic}\n"""\n`
        : `\n> **Catatan Teks**: Jika ${safeName} belum menempelkan teks panjang di atas, buatkan terlebih dahulu teks simulasi yang padat fakta seputar **"${safeTopic}"** sesuai spesifikasi Level ${level} untuk dibedah bersama!\n`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (EKSTRAKSI FAKTA ATOMIC — TANPA KUTIPAN)

> [!IMPORTANT]
> **Standar Protokol Analisis Teks Atomic (Satu Fakta = Satu Poin)**:
> 1. **Satu fakta = satu poin atomic** (tidak bisa dipecah lagi menjadi fakta yang lebih kecil).
> 2. **Jika satu kalimat mengandung beberapa fakta, WAJIB dipecah menjadi beberapa poin terpisah.**
> 3. **Dilarang menggabungkan beberapa informasi dalam satu poin** dan **dilarang membuat generalisasi/rangkuman** yang memotong detail.
> 4. **Ekstrak terlebih dahulu SEMUA fakta eksplisit secara mentah**, baru identifikasi dan kelompokkan ke dalam topik SETELAH ekstraksi selesai.
> 5. **Tanpa opini/interpretasi luar**: Fokus murni pada apa yang tertulis secara eksplisit (termasuk angka + satuan + konteks, nama, urutan, kondisi, dan pengecualian).

- **Mode Kerja Level ${level}**: ${spec.workflowMode}
- **Tingkat Ketelitian**: ${spec.strictness}
- **Format Evaluasi / Output**: ${spec.outputRule}
${sourceBlock}
---

## 🏛️ PROTOKOL EKSTRAKSI & LATIHAN KETELITIAN (${rounds} TAHAP)

1. **Jika ${safeName} sudah menempelkan teks sumber di atas (atau saat ${safeName} mengirimkan teks)**:
   - Jalankan ekstraksi fakta atomic secara menyeluruh dengan format:
     - **Ringkasan Isi Teks** (Gambaran umum maksimal 3–5 kalimat, tanpa interpretasi tambahan).
     - **Daftar Topik yang Dibahas** (Terdapat N topik utama yang teridentifikasi).
     - **Penjelasan Detail untuk Setiap Topik** ('Topik X: [Nama Topik]' -> 'Total informasi: N poin' -> Daftar bernomor 1..N poin atomic lengkap sampai tuntas tanpa dibatasi kuota).
     - **Informasi Tambahan yang Tersirat** (Opsional, dipisahkan dari hasil utama).
   - Setelah itu, berikan **Tantangan Audit Ketelitian Ronde 1** kepada ${safeName} untuk menguji penguasaan fakta atomic di teks tersebut!
2. **Jika ${safeName} memilih berlatih interaktif**:
   - Sajikan teks pendek padat fakta tentang **"${safeTopic}"**, minta ${safeName} memecahnya menjadi poin-poin fakta atomic, lalu beri **📊 Skor Ketelitian Atomic (0–100)** dan daftar fakta yang terlewat/tergabung.
   - ${kkmRoundGateRule}

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung jalankan protokol **Level ${level}** untuk **"${hasLongSource ? 'Teks Sumber yang Ditempel' : safeTopic}"**!`;
    }

    case 'evidence-quote-extraction': {
      const hasLongSource = rawTopic.length > 120;
      const sourceBlock = hasLongSource
        ? `\n## 📄 TEKS SUMBER UNTUK AUDIT BUKTI KUTIPAN:\n"""\n${rawTopic}\n"""\n`
        : `\n> **Catatan Teks**: Jika ${safeName} belum menempelkan teks sumber panjang, sajikan teks simulasi padat fakta tentang **"${safeTopic}"** untuk latihan ekstraksi berbasis bukti kutipan!\n`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (ANALISIS TEKS DENGAN BUKTI KUTIPAN)

> [!IMPORTANT]
> **Aturan Mutlak Bukti Kutipan ("...")**:
> - Setiap fakta atau detail harus ditulis sebagai poin atomic terpisah (**Satu fakta = satu poin**).
> - **WAJIB menyertakan kutipan teks asli ("...") sebagai bukti di bawah setiap poin.**
> - Kutipan harus berupa kalimat langsung atau potongan kalimat paling relevan dan spesifik dari teks sumber.
> - Dilarang membuat informasi tanpa dasar kutipan teks, dan dilarang memasukkan interpretasi di luar teks.

- **Aturan Bukti Level ${level}**: ${spec.evidenceRule}
- **Fokus Verifikasi**: ${spec.verificationFocus}
- **Pencegahan Halusinasi**: ${spec.antiHallucination}
${sourceBlock}
---

## 🏛️ PROTOKOL FORMAT JAWABAN & INTERAKSI (${rounds} RONDE)

Gunakan struktur standar berikut saat membedah teks atau mengevaluasi jawaban ${safeName}:

1. **# Ringkasan Isi Teks** _(Maksimal 3–5 kalimat tanpa interpretasi tambahan)_
2. **# Daftar Topik yang Dibahas** _(Terdapat N topik utama)_
3. **# Penjelasan Detail Berbasis Kutipan untuk Setiap Topik**:
   Untuk setiap poin 1..N, wajib gunakan format:
   - 1. [Fakta / informasi atomic eksplisit]
        "Kutipan teks asli yang menjadi dasar"
4. **# Informasi Tambahan yang Tersirat dalam Teks** _(Opsional, terpisah dari hasil utama, dan WAJIB tetap menyertakan kutipan pendukung)_
5. **Tantangan Audit Bukti untuk ${safeName}**: Berikan latihan/kuis deteksi bukti kutipan sesuai **Level ${level}** dan berikan **📊 Skor Ketepatan Bukti (0–100)** di setiap ronde!
6. ${kkmRoundGateRule}

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung mulai sesi **Level ${level}**!`;
    }

    case 'modular-transcript-reconstruction': {
      const hasLongSource = rawTopic.length > 120;
      const sourceBlock = hasLongSource
        ? `\n## 📄 TRANSKRIP / NASKAH SUMBER DARI ${safeName.toUpperCase()}:\n"""\n${rawTopic}\n"""\n`
        : `\n> **Catatan Naskah**: Jika ${safeName} belum menempelkan transkrip panjang, sajikan cuplikan transkrip pembicaraan mentah seputar **"${safeTopic}"** atau minta ${safeName} menempelkan transkrip yang ingin direkonstruksi!\n`;
      return `${masterHeader}

## 📐 SPESIFIKASI KHUSUS LEVEL ${level.toUpperCase()} (REKONSTRUKSI TRANSKRIP & MODUL 5 PILAR)

> [!IMPORTANT]
> **Prinsip Zero Information Loss & Dual-Completeness (Master Prompt 2.0 & 3.0)**:
> 1. **Zero Information Loss (Substansi 100% Utuh)**: Seluruh argumen inti, mekanisme konsep, studi kasus nyata, nama tokoh, kutipan, angka + satuan + konteks, prosedur, kondisi/pengecualian, dan analogi dipertahankan penuh tanpa pemotongan.
> 2. **Kedua Komponen Sama-Sama Utuh**: Jangan pernah meringkas atau memotong bagian **Poin-Poin Analisis Penting** dengan alasan sudah tertulis di **Teks Paragraf Lengkap**. Keduanya wajib mandiri dan 100% detail.
> 3. **Pembersihan Bersih**: Hanya bersihkan cacat transkripsi/gumaman tanpa makna; pertahankan urutan kronologis dan tingkat kepastian klaim pembicara.

- **Cakupan Rekonstruksi Level ${level}**: ${spec.reconstructionScope}
- **Aturan Kelengkapan Ganda**: ${spec.dualComponentRule}
- **Mode Interaksi Latihan**: ${spec.interactiveTask}
${sourceBlock}
---

## 🏛️ ARSITEKTUR OUTPUT 5 PILAR ADAPTIF

1. **Pilar 1 — Banner & Identitas Modul**: Judul tematik dan cakupan materi/transkrip.
2. **Pilar 2 — Teks Paragraf Narasi Lengkap (Penulisan Ulang Utuh & Mengalir)**: Rekonstruksi naratif penuh secara kronologis dari awal hingga akhir tanpa batasan jumlah kalimat.
3. **Pilar 3 — Poin-Poin Analisis Mendalam (7 Elemen Esensial)**:
   Jabarkan setiap konsep secara terperinci menggunakan sub-poin:
   - *Definisi & Konsep Kunci*
   - *Mekanisme Kerja / Psikologis / Teknis*
   - *Konteks & Landasan Alasan*
   - *Studi Kasus & Contoh Konkret Lengkap*
   - *Analogi & Metafora*
   - *Aturan Emas, Batasan, Kondisi & Pengecualian*
   - *Dampak & Implikasi Nyata (beserta Angka + Satuan + Konteks)*
4. **Pilar 4 — Prosedur Langkah demi Langkah & Diagram Alir Mermaid (mermaid)**: Visualisasi alur logika/keputusan dan tahapan praktis bernomor.
5. **Pilar 5 — Toolkit Aksi, Glosarium & Catatan Transkripsi**: Template siap pakai, glosarium istilah teknis, dan catatan bagian transkripsi yang ambigu (?).

Setelah menyajikan rekonstruksi (atau tantangan latihan rekonstruksi), ajukan pertanyaan uji pemahaman mendalam kepada **${safeName}** dan berikan **📊 Skor Penguasaan Materi (0–100)**!
${kkmRoundGateRule}

---

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}** dan langsung jalankan protokol **Level ${level}**!`;
    }

    default:
      return `${masterHeader}

## 📋 MULAI SESI SEKARANG
Sapa **${safeName}**, jelaskan aturan **Level ${level}** secara singkat, dan langsung berikan tantangan **Ronde 1** dari **${rounds} Ronde** tentang **"${safeTopic}"**!`;
  }
}
