export interface Mufradat {
  word: string;
  meaning: string;
  pronunciation: string;
  icon?: string;
  category?: string;
}

export interface TarkibPattern {
  name: string;
  patternArabic: string;
  example: string;
  explanation: string;
}

export interface ThemeTopic {
  id: string;
  titleArabic: string;
  titleIndo: string;
  grade: string;
  imageUrl: string;
  prompt: string;
  mufradat: Mufradat[];
  tarkib: TarkibPattern[];
  contohInsya: string;
  kesalahanUmum: string[];
}

export const THEMES: ThemeTopic[] = [
  {
    id: 'madrasah',
    titleArabic: 'الْمَدْرَسَةُ وَأَنْشِطَتُهَا',
    titleIndo: 'Sekolah dan Kegiatannya',
    grade: 'Kelas X',
    imageUrl: '/images/theme_taaruf_1785595520786.jpg',
    prompt: 'Tuliskan karangan singkat (insya\') tentang kegiatanmu sehari-hari di madrasah, mulai dari masuk kelas hingga pulang.',
    mufradat: [
      { word: 'فَصْلٌ', meaning: 'Kelas', pronunciation: 'Fashlun', icon: '🏫', category: 'Tempat' },
      { word: 'يَتَعَلَّمُ', meaning: 'Belajar', pronunciation: 'Yata\'allamu', icon: '📖', category: 'Aktivitas' },
      { word: 'مُدَرِّسٌ', meaning: 'Guru', pronunciation: 'Mudarrisun', icon: '👨‍🏫', category: 'Tokoh' },
      { word: 'دَرْسٌ', meaning: 'Pelajaran', pronunciation: 'Darsun', icon: '📚', category: 'Materi' },
      { word: 'يَقْرَأُ', meaning: 'Membaca', pronunciation: 'Yaqra\'u', icon: '🧐', category: 'Aktivitas' },
      { word: 'يَكْتُبُ', meaning: 'Menulis', pronunciation: 'Yaktubu', icon: '✍️', category: 'Aktivitas' },
      { word: 'سَاحَةٌ', meaning: 'Halaman', pronunciation: 'Saahatun', icon: '🌳', category: 'Tempat' },
      { word: 'مَكْتَبَةٌ', meaning: 'Perpustakaan', pronunciation: 'Maktabatun', icon: '🏛️', category: 'Tempat' },
      { word: 'يَسْتَمِعُ إِلَى', meaning: 'Mendengarkan', pronunciation: 'Yastami\'u ilaa', icon: '👂', category: 'Aktivitas' },
      { word: 'مَقْصَفٌ', meaning: 'Kantin', pronunciation: 'Maqshafun', icon: '🍲', category: 'Tempat' }
    ],
    tarkib: [
      {
        name: 'Jumlah Fi\'liyyah (Fi\'il + Fa\'il + Maf\'ul Bih)',
        patternArabic: 'فِعْلٌ + فَاعِلٌ + مَفْعُولٌ بِهِ',
        example: 'يَقْرَأُ الطَّالِبُ الْكِتَابَ فِي الْمَكْتَبَةِ',
        explanation: 'Kata kerja diawali fi\'il mudhari/madhi, diikuti subjek (fa\'il) berharakat dhommah, dan objek berharakat fathah.'
      },
      {
        name: 'Jar wa Majrur (Huruf Jar + Isim Majrur)',
        patternArabic: 'حَرْفُ الْجَرِّ + اسْمٌ مَجْرُورٌ',
        example: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ مُبَكِّرًا',
        explanation: 'Setelah huruf jar (فِي، إِلَى، عَلَى، مِنْ), isim berharakat kasrah.'
      },
      {
        name: 'Zharaf Zaman / Makan (Keterangan Waktu/Tempat)',
        patternArabic: 'ظَرْفُ الزَّمَانِ / الْمَكَانِ',
        example: 'فِي الصَّبَاحِ الْبَاكِرِ / أَمَامَ الْفَصْلِ',
        explanation: 'Keterangan waktu dan tempat untuk memperkaya alur karangan.'
      }
    ],
    contohInsya: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ مُبَكِّرًا. أَدْخُلُ الْفَصْلَ وَأَجْلِسُ عَلَى الْكُرْسِيِّ. أَسْتَمِعُ إِلَى شَرْحِ الْمُدَرِّسِ. فِي الِاسْتِرَاحَةِ، أَذْهَبُ إِلَى الْمَقْصَفِ.',
    kesalahanUmum: [
      'Lupa memberikan kasrah setelah huruf jar (misal: إِلَى الْمَدْرَسَةُ seharusnya إِلَى الْمَدْرَسَةِ).',
      'Ketidaksesuaian fi\'il (kata kerja) dengan fa\'il (subjek) dalam hal mudzakkar/muannats.'
    ]
  },
  {
    id: 'usrah',
    titleArabic: 'الْأُسْرَةُ وَالْحَيَاةُ الْيَوْمِيَّةُ',
    titleIndo: 'Keluarga dan Kehidupan Sehari-hari',
    grade: 'Kelas X',
    imageUrl: '/images/theme_usrah_1785595413496.jpg',
    prompt: 'Ceritakan tentang anggota keluargamu dan aktivitas yang biasanya kalian lakukan bersama di rumah.',
    mufradat: [
      { word: 'أَبٌ', meaning: 'Ayah', pronunciation: 'Abun', icon: '👨', category: 'Keluarga' },
      { word: 'أُمٌّ', meaning: 'Ibu', pronunciation: 'Ummun', icon: '👩', category: 'Keluarga' },
      { word: 'أَخٌ', meaning: 'Saudara', pronunciation: 'Akhun', icon: '👦', category: 'Keluarga' },
      { word: 'أُخْتٌ', meaning: 'Saudari', pronunciation: 'Ukhtun', icon: '👧', category: 'Keluarga' },
      { word: 'يُسَاعِدُ', meaning: 'Membantu', pronunciation: 'Yusaa\'idu', icon: '🤝', category: 'Aktivitas' },
      { word: 'يَتَنَاوَلُ', meaning: 'Menyantap', pronunciation: 'Yatanaawalu', icon: '🍽️', category: 'Aktivitas' },
      { word: 'فُطُورٌ', meaning: 'Sarapan', pronunciation: 'Futhuurun', icon: '🍳', category: 'Makanan' },
      { word: 'بَيْتٌ', meaning: 'Rumah', pronunciation: 'Baitun', icon: '🏠', category: 'Tempat' },
      { word: 'يُشَاهِدُ', meaning: 'Menonton', pronunciation: 'Yushaahidu', icon: '📺', category: 'Aktivitas' },
      { word: 'تَنْظِيفٌ', meaning: 'Membersihkan', pronunciation: 'Tandhziifun', icon: '🧹', category: 'Aktivitas' }
    ],
    tarkib: [
      {
        name: 'Dhamir Muttashil Lil-Milkiyyah (Kata Ganti Kepemilikan)',
        patternArabic: 'اسْمٌ + ضَمِيرٌ مُتَّصِلٌ (ـي، ـكَ، ـهُ، ـهَا)',
        example: 'أُسْرَتِي صَغِيرَةٌ، أَبِي يَعْمَلُ فِي الْمَكْتَبِ',
        explanation: 'Menyambungkan kata benda dengan kepemilikan (keluargaku, ayahku, rumahnya).'
      },
      {
        name: 'Jumlah Ismiyyah (Mubtada\' + Khabar)',
        patternArabic: 'مُبْتَدَأٌ + خَبَرٌ',
        example: 'الْبَيْتُ نَظِيفٌ وَجَمِيلٌ',
        explanation: 'Kalimat diawali kata benda (mubtada) dan penjelas (khabar) dengan kesesuaian jenis.'
      }
    ],
    contohInsya: 'أُسْرَتِي صَغِيرَةٌ، تَتَكَوَّنُ مِنْ أَبٍ، وَأُمٍّ، وَأَنَا، وَأُخْتٍ صَغِيرَةٍ. نَتَنَاوَلُ الْفُطُورَ مَعًا فِي الصَّبَاحِ. أُسَاعِدُ أُمِّي فِي تَنْظِيفِ الْبَيْتِ.',
    kesalahanUmum: [
      'Salah menggunakan dhomir muttashil (misal: كِتَابُهُ untuk perempuan seharusnya كِتَابُهَا).',
      'Tidak memperhatikan hukum idhafah (kata pertama tidak boleh beralif-lam atau tanwin).'
    ]
  },
  {
    id: 'hiwayah',
    titleArabic: 'الْهِوَايَاتُ وَوَقْتُ الْفَرَاغِ',
    titleIndo: 'Hobi dan Waktu Luang',
    grade: 'Kelas X',
    imageUrl: '/images/theme_hiwayah_1785595426482.jpg',
    prompt: 'Apa hobimu? Jelaskan kapan kamu melakukannya dan mengapa kamu menyukai hobi tersebut.',
    mufradat: [
      { word: 'هِوَايَةٌ', meaning: 'Hobi', pronunciation: 'Hiwaayatun', icon: '🎨', category: 'Kategori' },
      { word: 'قِرَاءَةٌ', meaning: 'Membaca', pronunciation: 'Qiraa\'atun', icon: '📖', category: 'Hobi' },
      { word: 'رَسْمٌ', meaning: 'Melukis', pronunciation: 'Rasmun', icon: '🖌️', category: 'Hobi' },
      { word: 'رِيَاضَةٌ', meaning: 'Olahraga', pronunciation: 'Riyaadhatun', icon: '🏃', category: 'Hobi' },
      { word: 'كُرَةُ الْقَدَمِ', meaning: 'Sepak Bola', pronunciation: 'Kurratul qadam', icon: '⚽', category: 'Olahraga' },
      { word: 'يَلْعَبُ', meaning: 'Bermain', pronunciation: 'Yal\'abu', icon: '🎮', category: 'Aktivitas' },
      { word: 'وَقْتُ الْفَرَاغِ', meaning: 'Waktu Luang', pronunciation: 'Waqtul faraagh', icon: '⏳', category: 'Waktu' },
      { word: 'مُفِيدٌ', meaning: 'Bermanfaat', pronunciation: 'Mufiidun', icon: '✨', category: 'Sifat' },
      { word: 'يُحِبُّ', meaning: 'Menyukai', pronunciation: 'Yuhibbu', icon: '❤️', category: 'Perasaan' }
    ],
    tarkib: [
      {
        name: 'Na\'at wa Man\'ut (Kata Sifat)',
        patternArabic: 'مَنْعُوتٌ + نَعْتٌ',
        example: 'أَقْرَأُ الْكُتُبَ الْمُفِيدَةَ / أُمَارِسُ الرِّيَاضَةَ الْبَدَنِيَّةَ',
        explanation: 'Kata sifat (Na\'at) harus mengikuti kata yang disifati (Man\'ut) dalam alif lam, harakat, dan muannats/mudzakkar.'
      },
      {
        name: 'Pola Kesukaan (Hobi Favorit)',
        patternArabic: 'هِوَايَتِي الْمُفَضَّلَةُ هِيَ + اسْمٌ',
        example: 'هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ وَالرَّسْمُ',
        explanation: 'Pola standar memperkenalkan hobi favorit dalam insya.'
      }
    ],
    contohInsya: 'هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ. أَقْرَأُ الْكُتُبَ الْمُفِيدَةَ فِي وَقْتِ الْفَرَاغِ. الْقِرَاءَةُ تَزِيدُ مِنْ مَعْلُومَاتِي.',
    kesalahanUmum: [
      'Penggunaan Na\'at dan Man\'ut yang tidak sesuai (misal: الْكُتُبَ الْمُفِيدُ seharusnya الْكُتُبَ الْمُفِيدَةَ karena jamak ghairu aqil dihukumi muannats mufrad).'
    ]
  },
  {
    id: 'tasawwuq',
    titleArabic: 'التَّسَوُّقُ',
    titleIndo: 'Berbelanja',
    grade: 'Kelas X',
    imageUrl: '/images/theme_tasawwuq_1785595437548.jpg',
    prompt: 'Ceritakan pengalamanmu berbelanja di pasar tradisional atau swalayan. Apa saja yang kamu beli?',
    mufradat: [
      { word: 'سُوقٌ', meaning: 'Pasar', pronunciation: 'Suuqun', icon: '🏪', category: 'Tempat' },
      { word: 'سُوقٌ مَرْكَزِيٌّ', meaning: 'Supermarket', pronunciation: 'Suuqun markaziyyun', icon: '🛒', category: 'Tempat' },
      { word: 'دُكَّانٌ', meaning: 'Toko', pronunciation: 'Dukkaanun', icon: '🏬', category: 'Tempat' },
      { word: 'يَشْتَرِي', meaning: 'Membeli', pronunciation: 'Yashtarii', icon: '🛍️', category: 'Aktivitas' },
      { word: 'يَبِيعُ', meaning: 'Menjual', pronunciation: 'Yabii\'u', icon: '🏷️', category: 'Aktivitas' },
      { word: 'ثَمَنٌ', meaning: 'Harga', pronunciation: 'Tsamanun', icon: '💵', category: 'Ekonomi' },
      { word: 'مَلَابِسُ', meaning: 'Pakaian', pronunciation: 'Malaabisu', icon: '👕', category: 'Barang' },
      { word: 'فَوَاكِهُ', meaning: 'Buah-buahan', pronunciation: 'Fawaakihu', icon: '🍎', category: 'Makanan' },
      { word: 'رَخِيصٌ', meaning: 'Murah', pronunciation: 'Rakhiishun', icon: '🟢', category: 'Sifat' },
      { word: 'غَالٍ', meaning: 'Mahal', pronunciation: 'Ghaalin', icon: '💎', category: 'Sifat' }
    ],
    tarkib: [
      {
        name: 'Isim Isyarah (Kata Tunjuk Dekat / Jauh)',
        patternArabic: 'اسْمُ الْإِشَارَةِ + اسْمٌ',
        example: 'هَذَا الثَّوْبُ رَخِيصٌ / تِلْكَ الْفَوَاكِهُ طَازَجَةٌ',
        explanation: 'Menggunakan kata tunjuk (هَذَا، هَذِهِ، ذَلِكَ، تِلْكَ) sesuai dengan jenis kata benda.'
      },
      {
        name: 'Idhafah (Mudhaf + Mudhaf Ilaih)',
        patternArabic: 'مُضَافٌ + مُضَافٌ إِلَيْهِ',
        example: 'سُوقُ الْمَدِينَةِ / بَائِعُ الْفَوَاكِهِ',
        explanation: 'Penggabungan dua kata benda; mudhaf tidak boleh beralif-lam atau bertanwin, mudhaf ilaih selalu majrur (kasrah).'
      }
    ],
    contohInsya: 'أَذْهَبُ إِلَى السُّوقِ مَعَ أُمِّي فِي يَوْمِ الْأَحَدِ. أَشْتَرِي بَعْضَ الْمَلَابِسِ وَالْفَوَاكِهِ. الثَّمَنُ هُنَاكَ رَخِيصٌ.',
    kesalahanUmum: [
      'Salah menempatkan posisi isim isyarah untuk kata benda jamak tidak berakal.'
    ]
  },
  {
    id: 'sihhah',
    titleArabic: 'الصِّحَّةُ وَالْخَدَمَاتُ الصِّحِّيَّةُ',
    titleIndo: 'Kesehatan dan Layanan Kesehatan',
    grade: 'Kelas X',
    imageUrl: '/images/theme_sihhah_1785595448086.jpg',
    prompt: 'Tuliskan karangan singkat (insya\') tentang pentingnya menjaga kesehatan serta peran petugas medis.',
    mufradat: [
      { word: 'مُسْتَشْفَى', meaning: 'Rumah Sakit', pronunciation: 'Mustashfa', icon: '🏥', category: 'Tempat' },
      { word: 'طَبِيبٌ', meaning: 'Dokter', pronunciation: 'Thabiibun', icon: '👨‍⚕️', category: 'Profesi' },
      { word: 'مُمَرِّضٌ', meaning: 'Perawat', pronunciation: 'Mumarridhun', icon: '👩‍⚕️', category: 'Profesi' },
      { word: 'دَوَاءٌ', meaning: 'Obat', pronunciation: 'Dawaa\'un', icon: '💊', category: 'Medis' },
      { word: 'صِحَّةٌ', meaning: 'Kesehatan', pronunciation: 'Shihhatun', icon: '❤️', category: 'Kondisi' },
      { word: 'مَرِيضٌ', meaning: 'Pasien', pronunciation: 'Mariidhun', icon: '🤒', category: 'Kondisi' },
      { word: 'وِقَايَةٌ', meaning: 'Pencegahan', pronunciation: 'Wiqaayatun', icon: '🛡️', category: 'Kesehatan' },
      { word: 'عِلَاجٌ', meaning: 'Pengobatan', pronunciation: '\'Ilaajun', icon: '🩺', category: 'Medis' },
      { word: 'صَيْدَلِيَّةٌ', meaning: 'Apotek', pronunciation: 'Shaidaliyyatun', icon: '⚕️', category: 'Tempat' }
    ],
    tarkib: [
      {
        name: 'Syarat & Akibat Sederhana (إِذَا / لِأَنَّ)',
        patternArabic: 'إِذَا + فِعْلٌ ... فَـ / لِأَنَّ',
        example: 'إِذَا شَعَرْتُ بِالْأَلَمِ، أَذْهَبُ إِلَى الطَّبِيبِ',
        explanation: 'Menghubungkan sebab-akibat saat menceritakan sakit dan pengobatan.'
      },
      {
        name: 'Mubtada\' Majaz / Hikmah',
        patternArabic: 'مُبْتَدَأٌ + خَبَرٌ مَجَازِيٌّ',
        example: 'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ',
        explanation: 'Ungkapan pepatah atau hikmah arab untuk mempercantik paragraf pembuka.'
      }
    ],
    contohInsya: 'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ. إِذَا مَرِضْنَا، نَذْهَبُ إِلَى الْمُسْتَشْفَى. الطَّبِيبُ يَفْحَصُ الْمَرِيضَ وَيُعْطِيهِ الدَّوَاءَ.',
    kesalahanUmum: [
      'Salah menulis hamzah washal dan qatha\'.',
      'Tidak membedakan antara ذ (dzal) dan ز (zai) dalam ejaan.'
    ]
  },
  {
    id: 'siyahah',
    titleArabic: 'السِّيَاحَةُ وَالرِّحْلَةُ',
    titleIndo: 'Pariwisata dan Perjalanan',
    grade: 'Kelas X',
    imageUrl: '/images/theme_siyahah_1785595459670.jpg',
    prompt: 'Ceritakan pengalamanmu berlibur atau perjalanan wisata yang pernah kamu lakukan bersama sekolah atau keluarga.',
    mufradat: [
      { word: 'سِيَاحَةٌ', meaning: 'Pariwisata', pronunciation: 'Siyaahatun', icon: '✈️', category: 'Wisata' },
      { word: 'رِحْلَةٌ', meaning: 'Perjalanan', pronunciation: 'Rihlatun', icon: '🧳', category: 'Wisata' },
      { word: 'عُطْلَةٌ', meaning: 'Liburan', pronunciation: '\'Uthlatun', icon: '🏖️', category: 'Waktu' },
      { word: 'مَنْظَرٌ', meaning: 'Pemandangan', pronunciation: 'Mandzharun', icon: '🌄', category: 'Alam' },
      { word: 'جَمِيلٌ', meaning: 'Indah', pronunciation: 'Jamiilun', icon: '🌸', category: 'Sifat' },
      { word: 'جَبَلٌ', meaning: 'Gunung', pronunciation: 'Jabalun', icon: '⛰️', category: 'Alam' },
      { word: 'شَاطِئٌ', meaning: 'Pantai', pronunciation: 'Syaathi\'un', icon: '🌊', category: 'Alam' },
      { word: 'يَرْكَبُ', meaning: 'Mengendarai', pronunciation: 'Yarkabu', icon: '🚗', category: 'Aktivitas' },
      { word: 'مَسْرُورٌ', meaning: 'Gembira', pronunciation: 'Masruurun', icon: '😊', category: 'Perasaan' }
    ],
    tarkib: [
      {
        name: 'Penceritaan Masa Lampau (Fi\'il Madhi)',
        patternArabic: 'فِعْلٌ مَاضٍ + فَاعِلٌ',
        example: 'فِي الْعُطْلَةِ الْمَاضِيَةِ، سَافَرْتُ إِلَى الشَّاطِئِ',
        explanation: 'Menggunakan bentuk kata kerja lampau (ذَهَبْتُ، سَافَرْنَا، رَأَيْتُ) untuk menceritakan pengalaman wisata.'
      },
      {
        name: 'Taukid & Sifat (جَمِيلٌ جِدًّا)',
        patternArabic: 'نَعْتٌ + جِدًّا (مَفْعُولٌ مُطْلَقٌ)',
        example: 'كَانَ الْمَنْظَرُ جَمِيلًا جِدًّا وَالْهَوَاءُ نَقِيًّا',
        explanation: 'Menambahkan penekanan kualitas keindahan pemandangan.'
      }
    ],
    contohInsya: 'فِي الْعُطْلَةِ الْمَاضِيَةِ، ذَهَبْتُ مَعَ أُسْرَتِي إِلَى شَاطِئِ الْبَحْرِ. رَكِبْنَا السَّيَّارَةَ. كَانَ الْمَنْظَرُ هُنَاكَ جَمِيلًا جِدًّا.',
    kesalahanUmum: [
      'Salah menggunakan bentuk fi\'il madhi untuk menceritakan masa lampau (sering tertukar dengan fi\'il mudhari\').'
    ]
  },
  {
    id: 'tiknulujiya',
    titleArabic: 'التِّكْنُولُوجِيَا وَالِاتِّصَالَاتُ',
    titleIndo: 'Teknologi Informasi & Komunikasi',
    grade: 'Kelas X',
    imageUrl: '/images/theme_tiknulujiya_1785595472733.jpg',
    prompt: 'Bagaimana peran teknologi (seperti handphone dan internet) dalam menunjang belajarmu di Madrasah?',
    mufradat: [
      { word: 'هَاتِفٌ مَحْمُولٌ', meaning: 'HP', pronunciation: 'Haatifun mahmuulun', icon: '📱', category: 'Perangkat' },
      { word: 'شَبَكَةٌ', meaning: 'Jaringan', pronunciation: 'Syabakatun', icon: '📡', category: 'Teknologi' },
      { word: 'حَاسُوبٌ', meaning: 'Komputer', pronunciation: 'Haasuubun', icon: '💻', category: 'Perangkat' },
      { word: 'إِنْتَرْنِت', meaning: 'Internet', pronunciation: 'Intarnit', icon: '🌐', category: 'Teknologi' },
      { word: 'يَسْتَخْدِمُ', meaning: 'Menggunakan', pronunciation: 'Yastakhdimu', icon: '⚡', category: 'Aktivitas' },
      { word: 'سَرِيعٌ', meaning: 'Cepat', pronunciation: 'Sarii\'un', icon: '🚀', category: 'Sifat' },
      { word: 'مَعْلُومَاتٌ', meaning: 'Informasi', pronunciation: 'Ma\'luumaatun', icon: '📊', category: 'Data' },
      { word: 'يُرْسِلُ', meaning: 'Mengirim', pronunciation: 'Yursilu', icon: '📨', category: 'Aktivitas' },
      { word: 'رِسَالَةٌ', meaning: 'Pesan', pronunciation: 'Risaalatun', icon: '💬', category: 'Komunikasi' },
      { word: 'يُسَهِّلُ', meaning: 'Memudahkan', pronunciation: 'Yusahhilu', icon: '💡', category: 'Aktivitas' }
    ],
    tarkib: [
      {
        name: 'Pola Tujuan (لِـ + مَصْدَرٌ / فِعْلٌ مُضَارِعٌ)',
        patternArabic: 'لِـ + اسْمٌ مَجْرُورٌ / فِعْلٌ مَنْصُوبٌ',
        example: 'أَسْتَخْدِمُ الْحَاسُوبَ لِلْبَحْثِ عَنِ الْمَعْلُومَاتِ',
        explanation: 'Menyatakan fungsi/tujuan (untuk mencari informasi, untuk belajar).'
      },
      {
        name: 'Fi\'il Berpasangan Huruf Jar Khusus',
        patternArabic: 'فِعْلٌ + حَرْفُ جَرٍّ مُلَازِمٌ',
        example: 'بَحَثَ عَنْ (Mencari) / حَصَلَ عَلَى (Mendapatkan)',
        explanation: 'Beberapa kata kerja harus dipasangkan dengan huruf jar yang tepat (seperti عَنْ untuk mencari).'
      }
    ],
    contohInsya: 'نَحْنُ نَعِيشُ فِي عَصْرِ التِّكْنُولُوجِيَا. أَسْتَخْدِمُ الْحَاسُوبَ وَالْهَاتِفَ لِلْبَحْثِ عَنِ الْمَعْلُومَاتِ. الْإِنْتَرْنِت يُسَهِّلُ الدِّرَاسَةَ.',
    kesalahanUmum: [
      'Salah menggunakan huruf jar yang berpasangan dengan kata kerja (misal: بَحَثَ عَنْ bukan بَحَثَ لِـ).'
    ]
  }
];
