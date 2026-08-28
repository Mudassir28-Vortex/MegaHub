// Verified Tajweed Rules Dataset with Authenticated Color Codes & Explanations
export const TAJWEED_RULES = {
  ghunnah: {
    id: "ghunnah",
    name: "Ghunnah",
    arabicName: "غُنَّة",
    color: "#22c55e", // 🟢 Green
    colorClass: "tw-ghunnah",
    badgeClass: "badge-ghunnah",
    description: "A resonant nasal sound produced through the nasal cavity for exactly 2 vowel counts (Harakāt).",
    whenApplied: "Applies on Noon Mushaddadah (نّ) and Meem Mushaddadah (مّ), as well as during Ikhfa, Idgham with Ghunnah, and Iqlab.",
    duration: "2 Harakāt (approx. 1.5 - 2 seconds)",
    makhraj: "Khaishoom (Nasal cavity / خيشوم)",
    examples: [
      { text: "إِنَّ الَّذِينَ", highlight: "نَّ", surah: "Al-Baqarah 2:6" },
      { text: "مِّن مَّالِ اللَّهِ", highlight: "مِّ", surah: "An-Nur 24:33" }
    ]
  },
  madd: {
    id: "madd",
    name: "Madd",
    arabicName: "مَدّ",
    color: "#38bdf8", // 🔵 Blue / Sky
    colorClass: "tw-madd",
    badgeClass: "badge-madd",
    description: "Elongation or prolongation of the natural sound of the vowel letters (Alif, Waw, Yaa).",
    whenApplied: "Divided into Madd Asli (2 counts), Madd Muttasil (4-5 counts), Madd Munfasil (4-5 counts), and Madd Lazim (6 counts).",
    duration: "2 to 6 Harakāt depending on the sub-rule",
    makhraj: "Al-Jawf (Oral cavity / الجوف)",
    examples: [
      { text: "الضَّالِّينَ", highlight: "الضَّا", surah: "Al-Fatihah 1:7", note: "Madd Lazim Kalimi Muthaqqal (6 counts)" },
      { text: "جَاءَ نَصْرُ اللَّهِ", highlight: "جَاءَ", surah: "An-Nasr 110:1", note: "Madd Muttasil (4-5 counts)" }
    ]
  },
  ikhfa: {
    id: "ikhfa",
    name: "Ikhfa",
    arabicName: "إِخْفَاء",
    color: "#fb923c", // 🟠 Orange
    colorClass: "tw-ikhfa",
    badgeClass: "badge-ikhfa",
    description: "Concealment of Noon Sakinah (نْ) or Tanween when followed by any of the 15 Ikhfa letters.",
    whenApplied: "Pronouncing the Noon sound midway between Izhar and Idgham, accompanied by Ghunnah from the nose.",
    letters: "ص، ذ، ث، ك، ج، ش، ق، س، د، ط، ز، ف، ت، ض، ظ",
    duration: "2 Harakāt with nasalization",
    makhraj: "Khaishoom + Tongue near target letter point",
    examples: [
      { text: "مِن قَبْلُ", highlight: "ن قَ", surah: "Al-Baqarah 2:25" },
      { text: "أَنفُسَهُمْ", highlight: "نفُ", surah: "Al-Baqarah 2:9" }
    ]
  },
  idgham: {
    id: "idgham",
    name: "Idgham",
    arabicName: "إِدْغَام",
    color: "#c084fc", // 🟣 Purple
    colorClass: "tw-idgham",
    badgeClass: "badge-idgham",
    description: "Assimilation or merging of a vowelless letter into the following vowelled letter so they become one doubled letter.",
    whenApplied: "Noon Sakinah / Tanween followed by letters of Yarmaloon (ي، ر، م، ل، و، ن). Subdivided into with Ghunnah (ي، ن، م، و) and without Ghunnah (ل، ر).",
    duration: "Immediate transition, with 2 counts Ghunnah for (ي ن م و)",
    makhraj: "Merged sound into target letter",
    examples: [
      { text: "مَن يَقُولُ", highlight: "ن يَّ", surah: "Al-Baqarah 2:8", note: "Idgham with Ghunnah" },
      { text: "مِّن رَّبِّهِمْ", highlight: "ن رَّ", surah: "Al-Baqarah 2:5", note: "Idgham without Ghunnah" }
    ]
  },
  qalqalah: {
    id: "qalqalah",
    name: "Qalqalah",
    arabicName: "قَلْقَلَة",
    color: "#f43f5e", // 🔴 Red / Rose
    colorClass: "tw-qalqalah",
    badgeClass: "badge-qalqalah",
    description: "An echoing, bouncing, or rebounding sound produced on five specific letters when they carry Sukoon or are stopped upon.",
    whenApplied: "The letters of Qutb Jad (ق، ط، ب، ج، د). Divided into Sughra (minor - middle of word) and Kubra (major - end of verse upon stopping).",
    duration: "Quick distinct bounce without adding a vowel sound",
    letters: "ق، ط، ب، ج، د (Qutb Jad)",
    makhraj: "Specific articulation point of the letter",
    examples: [
      { text: "قُلْ هُوَ اللَّهُ أَحَدٌ", highlight: "دٌ", surah: "Al-Ikhlas 112:1", note: "Qalqalah Kubra" },
      { text: "يَجْعَلُونَ", highlight: "جْ", surah: "Al-Baqarah 2:19", note: "Qalqalah Sughra" },
      { text: "فَلَقٍ", highlight: "قٍ", surah: "Al-Falaq 113:1", note: "Qalqalah Kubra" }
    ]
  },
  iqlab: {
    id: "iqlab",
    name: "Iqlab",
    arabicName: "إِقْلَاب",
    color: "#2dd4bf", // 🟦 Teal / Cyan
    colorClass: "tw-iqlab",
    badgeClass: "badge-iqlab",
    description: "Turning or changing of Noon Sakinah or Tanween into a hidden Meem (م) when followed by the letter Ba (ب).",
    whenApplied: "Accompanied by Ghunnah (2 counts) with soft touch of lips without tightly pressing them together.",
    duration: "2 Harakāt Ghunnah",
    letters: "ب (Ba)",
    makhraj: "Lips gently meeting + Nasal cavity",
    examples: [
      { text: "مِن بَعْدِ", highlight: "نۢ بَ", surah: "Al-Baqarah 2:27" },
      { text: "كَلَّا ۖ لَيُنبَذَنَّ", highlight: "نبَ", surah: "Al-Humazah 104:4" }
    ]
  },
  izhar: {
    id: "izhar",
    name: "Izhar",
    arabicName: "إِظْهَار",
    color: "#facc15", // 🟡 Yellow / Gold
    colorClass: "tw-izhar",
    badgeClass: "badge-izhar",
    description: "Clear and distinct pronunciation of Noon Sakinah, Tanween, or Meem Sakinah without any extra nasalization (Ghunnah).",
    whenApplied: "When followed by the six throat letters: Hamzah (ء), Haa (هـ), Ayn (ع), Haa (ح), Ghayn (غ), Khaa (خ).",
    duration: "Natural 1 count, no prolongation",
    letters: "ء، هـ، ع، ح، غ، خ (Throat letters / حروف الحلق)",
    makhraj: "Halq (Throat / الحلق)",
    examples: [
      { text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ", highlight: "نْعَ", surah: "Al-Fatihah 1:7", note: "Izhar Halqi on Noon followed by Ayn" },
      { text: "مِنْ حَكِيمٍ", highlight: "نْ حَ", surah: "Fussilat 41:42" }
    ]
  }
};
