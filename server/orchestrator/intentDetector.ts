export type IntentType =
  | 'general_chat'
  | 'coding'
  | 'image_generation'
  | 'image_understanding'
  | 'file_analysis'
  | 'web_search'
  | 'creative_writing'
  | 'math_calculation'
  | 'deep_reasoning';

export interface DetectedIntent {
  primaryIntent: IntentType;
  complexity: 'fast' | 'standard' | 'deep';
  language: string;
  isUrduOrRomanUrdu: boolean;
  requiresWebSearch: boolean;
  requiresCodeEngine: boolean;
  extractedKeywords: string[];
}

export class IntentDetector {
  static detect(prompt: string, hasAttachments = false, hasImages = false): DetectedIntent {
    const text = (prompt || '').trim().toLowerCase();

    // Language heuristics
    const isUrduScript = /[\u0600-\u06FF]/.test(text);
    const isHindiScript = /[\u0900-\u097F]/.test(text);
    const isArabicScript = /[\u0621-\u064A]/.test(text);

    // Roman Urdu / Hinglish common vocabulary
    const romanUrduWords = [
      'kya', 'hai', 'mujhe', 'karna', 'kaise', 'bhai', 'batao', 'chahiye',
      'banani', 'banayein', 'yeh', 'woh', 'haan', 'nahi', 'theek', 'shukriya',
      'madad', 'kaam', 'salaam', 'assalam', 'bohot', 'achha', 'accha'
    ];
    const words = text.split(/\s+/);
    const romanUrduMatches = words.filter((w) => romanUrduWords.includes(w)).length;
    const isRomanUrduOrHinglish = romanUrduMatches >= 2;

    let language = 'English';
    if (isUrduScript) language = 'Urdu';
    else if (isArabicScript) language = 'Arabic';
    else if (isHindiScript) language = 'Hindi';
    else if (isRomanUrduOrHinglish) language = 'Roman Urdu / Hinglish';

    // Check for web search triggers
    const searchTriggers = [
      'who won', 'latest', 'today', 'current price', 'weather in',
      'news about', 'recent', 'who is currently', '2025', '2026', 'score of'
    ];
    const explicitlyNeedsSearch = searchTriggers.some((st) => text.includes(st));

    // Check for coding triggers
    const codeTriggers = [
      'code', 'function', 'javascript', 'typescript', 'python', 'react',
      'css', 'html', 'sql', 'bug', 'error', 'refactor', 'component',
      'api', 'debug', 'class', 'endpoint', 'git', 'algorithm'
    ];
    const explicitlyCoding = codeTriggers.some((ct) => text.includes(ct));

    // Check for image generation triggers
    const imageGenTriggers = [
      'generate image', 'draw', 'create picture', 'render', 'illustration',
      'design logo', 'paint', 'photo of', 'visualize'
    ];
    const isImageGen = imageGenTriggers.some((it) => text.includes(it));

    // Primary intent classification
    let primaryIntent: IntentType = 'general_chat';

    if (hasImages) {
      primaryIntent = 'image_understanding';
    } else if (hasAttachments) {
      primaryIntent = 'file_analysis';
    } else if (isImageGen && !explicitlyCoding) {
      primaryIntent = 'image_generation';
    } else if (explicitlyCoding) {
      primaryIntent = 'coding';
    } else if (explicitlyNeedsSearch) {
      primaryIntent = 'web_search';
    } else if (
      text.includes('calculate') ||
      text.includes('solve for') ||
      /^[\d\s\+\-\*\/\^\(\)\.\=]+$/.test(text)
    ) {
      primaryIntent = 'math_calculation';
    } else if (
      text.includes('story') ||
      text.includes('write essay') ||
      text.includes('poem') ||
      text.includes('script')
    ) {
      primaryIntent = 'creative_writing';
    } else if (
      text.includes('compare and evaluate') ||
      text.includes('architectural design') ||
      text.includes('analyze trade-offs')
    ) {
      primaryIntent = 'deep_reasoning';
    }

    // Complexity determination
    let complexity: 'fast' | 'standard' | 'deep' = 'standard';
    if (words.length < 6 && primaryIntent === 'general_chat') {
      complexity = 'fast';
    } else if (
      primaryIntent === 'deep_reasoning' ||
      text.length > 500 ||
      text.includes('step by step') ||
      text.includes('comprehensive architecture')
    ) {
      complexity = 'deep';
    }

    return {
      primaryIntent,
      complexity,
      language,
      isUrduOrRomanUrdu: isUrduScript || isRomanUrduOrHinglish,
      requiresWebSearch: explicitlyNeedsSearch || text.startsWith('[web search active]'),
      requiresCodeEngine: explicitlyCoding || text.startsWith('[code assistant mode]'),
      extractedKeywords: words.filter((w) => w.length > 3).slice(0, 10),
    };
  }
}
