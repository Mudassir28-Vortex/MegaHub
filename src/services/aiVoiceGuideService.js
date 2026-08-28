// Natural Voice Synthesizer & Interactive AI Voice Guide Service
class AiVoiceGuideService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.isSpeaking = false;
    this.currentUtterance = null;
    this.subscribers = new Set();
    this.selectedLang = 'en';
    this.speechRate = 0.95;
    this.speechPitch = 1.05;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify(state) {
    this.subscribers.forEach(cb => cb(state));
  }

  setLanguage(lang) {
    this.selectedLang = lang;
  }

  setRate(rate) {
    this.speechRate = rate;
  }

  speak(text, options = {}) {
    if (!this.synth) {
      console.warn("SpeechSynthesis not supported on this browser");
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || this.speechRate;
    utterance.pitch = options.pitch || this.speechPitch;

    // Detect language code
    const langCode = options.lang || this.selectedLang;
    if (langCode === 'ur') {
      utterance.lang = 'ur-PK';
    } else if (langCode === 'ar') {
      utterance.lang = 'ar-SA';
    } else if (langCode === 'hi') {
      utterance.lang = 'hi-IN';
    } else if (langCode === 'tr') {
      utterance.lang = 'tr-TR';
    } else if (langCode === 'id') {
      utterance.lang = 'id-ID';
    } else {
      utterance.lang = 'en-US';
    }

    // Try finding natural voice
    if (this.synth.getVoices) {
      const voices = this.synth.getVoices();
      const matchedVoice = voices.find(v => v.lang.startsWith(utterance.lang.slice(0, 2)) || v.lang === utterance.lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notify({ isSpeaking: true, text });
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notify({ isSpeaking: false, text: '' });
    };

    utterance.onerror = (err) => {
      console.warn("Speech error:", err);
      this.isSpeaking = false;
      this.notify({ isSpeaking: false, text: '' });
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isSpeaking = false;
    this.notify({ isSpeaking: false, text: '' });
  }

  // Pre-configured guided tour scripts
  startGuideTour(lang = 'en') {
    if (lang === 'ur') {
      const tourScript = "السلام علیکم! نور اے آئی میں خوش آمدید۔ آپ اس وقت قرآن ریڈر میں ہیں۔ بائیں جانب آپ مستند قاری جیسے مشاری العفاسی، عبد الباسط، اور السدیس منتخب کر سکتے ہیں۔ مرکز میں تجوید کے خوبصورت رنگین اصول دیکھ سکتے ہیں اور کسی بھی لفظ پر کلک کر کے اس کا اصول جان سکتے ہیں۔ دائیں جانب اے آئی کوچ اور تلاوت چیک کرنے کا مائیکروفون موجود ہے۔ آپ کیا سیکھنا چاہتے ہیں؟";
      this.speak(tourScript, { lang: 'ur' });
    } else if (lang === 'ar') {
      const tourScript = "السلام عليكم ورحمة الله وبركاته! مرحبًا بكم في نور الذكي. أنتم الآن في قارئ القرآن الكريم الملون بأحكام التجويد المعتمدة. يمكنكم الاستماع إلى كبار القراء، واستخدام مدرب التجويد الذكي، وفحص تلاوتكم عبر الميكروفون.";
      this.speak(tourScript, { lang: 'ar' });
    } else {
      const tourScript = "Assalamu Alaikum and welcome to NOOR AI, your ultimate Quran learning companion! You are currently in the Quran Reader. On the left, select verified Qaris like Mishary Alafasy, Abdul Basit, or Sudais. In the center, view authenticated color-coded Tajweed and click any highlighted word to learn its rule. On the right, try the AI Tajweed Coach, check prayer times, or chat with the AI Assistant. How may I help you today?";
      this.speak(tourScript, { lang: 'en' });
    }
  }
}

export const aiVoiceGuide = new AiVoiceGuideService();
