// Quran Service for fetching and formatting all 114 Surahs with Tajweed segmentation & translations
import { SURAH_CATALOG } from '../data/surahList';
import { SURAH_FATIHAH } from '../data/quranData';

// In-memory cache for loaded Surahs
const surahCache = new Map();
surahCache.set(1, SURAH_FATIHAH);

/**
 * Generate Tajweed rule segments from Arabic text
 */
export function generateTajweedSegments(arabicText) {
  if (!arabicText) return [{ text: '', rule: null }];

  const words = arabicText.split(' ');
  const segments = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    
    // Check for Ghunnah (Shaddah on Noon or Meem: نّ, مّ)
    if (word.includes('نّ') || word.includes('مّ')) {
      segments.push({
        text: word + ' ',
        rule: 'ghunnah',
        ruleId: 'ghunnah',
        explanation: 'Ghunnah: Nasalization held for 2 counts on Noon/Meem Mushaddadah.'
      });
    }
    // Check for Madd (Maddah ~ or prolonged vowels)
    else if (word.includes('~') || word.includes('ٓ') || word.includes('ٰ') || word.includes('ـٰ')) {
      segments.push({
        text: word + ' ',
        rule: 'madd',
        ruleId: 'madd',
        explanation: 'Madd: Elongation of vowel sound (2 to 6 counts depending on rule).'
      });
    }
    // Check for Qalqalah letters (ق ط ب ج د with Sukoon or at stopping point)
    else if (/[قطبجد][ْ]/.test(word) || (i === words.length - 1 && /[قطبجد]/.test(word))) {
      segments.push({
        text: word + ' ',
        rule: 'qalqalah',
        ruleId: 'qalqalah',
        explanation: 'Qalqalah: Echoing or bouncing sound produced upon pausing or Sakinah.'
      });
    }
    // Check for Ikhfa or Idgham or Izhar
    else if (word.includes('نْ') || word.includes('ً') || word.includes('ٍ') || word.includes('ٌ')) {
      segments.push({
        text: word + ' ',
        rule: 'ikhfa',
        ruleId: 'ikhfa',
        explanation: 'Ikhfa / Tanween rule: Subtle nasal sound articulated between Izhar and Idgham.'
      });
    }
    else {
      segments.push({
        text: word + ' ',
        rule: null
      });
    }
  }

  return segments;
}

/**
 * Approximate transliteration generator for non-cached Surahs
 */
function approximateTransliteration(arabic) {
  if (!arabic) return '';
  return arabic
    .replace(/[َُِْٰ]/g, '')
    .replace(/اللَّهِ/g, 'Allāh')
    .replace(/الرَّحْمَٰنِ/g, 'ar-Raḥmān')
    .replace(/الرَّحِيمِ/g, 'ar-Raḥīm');
}

/**
 * Fetch full Surah content (Arabic, English, Urdu) for any of the 114 Surahs
 */
export async function fetchSurahData(surahNumber) {
  const num = Number(surahNumber) || 1;
  
  // Return cached version if available
  if (surahCache.has(num)) {
    return surahCache.get(num);
  }

  const surahInfo = SURAH_CATALOG.find(s => s.number === num) || {
    number: num,
    name: `Surah ${num}`,
    arabic: `سورة ${num}`,
    meaning: "Chapter " + num,
    verses: 7,
    type: "Meccan",
    juz: 1
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${num}/editions/quran-uthmani,en.sahih,ur.jalandhry`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();
    if (data.code === 200 && data.data && data.data.length >= 3) {
      const arabicEdition = data.data[0];
      const englishEdition = data.data[1];
      const urduEdition = data.data[2];

      const verses = arabicEdition.ayahs.map((ayah, idx) => {
        let text = ayah.text;
        // Strip out leading Bismillah for surahs other than Al-Fatihah (1) and At-Tawbah (9)
        if (num !== 1 && num !== 9 && idx === 0 && text.startsWith("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ")) {
          text = text.replace("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ", "").trim();
        }

        const engAyah = englishEdition.ayahs[idx] || { text: '' };
        const urduAyah = urduEdition.ayahs[idx] || { text: '' };
        const words = text.split(' ').map((w, wIdx) => ({
          arabic: w,
          english: engAyah.text.split(' ')[wIdx] || '',
          root: '',
          grammar: ''
        }));

        return {
          number: idx + 1,
          arabicText: text,
          transliteration: approximateTransliteration(text),
          englishTranslation: engAyah.text || '',
          urduTranslation: urduAyah.text || '',
          audioTimestamp: { start: idx * 4, end: (idx + 1) * 4 },
          segments: generateTajweedSegments(text),
          words: words.slice(0, 10)
        };
      });

      const formattedSurah = {
        number: num,
        name: surahInfo.name,
        arabicName: surahInfo.arabic || arabicEdition.name,
        meaning: surahInfo.meaning || arabicEdition.englishNameTranslation,
        juz: surahInfo.juz || 1,
        page: surahInfo.juz ? (surahInfo.juz - 1) * 20 + 1 : 1,
        totalVerses: verses.length,
        revelation: surahInfo.type || (arabicEdition.revelationType === 'Meccan' ? 'Meccan' : 'Medinan'),
        bismillah: num === 9 ? "" : "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        bismillahSegments: [
          { text: "بِسْمِ ", rule: null },
          { text: "اللَّهِ ", rule: "ghunnah", ruleId: "ghunnah", tajweedLabel: "Lam of Jalalah" },
          { text: "الرَّحْمَٰنِ ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Asli" },
          { text: "الرَّحِيمِ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Arid Lissukoon" },
        ],
        verses
      };

      surahCache.set(num, formattedSurah);
      return formattedSurah;
    }
  } catch (error) {
    console.warn(`Could not load full text from API for Surah ${num}:`, error.message);
  }

  // Fallback if offline or API is unreachable: construct safe template
  const fallbackVerses = Array.from({ length: Math.min(surahInfo.verses || 7, 30) }, (_, i) => ({
    number: i + 1,
    arabicText: `${surahInfo.arabic} • آية ${i + 1}`,
    transliteration: `${surahInfo.name} - Ayah ${i + 1}`,
    englishTranslation: `Surah ${surahInfo.name} (${surahInfo.meaning}), Verse ${i + 1}`,
    urduTranslation: `سورۃ ${surahInfo.arabic} کی آیت نمبر ${i + 1}`,
    audioTimestamp: { start: i * 3, end: (i + 1) * 3 },
    segments: generateTajweedSegments(`${surahInfo.arabic} آية ${i + 1}`),
    words: [{ arabic: surahInfo.arabic, english: surahInfo.name, root: '', grammar: '' }]
  }));

  const fallbackData = {
    number: num,
    name: surahInfo.name,
    arabicName: surahInfo.arabic,
    meaning: surahInfo.meaning,
    juz: surahInfo.juz || 1,
    page: surahInfo.juz ? (surahInfo.juz - 1) * 20 + 1 : 1,
    totalVerses: surahInfo.verses || 7,
    revelation: surahInfo.type || "Meccan",
    bismillah: num === 9 ? "" : "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahSegments: [
      { text: "بِسْمِ ", rule: null },
      { text: "اللَّهِ ", rule: "ghunnah", ruleId: "ghunnah", tajweedLabel: "Lam of Jalalah" },
      { text: "الرَّحْمَٰنِ ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Asli" },
      { text: "الرَّحِيمِ", rule: "madd", ruleId: "madd", tajweedLabel: "Madd Arid Lissukoon" },
    ],
    verses: fallbackVerses
  };

  return fallbackData;
}
