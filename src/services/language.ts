/**
 * Language accessibility and dialect normalization service.
 * Supports English, Hindi (Devanagari & Hinglish), and Punjabi (Gurmukhi & Punjabi-English).
 *
 * NOTE: This is a transparent, pattern-grounded normalization service for rural
 * discovery idioms, not an opaque neural machine translator.
 */

export type SupportedLanguage = "en" | "hi" | "pa"
export type ScriptType = "devanagari" | "gurmukhi" | "latin"

/**
 * Detects whether text is in Devanagari, Gurmukhi, or Latin script.
 */
export function detectScript(text: string): ScriptType {
  // 1. Gurmukhi specific block (U+0A00 - U+0A7F)
  if (/[\u0A00-\u0A7F]/.test(text)) return "gurmukhi"
  // 2. Devanagari letters & marks (excluding shared danda punctuation U+0964 and U+0965)
  if (/[\u0900-\u0963\u0966-\u097F]/.test(text)) return "devanagari"
  return "latin"
}

/**
 * Detects the language of a query or falls back to user profile preference.
 */
export function detectLanguage(
  text: string,
  userPref?: string,
): SupportedLanguage {
  // 1. Native script detection (high confidence)
  if (/[\u0900-\u097F]/.test(text)) return "hi"
  if (/[\u0A00-\u0A7F]/.test(text)) return "pa"

  const t = text.toLowerCase()

  // 2. Punjabi markers in Latin script
  if (
    /\b(ghare|chheti|sokha|sauka|saukha|kujh|kivein|dasso|aukha|ral|de|ton|vich|chalu|chhadeya|aapaan|tussi)\b/.test(
      t,
    )
  ) {
    return "pa"
  }

  // 3. Hindi markers in Latin script
  if (
    /\b(ghar|kuch|naya|naye|aasan|saral|paisa|paise|bina|shuru|karna|chahiye|kaise|kya|batao|karta|purana|pichla|pichhla)\b/.test(
      t,
    )
  ) {
    return "hi"
  }

  // 4. User profile preference fallback
  const pref = (userPref || "").toLowerCase()
  if (pref.includes("hindi") || pref.includes("hi")) return "hi"
  if (pref.includes("punjabi") || pref.includes("pa")) return "pa"

  return "en"
}

/**
 * Common mixed-language terms and spelling corrections dictionary.
 */
const HINGLISH_PATTERNS: Array<{ pattern: RegExp; replacement: string }> = [
  // Home
  {
    pattern: /\b(ghar|ghare|ghar pe|ghar par|ghar me|makaan|kamre me)\b/gi,
    replacement: "at home",
  },
  // Short time / quick
  {
    pattern:
      /\b(kam time|kam samay|jaldi|thoda time|kam waqt|chota time|thora time)\b/gi,
    replacement: "30 minutes short quick",
  },
  // Free / zero cost
  {
    pattern:
      /\b(muft|muft me|bina paise|paise nahi|zero kharch|kam kharcha|muft da|bina kharche)\b/gi,
    replacement: "free no cost zero",
  },
  // Offline / no internet
  {
    pattern:
      /\b(bina internet|bina net|net nahi|internet ke bina|offline chalega|net bina)\b/gi,
    replacement: "offline no internet",
  },
  // Simplify
  {
    pattern:
      /\b(aasan banao|saral karo|aasan|saral|chota karo|easy banao|mushkil lag raha|samajh nahi aa raha)\b/gi,
    replacement: "simplify easier steps",
  },
  // Restore plan
  {
    pattern:
      /\b(asli plan|purana plan|original plan|full plan|wapas lao|pura plan)\b/gi,
    replacement: "restore original full plan",
  },
  // Resume / Continue
  {
    pattern:
      /\b(pichhla kam|pichla project|purana project|wahi se shuru|aage badhana|chalu karna|chalu karo|shuru karo)\b/gi,
    replacement: "resume continue my project",
  },
  // Combine
  {
    pattern: /\b(mila ke|milakar|dono cheezein|ek sath|ralke)\b/gi,
    replacement: "combine two interests",
  },
  // New activity / find
  {
    pattern:
      /\b(kuch naya|kuch batao|kya karun|naya idea|kuch sikhna|kya bana sakte hain)\b/gi,
    replacement: "find activity",
  },
]

