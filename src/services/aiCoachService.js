// Intelligent Islamic & Tajweed AI Coach Service
export async function getAiCoachResponse(prompt, language = 'en') {
  // Simulate intelligent response delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const lower = prompt.toLowerCase();

  if (lower.includes("qalqalah") || lower.includes("bounce") || lower.includes("qutb")) {
    return {
      title: "Qalqalah (Echoing / Rebounding Sound)",
      content: `**Assalamu Alaikum!** Qalqalah (قَلْقَلَة) literally means shaking or disturbance. In Tajweed, it refers to the echoing or rebounding sound produced when pronouncing one of the 5 letters of **Qutb Jad (ق، ط، ب، ج، د)** when they have a Sukoon (ْ) or when stopping at the end of an Ayah.

### Key Rules:
1. **Qalqalah Sughra (Minor):** When the letter is in the middle of a word or connected recitation (e.g. يَجْعَلُونَ *yaj'alūn* in 2:19).
2. **Qalqalah Kubra (Major):** When stopping on the letter at the end of an Ayah (e.g. قُلْ هُوَ اللَّهُ أَحَدٌ *Aḥad* in 112:1).

**Tip:** Do not turn the bounce into a full Fatha or Kasrah vowel. Keep it crisp and distinct!

*Source: Al-Jazariyyah in Tajweed Rules & Sahih Tajweed references.*`,
      followUps: ["Practice Qalqalah in Surah Al-Falaq", "Show me Makharij of Qaf & Ba", "What is Qalqalah Akbar?"]
    };
  }

  if (lower.includes("hifz") || lower.includes("memorize") || lower.includes("memorization") || lower.includes("juz 30")) {
    return {
      title: "Smart Hifz Memorization Strategy for Juz 30",
      content: `**MashaAllah!** May Allah bless your intention to memorize His Noble Book. Here is the proven 4-Step Hifz Routine used in traditional academies:

1. **Step 1: Listen 5x to an authentic Qari (Husary / Minshawi):** Ensure zero pronunciation errors before starting.
2. **Step 2: Single Ayah Repetition (10x):** Recite the current Ayah looking at the Mushaf 5 times, then from memory 5 times.
3. **Step 3: Link & Chain (Rabt):** Recite Ayah 1 + 2 together 3 times, then 1 + 2 + 3 together.
4. **Step 4: Revision Before Sleep & in Tahajjud/Sunnah Salah:** Recite what you memorized today in your prayers.

Use the **NOOR Hifz Assistant** in the right panel to test yourself with the "Hide Words" feature!`,
      followUps: ["Start Juz 30 Hifz Mode", "Generate a 14-day schedule", "How to remember similar verses (Mutashabihat)?"]
    };
  }

  if (lower.includes("fatihah") || lower.includes("iyyaka na'budu") || lower.includes("meaning") || lower.includes("tafsir")) {
    return {
      title: "Tafsir of Surah Al-Fatihah (Ayah 1:5)",
      content: `**إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ**
*“It is You we worship and You we ask for help.” (1:5)*

### Scholarly Insight:
- **Exclusivity (Ikhlas):** By placing *Iyyāka* (You) before the verb *Na'budu* (we worship), the Arabic grammar indicates **exclusivity** — "We worship You ALONE and no one else."
- **Worship before Asking:** Allah teaches us to put our servitude and praise (*Ibadah*) first, followed by seeking His Divine Assistance (*Isti'anah*).
- **Plural Voice (We):** We recite "We worship" rather than "I worship", unifying ourselves with the entire Ummah in submission.

*Reference: Tafsir Ibn Kathir, Vol. 1 & Tafsir As-Sa'di.*`,
      followUps: ["Listen to Mishary recite Al-Fatihah", "View word-by-word grammar of 1:5", "Explain Ayah 1:7 (Walad-Dalleen)"]
    };
  }

  if (lower.includes("ikhfa") || lower.includes("idgham") || lower.includes("ghunnah")) {
    return {
      title: "Understanding Noon Sakinah & Tanween Rules",
      content: `**Assalamu Alaikum!** Whenever you encounter a Noon Sakinah (نْ) or Tanween (ً ٍ ٌ), one of four rules applies:

1. **Izhar (Clear):** Throat letters (ء هـ ع ح غ خ) — Read clearly with NO extra nasalization.
2. **Idgham (Merged):** Letters of Yarmaloon (ي ر م ل و ن) — Merge the Noon into the next letter.
3. **Iqlab (Converted to Meem):** Letter Ba (ب) — Convert to a soft Meem with 2 counts Ghunnah.
4. **Ikhfa (Concealed):** The remaining 15 letters — Conceal the Noon sound with 2 counts nasal sound.

*Check our color-coded Tajweed in the center reader to see them live!*`,
      followUps: ["Take a 3-question Tajweed Quiz", "Practice Ikhfa with Microphone", "Show me examples of Idgham with Ghunnah"]
    };
  }

  // General grounded response
  return {
    title: "NOOR AI Guidance",
    content: `**Assalamu Alaikum!** I am your AI Quran Learning Assistant.

I can assist you with:
- **Tajweed Rules & Makharij:** Learn how to pronounce Ghunnah, Madd, Ikhfa, Idgham, and Qalqalah correctly.
- **Authentic Qari Recitations:** Listen to Mishary Alafasy, Sudais, Husary, Minshawi, and Basit.
- **Hifz & Memorization Plans:** Customized daily schedules and fill-in-the-blank tests.
- **Word-by-Word Analysis & Tafsir:** Grounded in classical references like Tafsir Ibn Kathir and As-Sa'di.
- **Recitation Voice Analysis:** Click **"Recitation Check"** in Smart Tools to practice with your microphone.

How would you like to proceed today?`,
    followUps: ["Explain Tajweed color codes", "Practice Surah Al-Fatihah", "Show prayer times for my city", "Daily Deen Reminder"]
  };
}
