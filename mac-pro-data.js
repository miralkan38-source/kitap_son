// 8. Sınıf Arapça · 1. Ünite (Mac Pro Sürümü — Sözlük, Mazi Fiil Çekimleri & Dinleme Metinleri)
// Mevcut data.js dosyasına dokunmadan yalnızca mac-studio.html tarafından yüklenir.

window.MAC_PRO_DATA = {
  vocab: [
    // --- Ünite Girişi & Günlük Hayat Fiilleri (s. 10–21, 26–39, 46–53) ---
    {
      id: "v_isteykaza",
      ar: "اِسْتَيْقَظَ",
      tr: "uyandı",
      type: "fiil",
      pages: [10, 11, 12, 13, 14, 15, 16, 17, 24, 32, 33, 46, 53],
      exampleAr: "اِسْتَيْقَظْتُ مُبَكِّرًا في السّاعَةِ السّادِسَةِ.",
      exampleTr: "Saat altıda erkenden uyandım.",
      conj: [
        { p: "أَنا", stem: "اِسْتَيْقَظْ", suf: "تُ", tr: "uyandım" },
        { p: "نَحْنُ", stem: "اِسْتَيْقَظْ", suf: "نا", tr: "uyandık" },
        { p: "أَنْتَ", stem: "اِسْتَيْقَظْ", suf: "تَ", tr: "uyandın (erkek)" },
        { p: "أَنْتِ", stem: "اِسْتَيْقَظْ", suf: "تِ", tr: "uyandın (kız)" },
        { p: "هُوَ", stem: "اِسْتَيْقَظَ", suf: "", tr: "uyandı (o - erkek)" },
        { p: "هِيَ", stem: "اِسْتَيْقَظَ", suf: "تْ", tr: "uyandı (o - kız)" }
      ]
    },
    {
      id: "v_gasale",
      ar: "غَسَلَ يَدَيْهِ وَوَجْهَهُ",
      tr: "ellerini ve yüzünü yıkadı",
      type: "fiil",
      pages: [10, 12, 13, 14, 15, 16, 17, 32, 46, 52],
      exampleAr: "غَسَلْتُ يَدَيَّ وَوَجْهي بالماءِ.",
      exampleTr: "Ellerimi ve yüzümü suyla yıkadım.",
      conj: [
        { p: "أَنا", stem: "غَسَلْ", suf: "تُ", tr: "yıkadım" },
        { p: "نَحْنُ", stem: "غَسَلْ", suf: "نا", tr: "yıkadık" },
        { p: "أَنْتَ", stem: "غَسَلْ", suf: "تَ", tr: "yıkadın (e)" },
        { p: "أَنْتِ", stem: "غَسَلْ", suf: "تِ", tr: "yıkadın (k)" },
        { p: "هُوَ", stem: "غَسَلَ", suf: "", tr: "yıkadı (e)" },
        { p: "هِيَ", stem: "غَسَلَ", suf: "تْ", tr: "yıkadı (k)" }
      ]
    },
    {
      id: "v_tevaddae",
      ar: "تَوَضَّأَ",
      tr: "abdest aldı",
      type: "fiil",
      pages: [12, 13, 14, 15, 16, 17, 32, 33, 53],
      exampleAr: "تَوَضَّأَ حُسَيْن قَبْلَ الصَّلاةِ.",
      exampleTr: "Hüseyin namazdan önce abdest aldı.",
      conj: [
        { p: "أَنا", stem: "تَوَضَّأْ", suf: "تُ", tr: "abdest aldım" },
        { p: "نَحْنُ", stem: "تَوَضَّأْ", suf: "نا", tr: "abdest aldık" },
        { p: "أَنْتَ", stem: "تَوَضَّأْ", suf: "تَ", tr: "abdest aldın (e)" },
        { p: "أَنْتِ", stem: "تَوَضَّأْ", suf: "تِ", tr: "abdest aldın (k)" },
        { p: "هُوَ", stem: "تَوَضَّأَ", suf: "", tr: "abdest aldı (e)" },
        { p: "هِيَ", stem: "تَوَضَّأَ", suf: "تْ", tr: "abdest aldı (k)" }
      ]
    },
    {
      id: "v_salla",
      ar: "صَلّى",
      tr: "namaz kıldı",
      type: "fiil",
      pages: [13, 14, 15, 16, 17, 21, 30, 32, 33, 53],
      exampleAr: "صَلَّيْنا صَلاةَ المَغْرِبِ في المَسْجِدِ.",
      exampleTr: "Akşam namazını camide kıldık.",
      conj: [
        { p: "أَنا", stem: "صَلَّيْ", suf: "تُ", tr: "namaz kıldım" },
        { p: "نَحْنُ", stem: "صَلَّيْ", suf: "نا", tr: "namaz kıldık" },
        { p: "أَنْتَ", stem: "صَلَّيْ", suf: "تَ", tr: "namaz kıldın (e)" },
        { p: "أَنْتِ", stem: "صَلَّيْ", suf: "تِ", tr: "namaz kıldın (k)" },
        { p: "هُوَ", stem: "صَلّى", suf: "", tr: "namaz kıldı (e)" },
        { p: "هِيَ", stem: "صَلَّ", suf: "تْ", tr: "namaz kıldı (k)" }
      ]
    },
    {
      id: "v_dea",
      ar: "دَعا",
      tr: "dua etti",
      type: "fiil",
      pages: [14, 15, 30, 31, 32, 33],
      exampleAr: "نَحْنُ دَعَوْنا بَعْدَ الصَّلاةِ.",
      exampleTr: "Biz namazdan sonra dua ettik.",
      conj: [
        { p: "أَنا", stem: "دَعَوْ", suf: "تُ", tr: "dua ettim" },
        { p: "نَحْنُ", stem: "دَعَوْ", suf: "نا", tr: "dua ettik" },
        { p: "أَنْتَ", stem: "دَعَوْ", suf: "تَ", tr: "dua ettin (e)" },
        { p: "أَنْتِ", stem: "دَعَوْ", suf: "تِ", tr: "dua ettin (k)" },
        { p: "هُوَ", stem: "دَعا", suf: "", tr: "dua etti (e)" },
        { p: "هِيَ", stem: "دَعَ", suf: "تْ", tr: "dua etti (k)" }
      ]
    },
    {
      id: "v_rattebe",
      ar: "رَتَّبَ غُرْفَتَهُ",
      tr: "odasını topladı / düzenledi",
      type: "fiil",
      pages: [13, 14, 15, 16, 17, 32, 34, 46],
      exampleAr: "رَتَّبْتُ غُرْفَتي في الصَّباحِ.",
      exampleTr: "Sabah odamı topladım.",
      conj: [
        { p: "أَنا", stem: "رَتَّبْ", suf: "تُ", tr: "topladım" },
        { p: "نَحْنُ", stem: "رَتَّبْ", suf: "نا", tr: "topladık" },
        { p: "أَنْتَ", stem: "رَتَّبْ", suf: "تَ", tr: "topladın (e)" },
        { p: "أَنْتِ", stem: "رَتَّبْ", suf: "تِ", tr: "topladın (k)" },
        { p: "هُوَ", stem: "رَتَّبَ", suf: "", tr: "topladı (e)" },
        { p: "هِيَ", stem: "رَتَّبَ", suf: "تْ", tr: "topladı (k)" }
      ]
    },
    {
      id: "v_tenavele",
      ar: "تَناوَلَ الفَطورَ",
      tr: "kahvaltı yaptı",
      type: "fiil",
      pages: [12, 13, 14, 15, 16, 17, 21, 32, 33, 46],
      exampleAr: "تَناوَلْتُ الفَطورَ مَعَ أُسْرَتي.",
      exampleTr: "Ailemle kahvaltı yaptım.",
      conj: [
        { p: "أَنا", stem: "تَناوَلْ", suf: "تُ", tr: "yedim / yaptım" },
        { p: "نَحْنُ", stem: "تَناوَلْ", suf: "نا", tr: "yedik / yaptık" },
        { p: "أَنْتَ", stem: "تَناوَلْ", suf: "تَ", tr: "yedin (e)" },
        { p: "أَنْتِ", stem: "تَناوَلْ", suf: "تِ", tr: "yedin (k)" },
        { p: "هُوَ", stem: "تَناوَلَ", suf: "", tr: "yedi (e)" },
        { p: "هِيَ", stem: "تَناوَلَ", suf: "تْ", tr: "yedi (k)" }
      ]
    },
    {
      id: "v_lebise",
      ar: "لَبِسَ مَلابِسَهُ",
      tr: "kıyafetlerini giydi",
      type: "fiil",
      pages: [13, 14, 15, 16, 17, 32, 34, 46],
      exampleAr: "لَبِسْتُ مَلابِسَ المَدْرَسَةِ.",
      exampleTr: "Okul kıyafetlerini giydim.",
      conj: [
        { p: "أَنا", stem: "لَبِسْ", suf: "تُ", tr: "giydim" },
        { p: "نَحْنُ", stem: "لَبِسْ", suf: "نا", tr: "giydik" },
        { p: "أَنْتَ", stem: "لَبِسْ", suf: "تَ", tr: "giydin (e)" },
        { p: "أَنْتِ", stem: "لَبِسْ", suf: "تِ", tr: "giydin (k)" },
        { p: "هُوَ", stem: "لَبِسَ", suf: "", tr: "giydi (e)" },
        { p: "هِيَ", stem: "لَبِسَ", suf: "تْ", tr: "giydi (k)" }
      ]
    },
    {
      id: "v_harace",
      ar: "خَرَجَ مِنْ",
      tr: "...-den çıktı",
      type: "fiil",
      pages: [18, 19, 20, 21, 28, 30, 31, 32, 33, 40, 53],
      exampleAr: "خَرَجْنا مِنَ المَدْرَسَةِ ظُهْرًا.",
      exampleTr: "Öğlen okuldan çıktık.",
      conj: [
        { p: "أَنا", stem: "خَرَجْ", suf: "تُ", tr: "çıktım" },
        { p: "نَحْنُ", stem: "خَرَجْ", suf: "نا", tr: "çıktık" },
        { p: "أَنْتَ", stem: "خَرَجْ", suf: "تَ", tr: "çıktın (e)" },
        { p: "أَنْتِ", stem: "خَرَجْ", suf: "تِ", tr: "çıktın (k)" },
        { p: "هُوَ", stem: "خَرَجَ", suf: "", tr: "çıktı (e)" },
        { p: "هِيَ", stem: "خَرَجَ", suf: "تْ", tr: "çıktı (k)" }
      ]
    },
    {
      id: "v_zehebe",
      ar: "ذَهَبَ إلى",
      tr: "...-e gitti",
      type: "fiil",
      pages: [18, 19, 20, 21, 26, 28, 29, 31, 32, 40, 53],
      exampleAr: "ذَهَبَ عَلِيّ مَعَ صَديقِهِ إلى المَسْجِدِ.",
      exampleTr: "Ali arkadaşıyla camiye gitti.",
      conj: [
        { p: "أَنا", stem: "ذَهَبْ", suf: "تُ", tr: "gittim" },
        { p: "نَحْنُ", stem: "ذَهَبْ", suf: "نا", tr: "gittik" },
        { p: "أَنْتَ", stem: "ذَهَبْ", suf: "تَ", tr: "gittin (e)" },
        { p: "أَنْتِ", stem: "ذَهَبْ", suf: "تِ", tr: "gittin (k)" },
        { p: "هُوَ", stem: "ذَهَبَ", suf: "", tr: "gitti (e)" },
        { p: "هِيَ", stem: "ذَهَبَ", suf: "تْ", tr: "gitti (k)" }
      ]
    },
    {
      id: "v_recaa",
      ar: "رَجَعَ إلى",
      tr: "...-e döndü",
      type: "fiil",
      pages: [18, 19, 20, 21, 28, 32, 34, 40, 46, 53],
      exampleAr: "رَجَعَتْ عائِشَةُ إلى بَيْتِها.",
      exampleTr: "Ayşe evine döndü.",
      conj: [
        { p: "أَنا", stem: "رَجَعْ", suf: "تُ", tr: "döndüm" },
        { p: "نَحْنُ", stem: "رَجَعْ", suf: "نا", tr: "döndük" },
        { p: "أَنْتَ", stem: "رَجَعْ", suf: "تَ", tr: "döndün (e)" },
        { p: "أَنْتِ", stem: "رَجَعْ", suf: "تِ", tr: "döndün (k)" },
        { p: "هُوَ", stem: "رَجَعَ", suf: "", tr: "döndü (e)" },
        { p: "هِيَ", stem: "رَجَعَ", suf: "تْ", tr: "döndü (k)" }
      ]
    },
    {
      id: "v_tealleme",
      ar: "تَعَلَّمَ",
      tr: "öğrendi",
      type: "fiil",
      pages: [19, 20, 21, 28, 31, 32, 35, 42, 51],
      exampleAr: "أَنا وَأَصْدِقائي تَعَلَّمْنا العَرَبِيَّةَ.",
      exampleTr: "Ben ve arkadaşlarım Arapça öğrendik.",
      conj: [
        { p: "أَنا", stem: "تَعَلَّمْ", suf: "تُ", tr: "öğrendim" },
        { p: "نَحْنُ", stem: "تَعَلَّمْ", suf: "نا", tr: "öğrendik" },
        { p: "أَنْتَ", stem: "تَعَلَّمْ", suf: "تَ", tr: "öğrendin (e)" },
        { p: "أَنْتِ", stem: "تَعَلَّمْ", suf: "تِ", tr: "öğrendin (k)" },
        { p: "هُوَ", stem: "تَعَلَّمَ", suf: "", tr: "öğrendi (e)" },
        { p: "هِيَ", stem: "تَعَلَّمَ", suf: "تْ", tr: "öğrendi (k)" }
      ]
    },
    {
      id: "v_leibe",
      ar: "لَعِبَ",
      tr: "oynadı",
      type: "fiil",
      pages: [19, 20, 21, 30, 31, 32, 35, 40, 46],
      exampleAr: "نَحْنُ لَعِبْنا مَعَ صَديقاتِنا.",
      exampleTr: "Biz kız arkadaşlarımızla oynadık.",
      conj: [
        { p: "أَنا", stem: "لَعِبْ", suf: "تُ", tr: "oynadım" },
        { p: "نَحْنُ", stem: "لَعِبْ", suf: "نا", tr: "oynadık" },
        { p: "أَنْتَ", stem: "لَعِبْ", suf: "تَ", tr: "oynadın (e)" },
        { p: "أَنْتِ", stem: "لَعِبْ", suf: "تِ", tr: "oynadın (k)" },
        { p: "هُوَ", stem: "لَعِبَ", suf: "", tr: "oynadı (e)" },
        { p: "هِيَ", stem: "لَعِبَ", suf: "تْ", tr: "oynadı (k)" }
      ]
    },
    {
      id: "v_zakere",
      ar: "ذاكَرَ دُروسَهُ",
      tr: "derslerine çalıştı",
      type: "fiil",
      pages: [19, 20, 32, 34, 38, 46, 53],
      exampleAr: "ذاكَرْتُ دُروسي في السّاعَةِ السّابِعَةِ إِلّا رُبْعًا.",
      exampleTr: "Yediye çeyrek kala derslerime çalıştım.",
      conj: [
        { p: "أَنا", stem: "ذاكَرْ", suf: "تُ", tr: "çalıştım" },
        { p: "نَحْنُ", stem: "ذاكَرْ", suf: "نا", tr: "çalıştık" },
        { p: "أَنْتَ", stem: "ذاكَرْ", suf: "تَ", tr: "çalıştın (e)" },
        { p: "أَنْتِ", stem: "ذاكَرْ", suf: "تِ", tr: "çalıştın (k)" },
        { p: "هُوَ", stem: "ذاكَرَ", suf: "", tr: "çalıştı (e)" },
        { p: "هِيَ", stem: "ذاكَرَ", suf: "تْ", tr: "çalıştı (k)" }
      ]
    },
    {
      id: "v_nazzafe",
      ar: "نَظَّفَ أَسْنانَهُ",
      tr: "dişlerini fırçaladı / temizledi",
      type: "fiil",
      pages: [13, 16, 32, 34, 46],
      exampleAr: "نَظَّفْتُ أَسْناني ثُمَّ نِمْتُ.",
      exampleTr: "Dişlerimi fırçaladım sonra uyudum.",
      conj: [
        { p: "أَنا", stem: "نَظَّفْ", suf: "تُ", tr: "temizledim" },
        { p: "نَحْنُ", stem: "نَظَّفْ", suf: "نا", tr: "temizledik" },
        { p: "أَنْتَ", stem: "نَظَّفْ", suf: "تَ", tr: "temizledin (e)" },
        { p: "أَنْتِ", stem: "نَظَّفْ", suf: "تِ", tr: "temizledin (k)" },
        { p: "هُوَ", stem: "نَظَّفَ", suf: "", tr: "temizledi (e)" },
        { p: "هِيَ", stem: "نَظَّفَ", suf: "تْ", tr: "temizledi (k)" }
      ]
    },
    {
      id: "v_name",
      ar: "نامَ",
      tr: "uyudu",
      type: "fiil",
      pages: [13, 16, 24, 32, 34, 46, 53],
      exampleAr: "نِمْتُ في السّاعَةِ الثّانِيَةَ عَشْرَةَ إِلّا ثُلُثًا لَيْلًا.",
      exampleTr: "Gece on ikiye yirmi kala uyudum.",
      conj: [
        { p: "أَنا", stem: "نِمْ", suf: "تُ", tr: "uyudum" },
        { p: "نَحْنُ", stem: "نِمْ", suf: "نا", tr: "uyuduk" },
        { p: "أَنْتَ", stem: "نِمْ", suf: "تَ", tr: "uyudun (e)" },
        { p: "أَنْتِ", stem: "نِمْ", suf: "تِ", tr: "uyudun (k)" },
        { p: "هُوَ", stem: "نامَ", suf: "", tr: "uyudu (e)" },
        { p: "هِيَ", stem: "نامَ", suf: "تْ", tr: "uyudu (k)" }
      ]
    },
    {
      id: "v_qarae",
      ar: "قَرَأَ",
      tr: "okudu",
      type: "fiil",
      pages: [21, 28, 32, 36, 37, 51],
      exampleAr: "قَرَأْتُ كِتابًا مُفيدًا.",
      exampleTr: "Faydalı bir kitap okudum.",
      conj: [
        { p: "أَنا", stem: "قَرَأْ", suf: "تُ", tr: "okudum" },
        { p: "نَحْنُ", stem: "قَرَأْ", suf: "نا", tr: "okuduk" },
        { p: "أَنْتَ", stem: "قَرَأْ", suf: "تَ", tr: "okudun (e)" },
        { p: "أَنْتِ", stem: "قَرَأْ", suf: "تِ", tr: "okudun (k)" },
        { p: "هُوَ", stem: "قَرَأَ", suf: "", tr: "okudu (e)" },
        { p: "هِيَ", stem: "قَرَأَ", suf: "تْ", tr: "okudu (k)" }
      ]
    },
    {
      id: "v_ketebe",
      ar: "كَتَبَ",
      tr: "yazdı",
      type: "fiil",
      pages: [21, 28, 32, 46, 47, 48, 49, 51],
      exampleAr: "كَتَبْنا الواجِباتِ في الدَّفْتَرِ.",
      exampleTr: "Ödevleri deftere yazdık.",
      conj: [
        { p: "أَنا", stem: "كَتَبْ", suf: "تُ", tr: "yazdım" },
        { p: "نَحْنُ", stem: "كَتَبْ", suf: "نا", tr: "yazdık" },
        { p: "أَنْتَ", stem: "كَتَبْ", suf: "تَ", tr: "yazdın (e)" },
        { p: "أَنْتِ", stem: "كَتَبْ", suf: "تِ", tr: "yazdın (k)" },
        { p: "هُوَ", stem: "كَتَبَ", suf: "", tr: "yazdı (e)" },
        { p: "هِيَ", stem: "كَتَبَ", suf: "تْ", tr: "yazdı (k)" }
      ]
    },

    // --- Saatler & Zaman İfadeleri (s. 22–27, 40–53) ---
    {
      id: "s_kem",
      ar: "كَمِ السّاعَةُ؟",
      tr: "Saat kaç?",
      type: "saat",
      pages: [22, 23, 24, 25, 40, 41, 53],
      exampleAr: "كَمِ السّاعَةُ الآنَ؟ السّاعَةُ الثّالِثَةُ وَالنِّصْفُ.",
      exampleTr: "Şimdi saat kaç? Saat üç buçuk."
    },
    {
      id: "s_rubu",
      ar: "وَالرُّبْعُ",
      tr: "çeyrek geçe (+15 dk)",
      type: "saat",
      pages: [22, 23, 24, 25, 53],
      exampleAr: "السّاعَةُ السّادِسَةُ وَالرُّبْعُ (06:15).",
      exampleTr: "Saat altı çeyrek (06:15)."
    },
    {
      id: "s_sulus",
      ar: "وَالثُّلُثُ",
      tr: "yirmi geçe (+20 dk)",
      type: "saat",
      pages: [22, 23, 24, 25, 53],
      exampleAr: "السّاعَةُ العاشِرَةُ وَالثُّلُثُ (10:20).",
      exampleTr: "Saat on yirmi (10:20)."
    },
    {
      id: "s_nisf",
      ar: "وَالنِّصْفُ",
      tr: "buçuk (+30 dk)",
      type: "saat",
      pages: [22, 23, 24, 25, 53],
      exampleAr: "السّاعَةُ السّابِعَةُ وَالنِّصْفُ (07:30).",
      exampleTr: "Saat yedi buçuk (07:30)."
    },
    {
      id: "s_illa_rub",
      ar: "إِلّا رُبْعًا",
      tr: "çeyrek kala (-15 dk)",
      type: "saat",
      pages: [22, 23, 24, 25, 53],
      exampleAr: "السّاعَةُ الخامِسَةُ إِلّا رُبْعًا (04:45).",
      exampleTr: "Saat beşe çeyrek kala (04:45)."
    },
    {
      id: "s_illa_sulus",
      ar: "إِلّا ثُلُثًا",
      tr: "yirmi kala (-20 dk)",
      type: "saat",
      pages: [22, 23, 24, 25, 53],
      exampleAr: "السّاعَةُ الثّانِيَةَ عَشْرَةَ إِلّا ثُلُثًا (11:40).",
      exampleTr: "Saat on ikiye yirmi kala (11:40)."
    },
    {
      id: "s_sabahan",
      ar: "صَباحًا / ظُهْرًا / مَساءً / لَيْلًا",
      tr: "sabah / öğlen / akşam / gece",
      type: "saat",
      pages: [22, 23, 24, 25, 30, 32, 50, 53],
      exampleAr: "أَنا خَرَجْتُ مِنَ المَدْرَسَةِ ظُهْرًا.",
      exampleTr: "Ben öğlen okuldan çıktım."
    },

    // --- Bağlaçlar & Ünite İfadeleri ---
    {
      id: "i_maza",
      ar: "ماذا فَعَلْتَ أَمْسِ؟",
      tr: "Dün ne yaptın?",
      type: "ifade",
      pages: [10, 11, 12, 40, 41, 42, 43, 44, 45],
      exampleAr: "ماذا فَعَلْتَ أَمْسِ يا أَحْمَدُ؟",
      exampleTr: "Dün ne yaptın Ahmet?"
    },
    {
      id: "i_mubekkiren",
      ar: "مُبَكِّرًا",
      tr: "erkenden",
      type: "ifade",
      pages: [13, 21, 32, 33, 39, 46],
      exampleAr: "خَرَجَ عَلِيٌّ مِنْ بَيْتِهِ مُبَكِّرًا.",
      exampleTr: "Ali evinden erkenden çıktı."
    },
    {
      id: "i_evvelen",
      ar: "أَوَّلًا · ثُمَّ · أَخيرًا",
      tr: "ilk olarak · sonra · son olarak",
      type: "ifade",
      pages: [46, 47, 48, 49],
      exampleAr: "أَوَّلًا تَوَضَّأْتُ ثُمَّ صَلَّيْتُ وَأَخيرًا نِمْتُ.",
      exampleTr: "İlk olarak abdest aldım, sonra namaz kıldım ve son olarak uyudum."
    },
    {
      id: "i_kable_bade",
      ar: "قَبْلَ / بَعْدَ",
      tr: "önce / sonra",
      type: "ifade",
      pages: [30, 46, 47, 48, 53],
      exampleAr: "تَوَضَّأَ حُسَيْن قَبْلَ الصَّلاةِ وَدَعا بَعْدَ الصَّلاةِ.",
      exampleTr: "Hüseyin namazdan önce abdest aldı ve namazdan sonra dua etti."
    },
    {
      id: "i_esdika",
      ar: "صَديقٌ / أَصْدِقاءُ",
      tr: "arkadaş / arkadaşlar",
      type: "ifade",
      pages: [21, 30, 31, 40, 46, 49],
      exampleAr: "لَعِبْتُ مَعَ أَصْدِقائي في الحَديقَةِ.",
      exampleTr: "Bahçede arkadaşlarımla oynadım."
    },
    {
      id: "i_medrese",
      ar: "المَدْرَسَةُ / المَسْجِدُ / البَيْتُ",
      tr: "okul / cami / ev",
      type: "ifade",
      pages: [14, 15, 20, 21, 30, 32, 46, 53],
      exampleAr: "ذَهَبْتُ إلى المَسْجِدِ ثُمَّ رَجَعْتُ إلى البَيْتِ.",
      exampleTr: "Camiye gittim sonra eve döndüm."
    }
  ],

  // Ses dosyalarına ait Arapça + Türkçe dinleme metinleri (Ses Oynatıcısında Aç/Kapa)
  transcripts: {
    "media/hs_4.mp3": {
      title: "Ses 1 · Dinle ve Görseli Seç (s. 14)",
      lines: [
        { ar: "١. تَوَضَّأْتُ.", tr: "1. Abdest aldım." },
        { ar: "٢. رَتَّبْتُ غُرْفَتي.", tr: "2. Odamı topladım." },
        { ar: "٣. تَناوَلْتُ الفَطورَ.", tr: "3. Kahvaltı yaptım." }
      ]
    },
    "media/hs_8.mp3": {
      title: "Ses 5 · Günlük Rutinler (s. 16)",
      lines: [
        { ar: "أَنا مَرْوَة. غَسَلْتُ يَدَيَّ وَتَناوَلْتُ الفَطورَ.", tr: "Ben Merve. Ellerimi yıkadım ve kahvaltı yaptım." }
      ]
    },
    "media/hs_14.mp3": {
      title: "Ses 9 · Görselleri Seslerle Eşleştir (s. 20)",
      lines: [
        { ar: "صِلْ بَيْنَ الصُّوَرِ وَالأَصْواتِ.", tr: "Görsellerle sesleri eşleştir." },
        { ar: "١. خَرَجَ مِنَ البَيْتِ.", tr: "1. Evden çıktı." },
        { ar: "٢. تَعَلَّمَ العَرَبِيَّةَ.", tr: "2. Arapça öğrendi." }
      ]
    },
    "media/hs_16.mp3": {
      title: "Ses 11 · Uygun Kelimeyi Seç (s. 21)",
      lines: [
        { ar: "١. ذَهَبَ عَلِيٌّ مَعَ صَديقِهِ.", tr: "1. Ali arkadaşıyla gitti." },
        { ar: "٢. رَجَعَتْ عائِشَةُ إلى بَيْتِها.", tr: "2. Ayşe evine döndü." },
        { ar: "٣. أَنا وَأَصْدِقائي تَعَلَّمْنا العَرَبِيَّةَ.", tr: "3. Ben ve arkadaşlarım Arapça öğrendik." },
        { ar: "٤. لَعِبْتُ مَعَ أَصْدِقائي.", tr: "4. Arkadaşlarımla oynadım." },
        { ar: "٥. أَنْتِ خَرَجْتِ مِنَ المَدْرَسَةِ.", tr: "5. Sen okuldan çıktın." }
      ]
    },
    "media/hs_21.mp3": {
      title: "Ses 13 · Uygun Saati Seç (s. 24)",
      lines: [
        { ar: "١. اِسْتَيْقَظَ عَلِيٌّ في السّاعَةِ السّادِسَةِ وَالرُّبْعِ.", tr: "1. Ali saat 06:15'te uyandı." },
        { ar: "٢. السّاعَةُ العاشِرَةُ وَالثُّلُثُ.", tr: "2. Saat 10:20." },
        { ar: "٣. السّاعَةُ التّاسِعَةُ إِلّا رُبْعًا.", tr: "3. Saat 08:45." }
      ]
    },
    "media/hs_26.mp3": {
      title: "Ses 16 · Halid'in Günü (s. 46)",
      lines: [
        { ar: "مَرْحَبًا، اِسْمي خالِد. اِسْتَيْقَظْتُ مُبَكِّرًا...", tr: "Merhaba, adım Halid. Erkenden uyandım..." },
        { ar: "لَعِبْتُ مَعَ كَلْبي في الحَديقَةِ، ذاكَرْتُ دُروسي، وَأَخيرًا نَظَّفْتُ أَسْناني ثُمَّ نِمْتُ.", tr: "Bahçede köpeğimle oynadım, derslerime çalıştım ve son olarak dişlerimi fırçaladım sonra uyudum." }
      ]
    }
  },

  // Konuşma Bölümü (Sayfa 40–45 · التَّحَدُّث / المُحادَثَة) Telaffuz & Doğruluk Kontrolü Cümleleri
  speakingExercises: [
    {
      id: "spk_p40_1",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "أَحْمَد",
      ar: "مَتى اسْتَيْقَظْتَ صَباحًا يا مُحَمَّد؟",
      tr: "Sabah ne zaman uyandın Muhammed?"
    },
    {
      id: "spk_p40_2",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "مُحَمَّد",
      ar: "اِسْتَيْقَظْتُ في السّاعَةِ السّادِسَةِ إِلّا رُبْعًا.",
      tr: "Saat altıya çeyrek kala uyandım."
    },
    {
      id: "spk_p40_3",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "أَحْمَد",
      ar: "ماذا فَعَلْتَ بَعْدَ ذلِكَ؟",
      tr: "Ondan sonra ne yaptın?"
    },
    {
      id: "spk_p40_4",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "مُحَمَّد",
      ar: "تَوَضَّأْتُ وَصَلَّيْتُ صَلاةَ الفَجْرِ.",
      tr: "Abdest aldım ve sabah namazını kıldım."
    },
    {
      id: "spk_p40_5",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "أَحْمَد",
      ar: "ثُمَّ ماذا فَعَلْتَ؟",
      tr: "Sonra ne yaptın?"
    },
    {
      id: "spk_p40_6",
      page: 40,
      group: "Etkinlik 1 · Sabah Diyaloğu (في الصَّباح)",
      speaker: "مُحَمَّد",
      ar: "تَناوَلْتُ الفَطورَ مَعَ عائِلَتي في السّاعَةِ الثّامِنَةِ وَالثُّلُثِ.",
      tr: "Saat sekizi yirmi geçe ailemle kahvaltı yaptım."
    },
    {
      id: "spk_p40_7",
      page: 40,
      group: "Etkinlik 1 · Akşam Diyaloğu (في المَساء)",
      speaker: "بَتول",
      ar: "ماذا فَعَلْتِ مَساءَ أَمْسِ؟",
      tr: "Dün akşam ne yaptın?"
    },
    {
      id: "spk_p40_8",
      page: 40,
      group: "Etkinlik 1 · Akşam Diyaloğu (في المَساء)",
      speaker: "زَيْنَب",
      ar: "تَناوَلْتُ العَشاءَ في السّاعَةِ السّابِعَةِ وَالرُّبْعِ، ثُمَّ ذاكَرْتُ دُروسي.",
      tr: "Saat yedi çeyrekte akşam yemeği yedim, sonra derslerime çalıştım."
    },
    {
      id: "spk_p40_9",
      page: 40,
      group: "Etkinlik 1 · Akşam Diyaloğu (في المَساء)",
      speaker: "بَتول",
      ar: "هَلْ نِمْتِ بَعْدَ ذلِكَ؟",
      tr: "Ondan sonra uyudun mu?"
    },
    {
      id: "spk_p40_10",
      page: 40,
      group: "Etkinlik 1 · Akşam Diyaloğu (في المَساء)",
      speaker: "زَيْنَب",
      ar: "لا، ما نِمْتُ. صَلَّيْتُ العِشاءَ وَقَبْلَ النَّوْمِ قَرَأْتُ الكِتابَ.",
      tr: "Hayır, uyumadım. Yatsı namazını kıldım ve uyumadan önce kitap okudum."
    },
    {
      id: "spk_p41_1",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "أَحْمَد",
      ar: "مَرْحَبًا يا فاطِمَة، هَلْ تَناوَلْتِ الفَطورَ؟",
      tr: "Merhaba Fatıma, kahvaltı yaptın mı?"
    },
    {
      id: "spk_p41_2",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "فاطِمَة",
      ar: "نَعَمْ، تَناوَلْتُ الفَطورَ في السّاعَةِ السّابِعَةِ وَالرُّبْعِ.",
      tr: "Evet, saat yedi çeyrekte kahvaltı yaptım."
    },
    {
      id: "spk_p41_3",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "أَحْمَد",
      ar: "ماذا فَعَلْتِ بَعْدَ الفَطورِ؟",
      tr: "Kahvaltıdan sonra ne yaptın?"
    },
    {
      id: "spk_p41_4",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "فاطِمَة",
      ar: "رَتَّبْتُ غُرْفَتي.",
      tr: "Odamı topladım."
    },
    {
      id: "spk_p41_5",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "أَحْمَد",
      ar: "هَلْ ذَهَبْتِ إلى المَدْرَسَةِ؟",
      tr: "Okula gittin mi?"
    },
    {
      id: "spk_p41_6",
      page: 41,
      group: "Etkinlik 2 · Diyalog Okuma",
      speaker: "فاطِمَة",
      ar: "لا، ما ذَهَبْتُ، ساعَدْتُ أُمّي في البَيْتِ.",
      tr: "Hayır, gitmedim, evde anneme yardım ettim."
    },
    {
      id: "spk_p41_7",
      page: 41,
      group: "Etkinlik 3 · Gününü Anlat",
      speaker: "Örnek",
      ar: "اِسْتَيْقَظْتُ صَباحًا وَغَسَلْتُ وَجْهي وَتَناوَلْتُ الفَطورَ.",
      tr: "Sabah uyandım, yüzümü yıkadım ve kahvaltı yaptım."
    },
    {
      id: "spk_p41_8",
      page: 41,
      group: "Etkinlik 3 · Gününü Anlat",
      speaker: "Örnek",
      ar: "لَعِبْتُ كُرَةَ السَّلَّةِ مَعَ أَصْدِقائي ثُمَّ رَجَعْتُ إلى البَيْتِ وَنِمْتُ.",
      tr: "Arkadaşlarımla basketbol oynadım, sonra eve döndüm ve uyudum."
    },
    {
      id: "spk_p42_1",
      page: 42,
      group: "Etkinlik 4 · Arkadaşına Sor",
      speaker: "Soru 1",
      ar: "مَتى اسْتَيْقَظْتَ؟",
      tr: "Ne zaman uyandın?"
    },
    {
      id: "spk_p42_2",
      page: 42,
      group: "Etkinlik 4 · Arkadaşına Sor",
      speaker: "Soru 2",
      ar: "ماذا فَعَلْتَ بَعْدَ الفَطورِ؟",
      tr: "Kahvaltıdan sonra ne yaptın?"
    },
    {
      id: "spk_p42_3",
      page: 42,
      group: "Etkinlik 4 · Arkadaşına Sor",
      speaker: "Soru 3",
      ar: "ماذا فَعَلْتَ مَساءً؟",
      tr: "Akşam ne yaptın?"
    },
    {
      id: "spk_p42_4",
      page: 42,
      group: "Etkinlik 4 · Arkadaşına Sor",
      speaker: "Soru 4",
      ar: "مَتى رَجَعْتَ إلى البَيْتِ؟",
      tr: "Eve ne zaman döndün?"
    },
    {
      id: "spk_p44_1",
      page: 44,
      group: "Etkinlik 7 · Fatıma'nın Günlüğü",
      speaker: "7:45",
      ar: "اِسْتَيْقَظْتُ في السّاعَةِ السّابِعَةِ وَالخَمْسَةِ وَالأَرْبَعينَ.",
      tr: "Saat 07:45'te uyandım."
    },
    {
      id: "spk_p44_2",
      page: 44,
      group: "Etkinlik 7 · Fatıma'nın Günlüğü",
      speaker: "8:15",
      ar: "رَتَّبْتُ غُرْفَتي.",
      tr: "Odamı topladım."
    },
    {
      id: "spk_p44_3",
      page: 44,
      group: "Etkinlik 7 · Fatıma'nın Günlüğü",
      speaker: "8:45",
      ar: "ذَهَبْتُ إلى دَوْرَةِ السِّباحَةِ.",
      tr: "Yüzme kursuna gittim."
    },
    {
      id: "spk_p44_4",
      page: 44,
      group: "Etkinlik 7 · Fatıma'nın Günlüğü",
      speaker: "13:15",
      ar: "تَناوَلْتُ الغَداءَ في المَقْصِفِ.",
      tr: "Kantin/yemekhanede öğle yemeği yedim."
    },
    {
      id: "spk_p44_5",
      page: 44,
      group: "Etkinlik 8 · Tablodan Cümle Kur",
      speaker: "Örnek",
      ar: "هُوَ ذَهَبَ إلى المُتْحَفِ في السّاعَةِ الحادِيَةَ عَشْرَةَ وَالرُّبْعِ ظُهْرًا.",
      tr: "O, öğlen saat on bir çeyrekte müzeye gitti."
    },
    {
      id: "spk_p45_1",
      page: 45,
      group: "Etkinlik 10 · Hikayeni Oluştur",
      speaker: "Örnek",
      ar: "اِسْتَيْقَظْتُ صَباحًا ثُمَّ نَظَّفْتُ أَسْناني وَصَلَّيْتُ وَذاكَرْتُ دُروسي.",
      tr: "Sabah uyandım, sonra dişlerimi fırçaladım, namaz kıldım ve derslerime çalıştım."
    }
  ]
};