const PUNJABI_PATTERNS: Array<{ pattern: RegExp; replacement: string }> = [
  // Home
  { pattern: /\b(ghare|ghar vich|ghare baithe)\b/gi, replacement: "at home" },
  // Short time / quick
  {
    pattern: /\b(chheti|ghat time|ghat samay|thora chir)\b/gi,
    replacement: "30 minutes short quick",
  },
  // Free / zero cost
  {
    pattern: /\b(mufat|bina paise de|kharcha nahi)\b/gi,
    replacement: "free no cost zero",
  },
  // Offline
  {
    pattern: /\b(bina net de|net ton bina|bina internet)\b/gi,
    replacement: "offline no internet",
  },
  // Simplify
  {
    pattern: /\b(sokha karo|sauka karo|sokha banao|saukha|aukha lagda)\b/gi,
    replacement: "simplify easier steps",
  },
  // Restore
  {
    pattern: /\b(asli plan|poora plan|wapas liao)\b/gi,
    replacement: "restore original full plan",
  },
  // Resume
  {
    pattern:
      /\b(pichhla kam|pichla project|agla step|jithon chhadeya|chalu karo)\b/gi,
    replacement: "resume continue my project",
  },
  // Combine
  {
    pattern: /\b(ral ke|ralke|doven cheezan|ikathe)\b/gi,
    replacement: "combine two interests",
  },
  // New activity
  {
    pattern: /\b(kujh nava|kujh dasso|ki karaan|nava idea|ki kariye)\b/gi,
    replacement: "find activity",
  },
]

/**
 * Native Devanagari Hindi normalization mappings.
 */
const DEVANAGARI_PATTERNS: Array<{ pattern: RegExp; replacement: string }> = [
  // Home
  { pattern: /(घर पर|घर में|घर पे|घरे|कमरे में|घर)/g, replacement: "at home" },
  // Short time / quick
  {
    pattern: /(कम समय|कम वक्त|जल्दी|थोड़ा समय|15 मिनट|20 मिनट|30 मिनट|आधे घंटे)/g,
    replacement: "30 minutes short quick",
  },
  // Free / zero cost
  {
    pattern: /(मुफ्त में|मुफ्त|मुफ़्त|बिना पैसे|पैसे नहीं|जीरो खर्च|कम खर्च|फ्री)/g,
    replacement: "free no cost zero",
  },
  // Offline
  {
    pattern: /(बिना इंटरनेट|बिना नेट|इंटरनेट के बिना|नेट नहीं|ऑफलाइन|ऑफ़लाइन)/g,
    replacement: "offline no internet",
  },
  // Simplify
  {
    pattern:
      /(आसान बनाओ|सरल करो|आसान|सरल|छोटा करो|मुश्किल लग रहा|समझ नहीं आ रहा)/g,
    replacement: "simplify easier steps",
  },
  // Restore
  {
    pattern: /(असली प्लान|पुराना प्लान|वापस लाओ|पूरा प्लान|बड़ा प्लान|पहला प्लान)/g,
    replacement: "restore original full plan",
  },
  // Resume
  {
    pattern:
      /(पिछला काम|पिछला प्रोजेक्ट|पुराना प्रोजेक्ट|चालू करो|शुरू करो|आगे बढ़ाओ|जारी रखो|वहीं से शुरू)/g,
    replacement: "resume continue my project",
  },
  // Combine
  {
    pattern: /(मिला के|मिलाकर|दोनों चीजें|एक साथ|जोड़कर)/g,
    replacement: "combine two interests",
  },
  // Find / New
  {
    pattern:
      /(कुछ नया|कुछ बताओ|क्या करूँ|क्या करें|नया विचार|नया प्रोजेक्ट|नया आइडिया|क्या बना सकते हैं|नया काम|नया)/g,
    replacement: "find activity",
  },
  // Activity mentions in Devanagari
  { pattern: /(कंटेनर गार्डन|गमला|पौधा)/g, replacement: "container garden" },
  { pattern: /(रेसिपी कार्ड|खाना|नुस्खा)/g, replacement: "recipe card" },
  {
    pattern: /(नेचुरल पिगमेंट|रंग|ड्राइंग)/g,
    replacement: "drawings natural pigments",
  },
  { pattern: /(टूल|औज़ार|सफाई)/g, replacement: "hand tool" },
  { pattern: /(ड्रिप सिंचाई|बोतल ड्रिप)/g, replacement: "bottle drip" },
  { pattern: /(धूप ट्रे|सुखाना)/g, replacement: "solar drying" },
]

