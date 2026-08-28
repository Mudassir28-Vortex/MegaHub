// Authentic Quran Text, Tajweed Breakdown & Word-by-Word Translations
export const SURAH_FATIHAH = {
  number: 1,
  name: "Al-Fatihah",
  arabicName: "الفاتحة",
  meaning: "The Opening",
  juz: 1,
  page: 1,
  totalVerses: 7,
  revelation: "Meccan",
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahSegments: [
    { text: "بِسْمِ ", rule: null },
    { text: "اللَّهِ ", rule: "ghunnah", ruleId: "ghunnah", tajweedLabel: "Lam of Jalalah" },
    { text: "الرَّحْمَٰنِ ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Asli" },
    { text: "الرَّحِيمِ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Arid Lissukoon" },
  ],
  verses: [
    {
      number: 1,
      arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      transliteration: "Bismillāhir-Raḥmānir-Raḥīm",
      englishTranslation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      urduTranslation: "شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے",
      audioTimestamp: { start: 0, end: 5.5 },
      segments: [
        { text: "بِسْمِ ", rule: null },
        { text: "اللَّ", rule: "ghunnah", ruleId: "ghunnah", explanation: "Lam Jalalah: Pronounced with reverence (Tafkheem)." },
        { text: "هِ ", rule: null },
        { text: "الرَّحْمَٰ", rule: "madd", ruleId: "madd", explanation: "Madd Asli: Natural elongation of 2 counts on Alif." },
        { text: "نِ ", rule: null },
        { text: "الرَّحِ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon: 2, 4, or 6 counts before stopping on Meem." },
        { text: "يمِ", rule: null }
      ],
      words: [
        { arabic: "بِسْمِ", english: "In (the) name", root: "س م و", grammar: "Preposition + Noun" },
        { arabic: "اللَّهِ", english: "(of) Allah", root: "أ ل ه", grammar: "Proper Noun (Jalalah)" },
        { arabic: "الرَّحْمَٰنِ", english: "the Entirely Merciful", root: "ر ح م", grammar: "Adjective (Intensive)" },
        { arabic: "الرَّحِيمِ", english: "the Especially Merciful", root: "ر ح م", grammar: "Adjective (Continuous)" }
      ]
    },
    {
      number: 2,
      arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      transliteration: "Al-ḥamdu lillāhi Rabbil-ʿālamīn",
      englishTranslation: "[All] praise is [due] to Allah, Lord of the worlds -",
      urduTranslation: "سب تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے",
      audioTimestamp: { start: 5.5, end: 11.2 },
      segments: [
        { text: "الْحَمْدُ ", rule: null },
        { text: "لِلَّ", rule: "ghunnah", ruleId: "ghunnah", explanation: "Lam Jalalah: Tarqeeq (light) due to preceding Kasrah." },
        { text: "هِ ", rule: null },
        { text: "رَبِّ ", rule: null },
        { text: "الْعَ", rule: null },
        { text: "ا", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 counts on Alif." },
        { text: "لَمِ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon: 2-4-6 counts upon stopping on Noon." },
        { text: "نَ", rule: null }
      ],
      words: [
        { arabic: "الْحَمْدُ", english: "[All] praise", root: "ح م د", grammar: "Definite Noun" },
        { arabic: "لِلَّهِ", english: "(is) for Allah", root: "أ ل ه", grammar: "Preposition + Proper Noun" },
        { arabic: "رَبِّ", english: "Lord", root: "ر ب ب", grammar: "Noun" },
        { arabic: "الْعَالَمِينَ", english: "(of) the worlds", root: "ع ل م", grammar: "Plural Noun" }
      ]
    },
    {
      number: 3,
      arabicText: "الرَّحْمَٰنِ الرَّحِيمِ",
      transliteration: "Ar-Raḥmānir-Raḥīm",
      englishTranslation: "The Entirely Merciful, the Especially Merciful,",
      urduTranslation: "بڑا مہربان نہایت رحم فرمانے والا ہے",
      audioTimestamp: { start: 11.2, end: 16.8 },
      segments: [
        { text: "الرَّحْمَٰ", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 counts." },
        { text: "نِ ", rule: null },
        { text: "الرَّحِ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon: 2-4-6 counts." },
        { text: "يمِ", rule: null }
      ],
      words: [
        { arabic: "الرَّحْمَٰنِ", english: "The Entirely Merciful", root: "ر ح م", grammar: "Adjective" },
        { arabic: "الرَّحِيمِ", english: "The Especially Merciful", root: "ر ح م", grammar: "Adjective" }
      ]
    },
    {
      number: 4,
      arabicText: "مَالِكِ يَوْمِ الدِّينِ",
      transliteration: "Māliki Yawmid-Dīn",
      englishTranslation: "Sovereign of the Day of Recompense.",
      urduTranslation: "روزِ جزا کا مالک ہے",
      audioTimestamp: { start: 16.8, end: 22.0 },
      segments: [
        { text: "مَ", rule: null },
        { text: "ا", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 vowel counts on Alif." },
        { text: "لِكِ ", rule: null },
        { text: "يَوْمِ ", rule: null },
        { text: "الدِّ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon: 2-4-6 counts upon stop." },
        { text: "نِ", rule: null }
      ],
      words: [
        { arabic: "مَالِكِ", english: "Master / Sovereign", root: "م ل ك", grammar: "Active Participle Noun" },
        { arabic: "يَوْمِ", english: "(of the) Day", root: "ي و م", grammar: "Noun" },
        { arabic: "الدِّينِ", english: "(of) Judgment / Recompense", root: "د ي ن", grammar: "Definite Noun" }
      ]
    },
    {
      number: 5,
      arabicText: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      transliteration: "Iyyāka naʿbudu wa-iyyāka nastaʿīn",
      englishTranslation: "It is You we worship and You we ask for help.",
      urduTranslation: "ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں",
      audioTimestamp: { start: 22.0, end: 28.5 },
      segments: [
        { text: "إِيَّاكَ ", rule: null },
        { text: "نَعْ", rule: "izhar", ruleId: "izhar", explanation: "Clear Ayn articulation from middle of throat." },
        { text: "بُدُ ", rule: null },
        { text: "وَإِيَّاكَ ", rule: null },
        { text: "نَسْتَعِ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon: 2, 4, 6 counts." },
        { text: "نُ", rule: null }
      ],
      words: [
        { arabic: "إِيَّاكَ", english: "You (Alone)", root: "أ ي ي", grammar: "Object Pronoun" },
        { arabic: "نَعْبُدُ", english: "we worship", root: "ع ب د", grammar: "Present Verb (1st Plural)" },
        { arabic: "وَإِيَّاكَ", english: "and You (Alone)", root: "أ ي ي", grammar: "Conjunction + Object Pronoun" },
        { arabic: "نَسْتَعِينُ", english: "we ask for help", root: "ع و ن", grammar: "Present Verb (Form X)" }
      ]
    },
    {
      number: 6,
      arabicText: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      transliteration: "Ihdinaṣ-ṣirāṭal-mustaqīm",
      englishTranslation: "Guide us to the straight path -",
      urduTranslation: "ہمیں سیدھے راستے کی ہدایت فرما",
      audioTimestamp: { start: 28.5, end: 35.0 },
      segments: [
        { text: "اهْدِنَا ", rule: null },
        { text: "الصِّرَ", rule: null },
        { text: "ا", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 counts on heavy Raa and Saad." },
        { text: "طَ ", rule: "qalqalah", ruleId: "qalqalah", explanation: "Taa letter has heavy quality (Itbaq & Isti'la)." },
        { text: "الْمُسْتَقِ", rule: null },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon upon stopping." },
        { text: "مَ", rule: null }
      ],
      words: [
        { arabic: "اهْدِنَا", english: "Guide us", root: "ه د ي", grammar: "Imperative Verb + Suffix (us)" },
        { arabic: "الصِّرَاطَ", english: "(to) the path", root: "ص ر ط", grammar: "Definite Noun" },
        { arabic: "الْمُسْتَقِيمَ", english: "the straight", root: "ق و م", grammar: "Definite Adjective (Form X)" }
      ]
    },
    {
      number: 7,
      arabicText: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      transliteration: "Ṣirāṭallaḏīna anʿamta ʿalayhim ġayril-maġḍūbi ʿalayhim walaḍ-ḍāllīn",
      englishTranslation: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
      urduTranslation: "ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ ان کا جن پر غضب نازل ہوا اور نہ گمراہوں کا",
      audioTimestamp: { start: 35.0, end: 50.0 },
      segments: [
        { text: "صِرَاطَ الَّذِينَ ", rule: null },
        { text: "أَ", rule: null },
        { text: "نْعَ", rule: "izhar", ruleId: "izhar", explanation: "Izhar Halqi: Noon Sakinah followed by throat letter Ayn (ع) — clear pronunciation without Ghunnah." },
        { text: "مْتَ ", rule: "izhar", ruleId: "izhar", explanation: "Izhar Shafawi: Meem Sakinah followed by Taa." },
        { text: "عَلَيْهِمْ ", rule: null },
        { text: "غَيْرِ ", rule: null },
        { text: "الْمَغْضُ", rule: null },
        { text: "و", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 counts on Waw with heavy Dhaad." },
        { text: "بِ ", rule: null },
        { text: "عَلَيْهِمْ ", rule: null },
        { text: "وَلَا ", rule: "madd", ruleId: "madd", explanation: "Madd Asli: 2 counts." },
        { text: "الضَّ", rule: null },
        { text: "ا", rule: "madd", ruleId: "madd", explanation: "Madd Lazim Kalimi Muthaqqal: 6 mandatory counts because letter following Alif is doubled (Shaddah on Lam)." },
        { text: "لِّ", rule: "ghunnah", ruleId: "ghunnah", explanation: "Shaddah on Lam with pressure." },
        { text: "ي", rule: "madd", ruleId: "madd", explanation: "Madd 'Arid Lissukoon (2-4-6 counts) before final stop." },
        { text: "نَ", rule: null }
      ],
      words: [
        { arabic: "صِرَاطَ", english: "(The) path", root: "ص ر ط", grammar: "Noun" },
        { arabic: "الَّذِينَ", english: "(of) those", root: "الذي", grammar: "Relative Pronoun" },
        { arabic: "أَنْعَمْتَ", english: "You bestowed favor", root: "ن ع م", grammar: "Past Verb (2nd Person)" },
        { arabic: "عَلَيْهِمْ", english: "upon them", root: "ع ل ى", grammar: "Preposition + Pronoun" },
        { arabic: "غَيْرِ", english: "not (of)", root: "غ ي ر", grammar: "Noun of Exception" },
        { arabic: "الْمَغْضُوبِ", english: "those who earned anger", root: "غ ض ب", grammar: "Passive Participle Noun" },
        { arabic: "عَلَيْهِمْ", english: "upon them", root: "ع ل ى", grammar: "Preposition + Pronoun" },
        { arabic: "وَلَا", english: "and not", root: "ل ا", grammar: "Conjunction + Negative" },
        { arabic: "الضَّالِّينَ", english: "those who are astray", root: "ض ل ل", grammar: "Active Participle (Plural)" }
      ]
    }
  ]
};

export const DAILY_DEEN_REMINDER = {
  arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
  urdu: "اور اللہ کے ذکر میں دلوں کو سکون ملتا ہے",
  english: "Verily, in the remembrance of Allah do hearts find rest.",
  source: "Surah Ar-Ra'd (13:28)",
  benefit: "Strengthens inner peace, reduces anxiety, and keeps the believer connected to the Creator in every moment.",
  audioUrl: "https://everyayah.com/data/Alafasy_128kbps/013028.mp3"
};