/**
 * Native Gurmukhi Punjabi normalization mappings.
 */
const GURMUKHI_PATTERNS: Array<{ pattern: RegExp; replacement: string }> = [
  // Home
  { pattern: /(ਘਰੇ ਬੈਠੇ|ਘਰੇ|ਘਰ ਵਿਚ|ਘਰ ਵਿੱਚ|ਘਰ)/g, replacement: "at home" },
  // Short time
  {
    pattern: /(ਛੇਤੀ|ਘੱਟ ਸਮਾਂ|ਘੱਟ ਟਾਈਮ|ਥੋੜ੍ਹਾ ਚਿਰ|15 ਮਿੰਟ|20 ਮਿੰਟ|30 ਮਿੰਟ|ਅੱਧਾ ਘੰਟਾ)/g,
    replacement: "30 minutes short quick",
  },
  // Free
  {
    pattern: /(ਮੁਫਤ ਵਿੱਚ|ਮੁਫਤ|ਮੁਫ਼ਤ|ਬਿਨਾਂ ਪੈਸੇ|ਖਰਚਾ ਨਹੀਂ|ਬਿਨਾਂ ਖਰਚੇ)/g,
    replacement: "free no cost zero",
  },
  // Offline
  {
    pattern: /(ਬਿਨਾਂ ਨੈੱਟ ਦੇ|ਨੈੱਟ ਤੋਂ ਬਿਨਾਂ|ਬਿਨਾਂ ਨੈੱਟ|ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ|ਆਫਲਾਈਨ)/g,
    replacement: "offline no internet",
  },
  // Simplify
  {
    pattern: /(ਸੌਖਾ ਕਰੋ|ਸੌਖਾ ਬਣਾਓ|ਸੌਖਾ|ਸੌਖੀ|ਔਖਾ ਲੱਗਦਾ|ਮੁਸ਼ਕਿਲ ਲੱਗਦਾ)/g,
    replacement: "simplify easier steps",
  },
  // Restore
  {
    pattern: /(ਅਸਲੀ ਪਲਾਨ|ਪੂਰਾ ਪਲਾਨ|ਵਾਪਸ ਲਿਆਓ|ਮੂਲ ਪਲਾਨ|ਪਹਿਲਾ ਪਲਾਨ)/g,
    replacement: "restore original full plan",
  },
  // Resume
  {
    pattern: /(ਪਿਛਲਾ ਕੰਮ|ਪਿਛਲਾ ਪ੍ਰੋਜੈਕਟ|ਚਾਲੂ ਕਰੋ|ਸ਼ੁਰੂ ਕਰੋ|ਅੱਗੇ ਵਧਾਓ|ਜਿੱਥੋਂ ਛੱਡਿਆ)/g,
    replacement: "resume continue my project",
  },
  // Combine
  {
    pattern: /(ਰਲ ਕੇ|ਰਲਕੇ|ਦੋਵੇਂ ਚੀਜ਼ਾਂ|ਇਕੱਠੇ|ਰਲਾ ਕੇ)/g,
    replacement: "combine two interests",
  },
  // Find / New
  {
    pattern: /(ਕੁਝ ਨਵਾਂ|ਕੁਝ ਦੱਸੋ|ਕੀ ਕਰੀਏ|ਕੀ ਕਰਾਂ|ਨਵਾਂ ਆਈਡੀਆ|ਨਵਾਂ ਕੰਮ|ਨਵਾਂ)/g,
    replacement: "find activity",
  },
  // Activity mentions in Gurmukhi
  { pattern: /(ਕੰਟੇਨਰ ਗਾਰਡਨ|ਗਮਲਾ|ਬੂਟਾ)/g, replacement: "container garden" },
  { pattern: /(ਰੇਸਿਪੀ ਕਾਰਡ|ਖਾਣਾ|ਪਕਵਾਨ)/g, replacement: "recipe card" },
  { pattern: /(ਕੁਦਰਤੀ ਰੰਗ|ਰੰਗ|ਡਰਾਇੰਗ)/g, replacement: "drawings natural pigments" },
  { pattern: /(ਔਜ਼ਾਰ|ਸੰਦ|ਸਫਾਈ)/g, replacement: "hand tool" },
  { pattern: /(ਡ੍ਰਿੱਪ ਸਿੰਚਾਈ|ਬੋਤਲ)/g, replacement: "bottle drip" },
]

const COMMON_TYPOS: Array<{ pattern: RegExp; replacement: string }> = [
  {
    pattern: /\b(simplfy|symplify|simplifi|simlify)\b/gi,
    replacement: "simplify",
  },
  { pattern: /\b(resum|resmue|reusme)\b/gi, replacement: "resume" },
  { pattern: /\b(ofline|offlin|oflline|off line)\b/gi, replacement: "offline" },
  {
    pattern: /\b(activty|activtiy|activite|actvity)\b/gi,
    replacement: "activity",
  },
  { pattern: /\b(budgt|bugdet|budjet)\b/gi, replacement: "budget" },
  { pattern: /\b(combne|combain|combin)\b/gi, replacement: "combine" },
  { pattern: /\b(progect|projeck|projet)\b/gi, replacement: "project" },
  { pattern: /\b(fre|feee)\b/gi, replacement: "free" },
  { pattern: /\b(simlar|similer|similiar)\b/gi, replacement: "similar" },
]

/**
 * Normalizes queries across English, Hinglish, Devanagari, Punjabi, and Gurmukhi.
 */
export function normalizeQuery(query: string): string {
  let normalized = query.toLowerCase()

  // 1. Correct common typos
  for (const { pattern, replacement } of COMMON_TYPOS) {
    normalized = normalized.replace(pattern, replacement)
  }

  // 2. Normalize Native Devanagari Hindi
  for (const { pattern, replacement } of DEVANAGARI_PATTERNS) {
    normalized = normalized.replace(pattern, ` ${replacement} `)
  }

  // 3. Normalize Native Gurmukhi Punjabi
  for (const { pattern, replacement } of GURMUKHI_PATTERNS) {
    normalized = normalized.replace(pattern, ` ${replacement} `)
  }

  // 4. Normalize Hinglish
  for (const { pattern, replacement } of HINGLISH_PATTERNS) {
    normalized = normalized.replace(pattern, replacement)
  }

  // 5. Normalize Punjabi (Latin)
  for (const { pattern, replacement } of PUNJABI_PATTERNS) {
    normalized = normalized.replace(pattern, replacement)
  }

  // Collapse consecutive whitespaces
  return normalized.replace(/\s+/g, " ").trim()
}

/**
 * Provides localized conversational response text respecting language and script.
 */
export function getLocalizedDirectAnswer(
  key: string,
  lang: SupportedLanguage,
  script: ScriptType = "latin",
  params: Record<string, string | number> = {},
): string | null {
  if (lang === "en") return null

  // 1. Hindi (Devanagari vs Latin Hinglish)
  if (lang === "hi") {
    if (script === "devanagari") {
      switch (key) {
        case "RESUME_PROJECT":
          return `आप अभी "${params.title}" के स्टेप ${params.step} (कुल ${params.total}) पर हैं।`
        case "SIMPLIFY_ACTIVITY":
          return `हम "${params.title}" को 2 आसान स्टेप्स में सरल कर सकते हैं ताकि शुरुआत आसान हो।`
        case "ALREADY_SIMPLIFIED":
          return `"${params.title}" पहले से ही 2-स्टेप सरल प्लान पर सेट है।`
        case "RESTORE_PLAN":
          return `आपका मूल पूरा प्लान वापस रीस्टोर कर दिया गया है (${params.steps || 4} स्टेप्स)।`
        case "FIND_SHORT":
          return `"${params.title}" लगभग ${params.time} में पूरा किया जा सकता है।`
        case "FIND_FREE":
          return `"${params.title}" बिना किसी खर्च के (मुफ़्त) शुरू किया जा सकता है।`
        case "FIND_OFFLINE":
          return `हमारी सभी 8 गतिविधियाँ 100% ऑफ़लाइन बिना इंटरनेट के की जा सकती हैं।`
        case "COMBINE":
          return `हाँ! "${params.title}" में ${params.eyebrow} का सुंदर मेल है।`
        case "NO_ACTIVE_PROJECT":
          return `आपका कोई सक्रिय प्रोजेक्ट शुरू नहीं है। क्या आप Discover से नया प्रोजेक्ट देखना चाहेंगे?`
        case "AMBIGUOUS":
          return `आपका अनुरोध पूरी तरह स्पष्ट नहीं है। क्या आप अपना पुराना प्रोजेक्ट जारी रखना चाहते हैं या नया खोजना चाहते हैं?`
        default:
          return null
      }
    } else {
      switch (key) {
        case "RESUME_PROJECT":
          return `Aap abhi "${params.title}" ke Step ${params.step} (kul ${params.total}) par hain.`
        case "SIMPLIFY_ACTIVITY":
          return `Hum "${params.title}" ko 2 saral steps me simplify kar sakte hain taaki shuru karna aasan ho.`
        case "ALREADY_SIMPLIFIED":
          return `"${params.title}" pehle se hi 2-step simplified plan par set hai.`
        case "RESTORE_PLAN":
          return `Aapka original full plan restore kar diya gaya hai.`
        case "FIND_SHORT":
          return `"${params.title}" lagbhag ${params.time} me pura kiya ja sakta hai.`
        case "FIND_FREE":
          return `"${params.title}" bilkul muft (Free) me start ho sakta hai.`
        case "FIND_OFFLINE":
          return `Hamari sabhi 8 activities 100% offline bina internet ke chal sakti hain.`
        case "COMBINE":
          return `Haan! "${params.title}" me ${params.eyebrow} ka sundar mel hai.`
        case "NO_ACTIVE_PROJECT":
          return `Aapka koi active project shuru nahi hai. Kya aap Discover se naya project dekhna chahenge?`
        case "AMBIGUOUS":
          return `Aapka sawal thoda aspasht hai. Kya aap apna purana project resume karna chahte hain ya naya shuru karna chahte hain?`
        default:
          return null
      }
    }
  }

  // 2. Punjabi (Gurmukhi vs Latin Punjabi-English)
  if (lang === "pa") {
    if (script === "gurmukhi") {
      switch (key) {
        case "RESUME_PROJECT":
          return `ਤੁਸੀਂ ਹੁਣ "${params.title}" ਦੇ ਸਟੈਪ ${params.step} (ਕੁੱਲ ${params.total}) 'ਤੇ ਹੋ।`
        case "SIMPLIFY_ACTIVITY":
          return `ਅਸੀਂ "${params.title}" ਨੂੰ 2 ਸੌਖੇ ਸਟੈਪਾਂ ਵਿੱਚ ਬਦਲ ਸਕਦੇ ਹਾਂ ਤਾਂ ਜੋ ਸ਼ੁਰੂਆਤ ਆਸਾਨ ਹੋਵੇ।`
        case "ALREADY_SIMPLIFIED":
          return `"${params.title}" ਪਹਿਲਾਂ ਹੀ 2-ਸਟੈਪ ਸੌਖੇ ਪਲਾਨ 'ਤੇ ਸੈੱਟ ਹੈ।`
        case "RESTORE_PLAN":
          return `ਤੁਹਾਡਾ ਅਸਲੀ (ਪੂਰਾ) ਪਲਾਨ ਵਾਪਸ ਲੈ ਆਂਦਾ ਗਿਆ ਹੈ (${params.steps || 4} ਸਟੈਪ)।`
        case "FIND_SHORT":
          return `"${params.title}" ਲਗਭਗ ${params.time} ਵਿੱਚ ਪੂਰਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।`
        case "FIND_FREE":
          return `"${params.title}" ਬਿਨਾਂ ਕਿਸੇ ਖਰਚੇ (ਮੁਫ਼ਤ) ਸ਼ੁਰੂ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।`
        case "FIND_OFFLINE":
          return `ਸਾਡੀਆਂ ਸਾਰੀਆਂ 8 ਗਤੀਵਿਧੀਆਂ 100% ਆਫ਼ਲਾਈਨ ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਦੇ ਚੱਲਦੀਆਂ ਹਨ।`
        case "COMBINE":
          return `ਹਾਂਜੀ! "${params.title}" ਵਿੱਚ ${params.eyebrow} ਦਾ ਬਹੁਤ ਵਧੀਆ ਸੁਮੇਲ ਹੈ।`
        case "NO_ACTIVE_PROJECT":
          return `ਤੁਹਾਡਾ ਕੋਈ ਪੁਰਾਣਾ ਪ੍ਰੋਜੈਕਟ ਚਾਲੂ ਨਹੀਂ ਹੈ। ਕੀ ਤੁਸੀਂ Discover ਵਿੱਚੋਂ ਨਵਾਂ ਆਈਡੀਆ ਦੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?`
        case "AMBIGUOUS":
          return `ਤੁਹਾਡਾ ਸਵਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਪਸ਼ਟ ਨਹੀਂ ਹੈ। ਕੀ ਤੁਸੀਂ ਪਿਛਲਾ ਕੰਮ ਜਾਰੀ ਰੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ ਜਾਂ ਨਵਾਂ ਲੱਭਣਾ ਚਾਹੁੰਦੇ ਹੋ?`
        default:
          return null
      }
    } else {
      switch (key) {
        case "RESUME_PROJECT":
          return `Tussi hune "${params.title}" de Step ${params.step} (kul ${params.total}) te ho.`
        case "SIMPLIFY_ACTIVITY":
          return `Aapaan "${params.title}" nu 2 sokhe steps vich badal sakde haan taaki shuruaat aasan hove.`
        case "ALREADY_SIMPLIFIED":
          return `"${params.title}" pehlan hi 2-step sokhe plan te set hai.`
        case "RESTORE_PLAN":
          return `Tuhada original full plan restore ho gaya hai.`
        case "FIND_SHORT":
          return `"${params.title}" nu tussi chheti naal ${params.time} vich kar sakde ho.`
        case "FIND_FREE":
          return `"${params.title}" bina kise kharche (Mufat) start ho sakda hai.`
        case "FIND_OFFLINE":
          return `Saarian 8 activities 100% offline bina net de chaldiya ne.`
        case "COMBINE":
          return `Haanji! "${params.title}" vich ${params.eyebrow} nu ralke banaya gaya hai.`
        case "NO_ACTIVE_PROJECT":
          return `Tuhada koi purana project chalu nahi hai. Ki tussi Discover vichon nava idea dekhna chahunde ho?`
        case "AMBIGUOUS":
          return `Tuhada sawal poori tarah saaf nahi hai. Ki tussi pichhla kam resume karna chahunde ho ja nava labhna chahunde ho?`
        default:
          return null
      }
    }
  }

  return null
}

/**
 * Returns localized clarification questions and prompts for ambiguous queries.
 */
export function getLocalizedClarification(
  reason: string,
  lang: SupportedLanguage,
  script: ScriptType = "latin",
  params: Record<string, string> = {},
): { directAnswer: string; prompt: string } | null {
  if (lang === "en") return null

  if (lang === "hi") {
    if (script === "devanagari") {
      switch (reason) {
        case "MULTI_INTENT_COLLISION_RESUME_OR_NEW":
          return {
            directAnswer: `आपने अपने पिछले प्रोजेक्ट और नए काम दोनों का ज़िक्र किया है।`,
            prompt: `क्या आप "${params.activeTitle || "अपना प्रोजेक्ट"}" को आगे बढ़ाना चाहते हैं या नया काम खोजना चाहते हैं?`,
          }
        case "AMBIGUOUS_START_VS_RESUME":
          return {
            directAnswer: `आपका एक प्रोजेक्ट पहले से चल रहा है: "${params.activeTitle || "सक्रिय प्रोजेक्ट"}".`,
            prompt: `क्या आप इसे जारी रखना चाहते हैं, या बिल्कुल नया प्रोजेक्ट चुनना चाहते हैं?`,
          }
        case "CONTRADICTORY_BUDGET":
          return {
            directAnswer: `आपके अनुरोध में मुफ़्त और बजट दोनों का ज़िक्र है।`,
            prompt: `क्या आप घर की बेकार चीज़ों से ₹0 मुफ़्त एक्टिविटी चाहते हैं या कुछ खर्च वाली?`,
          }
        case "CONTRADICTORY_TIME":
          return {
            directAnswer: `आपके अनुरोध में 15 मिनट और कई घंटे दोनों का ज़िक्र है।`,
            prompt: `क्या आप 15–30 मिनट की छोटी एक्टिविटी चाहते हैं या कई घंटे का काम?`,
          }
        default:
          return null
      }
    } else {
      switch (reason) {
        case "MULTI_INTENT_COLLISION_RESUME_OR_NEW":
          return {
            directAnswer: `Aapne pichhle project aur naye idea dono ka zikr kiya hai.`,
            prompt: `Kya aap "${params.activeTitle || "apna project"}" resume karna chahte hain ya naya khojna chahte hain?`,
          }
        case "AMBIGUOUS_START_VS_RESUME":
          return {
            directAnswer: `Aapka project pehle se shuru hai: "${params.activeTitle || "active project"}".`,
            prompt: `Kya aap ise aage badhana chahte hain ya koi bilkul naya project shuru karna chahte hain?`,
          }
        case "CONTRADICTORY_BUDGET":
          return {
            directAnswer: `Aapke request me muft aur budget dono shamil hain.`,
            prompt: `Kya aap ₹0 muft activity chahte hain ya thoda kharch karne wali?`,
          }
        case "CONTRADICTORY_TIME":
          return {
            directAnswer: `Aapke request me 15 minute aur lambe project dono ka zikr hai.`,
            prompt: `Kya aap 15-30 minute ki short activity chahte hain ya lamba project?`,
          }
        default:
          return null
      }
    }
  }

  if (lang === "pa") {
    if (script === "gurmukhi") {
      switch (reason) {
        case "MULTI_INTENT_COLLISION_RESUME_OR_NEW":
          return {
            directAnswer: `ਤੁਸੀਂ ਪਿਛਲੇ ਕੰਮ ਅਤੇ ਨਵੇਂ ਆਈਡੀਆ ਦੋਵਾਂ ਬਾਰੇ ਪੁੱਛਿਆ ਹੈ।`,
            prompt: `ਕੀ ਤੁਸੀਂ "${params.activeTitle || "ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ"}" ਜਾਰੀ ਰੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ ਜਾਂ ਨਵਾਂ ਲੱਭਣਾ ਚਾਹੁੰਦੇ ਹੋ?`,
          }
        case "AMBIGUOUS_START_VS_RESUME":
          return {
            directAnswer: `ਤੁਹਾਡਾ ਇੱਕ ਕੰਮ ਪਹਿਲਾਂ ਹੀ ਚਾਲੂ ਹੈ: "${params.activeTitle || "ਚਾਲੂ ਪ੍ਰੋਜੈਕਟ"}".`,
            prompt: `ਕੀ ਤੁਸੀਂ ਇਸਨੂੰ ਅੱਗੇ ਵਧਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਜਾਂ ਕੋਈ ਬਿਲਕੁਲ ਨਵਾਂ ਆਈਡੀਆ ਸ਼ੁਰੂ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?`,
          }
        case "CONTRADICTORY_BUDGET":
          return {
            directAnswer: `ਤੁਹਾਡੇ ਸਵਾਲ ਵਿੱਚ ਮੁਫ਼ਤ ਅਤੇ ਖਰਚੇ ਦੋਵਾਂ ਦੀ ਗੱਲ ਹੈ।`,
            prompt: `ਕੀ ਤੁਸੀਂ ₹0 ਮੁਫ਼ਤ ਕੰਮ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ ਜਾਂ ਕੁਝ ਖਰਚੇ ਵਾਲਾ?`,
          }
        case "CONTRADICTORY_TIME":
          return {
            directAnswer: `ਤੁਹਾਡੇ ਸਵਾਲ ਵਿੱਚ 15 ਮਿੰਟ ਅਤੇ ਲੰਮੇ ਸਮੇਂ ਦੋਵਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।`,
            prompt: `ਕੀ ਤੁਸੀਂ 15–30 ਮਿੰਟ ਦਾ ਛੋਟਾ ਕੰਮ ਚਾਹੁੰਦੇ ਹੋ ਜਾਂ ਲੰਮਾ ਪ੍ਰੋਜੈਕਟ?`,
          }
        default:
          return null
      }
    } else {
      switch (reason) {
        case "MULTI_INTENT_COLLISION_RESUME_OR_NEW":
          return {
            directAnswer: `Tussi pichhle kam te navein idea dovan baare pucchya hai.`,
            prompt: `Ki tussi "${params.activeTitle || "apna project"}" resume karna chahunde ho ja nava labhna chahunde ho?`,
          }
        case "AMBIGUOUS_START_VS_RESUME":
          return {
            directAnswer: `Tuhada ik kam pehlan hi chalu hai: "${params.activeTitle || "chalu project"}".`,
            prompt: `Ki tussi isnu agge vadhauna chahunde ho, ja nava shuru karna chahunde ho?`,
          }
        case "CONTRADICTORY_BUDGET":
          return {
            directAnswer: `Tuhade sawal vich mufat te budget doven ne.`,
            prompt: `Ki tussi ₹0 mufat activity chahunde ho ja kharche wali?`,
          }
        case "CONTRADICTORY_TIME":
          return {
            directAnswer: `Tuhade sawal vich 15 minute te lambe time dovan da zikr hai.`,
            prompt: `Ki tussi 15-30 minute da chhota kam chahunde ho ja lamba project?`,
          }
        default:
          return null
      }
    }
  }

  return null
}
