import { useAppState } from "@/context/AppContext"
import type { Idea } from "@/types"
import { ideaHindiTranslations } from "./ideaTranslations"

export type UILang = "en" | "hi"

const translations: Record<string, { en: string; hi: string }> = {
  // Navigation & Shells
  "nav.home": { en: "Home", hi: "होम" },
  "nav.explore": { en: "Explore", hi: "खोजें" },
  "nav.projects": { en: "Projects", hi: "प्रोजेक्ट" },
  "nav.profile": { en: "Profile", hi: "प्रोफ़ाइल" },
  "shell.back": { en: "Go back", hi: "पीछे जाएं" },
  "shell.openCompanion": { en: "Open AI Companion", hi: "साथी (AI) खोलें" },
  "shell.stepOf": { en: "Step {step} of {max}", hi: "चरण {step} / {max}" },

  // Network / Offline Banner
  "net.offlineBanner": {
    en: "You are offline. Saved ideas & projects work, but online AI & photo analysis need internet.",
    hi: "आप ऑफ़लाइन हैं। सेव किए गए आइडिया और प्रोजेक्ट काम करेंगे, लेकिन AI और फ़ोटो जांच के लिए इंटरनेट चाहिए।",
  },
  "net.reconnectedBanner": {
    en: "Back online! All features are ready.",
    hi: "इंटरनेट वापस आ गया है! सभी सुविधाएँ तैयार हैं।",
  },

  // Welcome
  "welcome.headline": {
    en: "Start with what you have.",
    hi: "जो आपके पास है, उसी से शुरुआत करें।",
  },
  "welcome.cta": { en: "Let's explore", hi: "चलिए खोजें" },
  "welcome.continue": { en: "Continue exploring", hi: "आगे खोजें" },
  "welcome.guest": {
    en: "Browse without setup",
    hi: "बिना सेटअप के देखें",
  },

  // Home
  "home.title": { en: "Home", hi: "होम" },
  "home.eyebrow": {
    en: "Explore, Make & Discover",
    hi: "Explore, Make & Discover",
  },
  "home.welcomeGeneric": { en: "Welcome, Explorer", hi: "स्वागत है, खोजी" },
  "home.welcomeUser": { en: "Hi, {name}", hi: "नमस्ते, {name}" },
  "home.heroTitle": {
    en: "Start with what you have, at your own pace.",
    hi: "जो आपके पास है, उसी से अपनी रफ़्तार से शुरू करें।",
  },
  "home.exploreCta": { en: "Explore ideas", hi: "आइडिया देखें" },
  "home.personalize": { en: "Personalize", hi: "अपनी पसंद चुनें" },
  "home.continueExploring": { en: "Continue exploring", hi: "जारी रखें" },
  "home.allProjects": { en: "All projects", hi: "सभी प्रोजेक्ट" },
  "home.inProgress": { en: "In progress", hi: "जारी है" },
  "home.continueStep": { en: "Continue step", hi: "अगला चरण देखें" },
  "home.threeWays": {
    en: "Three ways to explore",
    hi: "खोजने के तीन तरीके",
  },
  "home.pathCapableTitle": {
    en: "Discover what you're capable of",
    hi: "जानें आप क्या कर सकते हैं",
  },
  "home.pathCapableSub": {
    en: "Spot hidden strengths through hands-on experiments",
    hi: "खुद करके अपनी छिपी क्षमताएँ पहचानें",
  },
  "home.pathNewTitle": {
    en: "Explore something new",
    hi: "कुछ नया आज़माएँ",
  },
  "home.pathNewSub": {
    en: "Beginner-friendly ideas with no experience needed",
    hi: "बिना किसी अनुभव के आसान शुरुआती आइडिया",
  },
  "home.pathCombineTitle": {
    en: "Combine your interests",
    hi: "अपनी रुचियों को जोड़ें",
  },
  "home.pathCombineSub": {
    en: "Connect what you enjoy with what you can already do",
    hi: "जो पसंद है और जो आता है, उन्हें मिलाकर नया बनाएं",
  },
  "home.picksForYou": {
    en: "Ideas picked for you",
    hi: "आपके लिए चुने गए आइडिया",
  },
  "home.easyIdeas": {
    en: "Easy ideas to try",
    hi: "आज़माने के लिए आसान आइडिया",
  },
  "home.seeMore": { en: "See more", hi: "और देखें" },
  "home.companionPromptTitle": {
    en: "Need a spark or stuck on a step?",
    hi: "नया आइडिया चाहिए या कहीं अटक गए हैं?",
  },
  "home.companionPromptSub": {
    en: "Ask Companion to adapt ideas or brainstorm",
    hi: "अपने साथी (AI) से सलाह या आसान तरीका पूछें",
  },

  // Explore
  "explore.title": { en: "Explore", hi: "खोजें" },
  "explore.eyebrow": {
    en: "Three ways to discover",
    hi: "खोजने के तीन रास्ते",
  },
  "explore.searchPlaceholder": {
    en: "Search ideas, materials, or curiosities...",
    hi: "आइडिया, सामान या रुचि खोजें...",
  },
  "explore.filterAll": { en: "All ideas", hi: "सभी" },
  "explore.filterFree": { en: "Free to start", hi: "मुफ़्त शुरुआत" },
  "explore.filterShort": { en: "15–30 min", hi: "15–30 मिनट" },
  "explore.filterOffline": { en: "Works offline", hi: "बिना नेट के" },
  "explore.filterBeginner": { en: "Beginner", hi: "शुरुआती" },
  "explore.tabCapable": { en: "Capable of", hi: "आपकी क्षमता" },
  "explore.tabNew": { en: "Something new", hi: "कुछ नया" },
  "explore.tabCombine": { en: "Combine", hi: "मिलाएं" },
  "explore.capableHeading": {
    en: "Discover what you're capable of",
    hi: "जानें आप क्या कर सकते हैं",
  },
  "explore.capableSub": {
    en: "Experiments that help you notice strengths through doing — no prior expertise assumed.",
    hi: "ऐसे प्रयोग जो खुद करके अपनी ताकत पहचानने में मदद करें — किसी पुराने अनुभव की ज़रूरत नहीं।",
  },
  "explore.newHeading": {
    en: "Explore something new",
    hi: "कुछ नया आज़माएँ",
  },
  "explore.newSub": {
    en: "Beginner-friendly starting points in areas you haven't tried yet.",
    hi: "नए क्षेत्रों में शुरू करने के लिए आसान शुरुआती आइडिया।",
  },
  "explore.combineHeading": {
    en: "Combine your interests",
    hi: "अपनी रुचियों को जोड़ें",
  },
  "explore.combineSub": {
    en: "Pick any two interests to see how they can connect into a playful experiment.",
    hi: "कोई भी दो रुचियाँ चुनें और देखें कि उनसे क्या नया प्रयोग बन सकता है।",
  },
  "explore.badgeCapable": { en: "Capability spark", hi: "क्षमता खोज" },
  "explore.badgeNew": { en: "Beginner friendly", hi: "शुरुआती आसान" },
  "explore.badgeCombine": { en: "Combination", hi: "मिलाकर नया" },
  "explore.exampleCombinations": {
    en: "Example combinations",
    hi: "उदाहरण जोड़ियाँ",
  },
  "explore.combinationExperiments": {
    en: "Combination experiments",
    hi: "मिलाकर करने वाले प्रयोग",
  },
  "explore.matchingIdeas": {
    en: "{count} matching ideas",
    hi: "{count} मिलते-जुलते आइडिया",
  },
  "explore.reset": { en: "Reset", hi: "रीसेट" },

  // Cards & Idea Details & Adaptability
  "card.interestPrefix": { en: "Interest:", hi: "रुचि:" },
  "card.exploreIdea": { en: "Explore this idea", hi: "यह आइडिया देखें" },
  "card.adapt": { en: "Adapt", hi: "बदलें" },
  "card.save": { en: "Save for later", hi: "बाद के लिए सेव करें" },
  "card.saved": { en: "Saved ✓", hi: "सेव किया ✓" },
  "card.simplerStart": { en: "Simpler start:", hi: "आसान शुरुआत:" },
  "idea.whyInterest": {
    en: "Why it might interest you",
    hi: "यह आपको क्यों पसंद आ सकता है",
  },
  "idea.simplerOptionTitle": {
    en: "Simpler starting option for you",
    hi: "आपके लिए आसान शुरुआत",
  },
  "idea.timeLabel": { en: "Time", hi: "समय" },
  "idea.costLabel": { en: "Cost category", hi: "खर्च" },
  "idea.deviceLabel": { en: "Device", hi: "डिवाइस" },
  "idea.internetLabel": { en: "Internet", hi: "इंटरनेट" },
  "idea.whatYouNeed": { en: "What you need", hi: "क्या सामान चाहिए" },
  "idea.firstExperiment": { en: "First experiment", hi: "पहला प्रयोग" },
  "idea.keepInMind": { en: "Keep in mind", hi: "ध्यान रखें" },
  "idea.seeSteps": { en: "See the steps", hi: "चरण देखें" },
  "idea.adaptSituation": {
    en: "Adapt to situation",
    hi: "अपनी स्थिति के अनुसार बदलें",
  },
  "idea.tryAnother": {
    en: "Try another idea →",
    hi: "कोई और आइडिया देखें →",
  },
  "idea.sampleDisclosure": {
    en: "Sample activity guide — materials, costs, and results vary by what you have locally.",
    hi: "यह एक नमूना गाइड है — सामान, खर्च और नतीजे आपके पास उपलब्ध चीज़ों के अनुसार बदल सकते हैं।",
  },
  "fit.costFree": { en: "Free to start", hi: "मुफ़्त शुरुआत" },
  "fit.costHome": { en: "Uses home items", hi: "घर के सामान से" },
  "fit.costExtra": { en: "May need extra items", hi: "कुछ अतिरिक्त सामान" },
  "fit.costVaries": { en: "Cost varies", hi: "खर्च अलग हो सकता है" },
  "fit.deviceNone": { en: "No device needed", hi: "फ़ोन/कंप्यूटर ज़रूरी नहीं" },
  "fit.devicePhone": { en: "Phone-friendly", hi: "फ़ोन से आसान" },
  "fit.deviceComputer": { en: "Computer helpful", hi: "कंप्यूटर मददगार" },
  "fit.netOffline": { en: "Works offline", hi: "बिना नेट के चलता है" },
  "fit.netOnline": { en: "Internet helpful", hi: "इंटरनेट मददगार" },

  // Projects
  "projects.title": { en: "Projects", hi: "प्रोजेक्ट" },
  "projects.eyebrow": { en: "Your experiments", hi: "आपके प्रयोग" },
  "projects.tabSaved": { en: "Saved", hi: "सेव किए" },
  "projects.tabInProgress": { en: "In progress", hi: "जारी" },
  "projects.tabCompleted": { en: "Completed", hi: "पूरे किए" },
  "projects.startProject": {
    en: "Start this project",
    hi: "यह प्रोजेक्ट शुरू करें",
  },
  "projects.continueProject": {
    en: "Continue project",
    hi: "प्रोजेक्ट जारी रखें",
  },
  "projects.details": { en: "Details", hi: "विवरण" },
  "projects.resumeStep": { en: "Resume step", hi: "जारी रखें" },
  "projects.pause": { en: "Pause", hi: "रोकें" },
  "projects.resume": { en: "Resume", hi: "फिर शुरू करें" },
  "projects.triedFinished": { en: "Tried & finished", hi: "आज़माया और पूरा किया" },
  "projects.revisitReflection": {
    en: "Revisit reflection",
    hi: "अनुभव फिर देखें",
  },
  "projects.emptySavedTitle": {
    en: "No saved ideas yet",
    hi: "अभी कोई आइडिया सेव नहीं है",
  },
  "projects.emptySavedSub": {
    en: "Tap the bookmark icon on any idea in Explore to keep it here for later.",
    hi: "खोजें पेज पर किसी भी आइडिया के बुकमार्क पर टैप करके उसे यहाँ सेव करें।",
  },
  "projects.emptyProgressTitle": {
    en: "No projects in progress",
    hi: "अभी कोई प्रोजेक्ट जारी नहीं है",
  },
  "projects.emptyProgressSub": {
    en: "Start an idea from Explore or from your Saved tab when you're ready to try it.",
    hi: "जब आप तैयार हों, तब खोजें या सेव किए टैब से कोई आइडिया शुरू करें।",
  },
  "projects.emptyCompletedTitle": {
    en: "No finished experiments yet",
    hi: "अभी कोई पूरा किया हुआ प्रयोग नहीं है",
  },
  "projects.emptyCompletedSub": {
    en: "Experiments you try and finish will appear here along with your reflections.",
    hi: "जो प्रयोग आप आज़माकर पूरा करेंगे, वे आपके अनुभव के साथ यहाँ दिखेंगे।",
  },

  // Profile, Privacy & Settings
  "profile.title": { en: "Profile", hi: "प्रोफ़ाइल" },
  "profile.eyebrow": {
    en: "Preferences on this device",
    hi: "इस फ़ोन पर आपकी पसंद",
  },
  "profile.yourProfile": { en: "Your Profile", hi: "आपकी प्रोफ़ाइल" },
  "profile.edit": { en: "Edit", hi: "बदलें" },
  "profile.editAll": { en: "Edit all", hi: "सब बदलें" },
  "profile.whatEnjoy": { en: "What you enjoy", hi: "आपको क्या पसंद है" },
  "profile.whatCanDo": {
    en: "What you can already do",
    hi: "आप पहले से क्या कर सकते हैं",
  },
  "profile.circumstances": {
    en: "Your circumstances",
    hi: "आपके पास क्या उपलब्ध है",
  },
  "profile.languageLabel": { en: "App language", hi: "ऐप की भाषा" },
  "profile.deviceSettings": { en: "Accessibility & Device", hi: "सुलभता और डिवाइस" },
  "profile.largerText": { en: "Larger text", hi: "बड़ा टेक्स्ट" },
  "profile.reducedMotion": { en: "Reduce motion", hi: "कम एनीमेशन" },
  "profile.simpleLanguage": {
    en: "Prefer simple language",
    hi: "सरल भाषा चुनें",
  },
  "profile.saveOnDevice": {
    en: "Save progress on this device",
    hi: "प्रगति इसी डिवाइस पर सेव करें",
  },
  "profile.privacyTitle": {
    en: "How your information is used",
    hi: "आपकी जानकारी का उपयोग कैसे होता है",
  },
  "profile.privacyBody": {
    en: "Your interests, abilities, circumstances, saved ideas, and projects stay in this browser's local storage. When you ask the online AI Companion or submit a photo with consent, only that question and relevant preferences are sent to generate a reply. You can edit your details or reset local data anytime.",
    hi: "आपकी रुचियाँ, क्षमताएँ, परिस्थितियाँ, सेव किए आइडिया और प्रोजेक्ट इसी ब्राउज़र में सेव रहते हैं। जब आप ऑनलाइन साथी (AI) से पूछते हैं या सहमति से फ़ोटो भेजते हैं, तब केवल वही सवाल और ज़रूरी जानकारी उत्तर बनाने के लिए भेजी जाती है। आप कभी भी अपनी जानकारी बदल या हटा सकते हैं।",
  },
  "profile.reset": {
    en: "Reset progress on this device",
    hi: "इस डिवाइस का डेटा रीसेट करें",
  },

  // Companion & Camera
  "companion.title": { en: "Companion", hi: "साथी (Companion)" },
  "companion.subtitle": {
    en: "Creative partner • From {screen}",
    hi: "रचनात्मक साथी • {screen} से",
  },
  "companion.heroTitle": {
    en: "Explore, remix & experiment",
    hi: "खोजें, मिलाएं और प्रयोग करें",
  },
  "companion.heroSub": {
    en: "Pick a spark below or ask with your own words or photo.",
    hi: "नीचे से कोई शुरुआत चुनें या अपने शब्दों या फ़ोटो से पूछें।",
  },
  "companion.inputPlaceholder": {
    en: "Ask companion anything...",
    hi: "साथी से कुछ भी पूछें...",
  },
  "companion.offlineNote": {
    en: "You are offline. Basic helper works locally; online AI & photo inspection need internet.",
    hi: "आप ऑफ़लाइन हैं। बेसिक मदद यहाँ उपलब्ध है; ऑनलाइन AI और फ़ोटो जांच के लिए इंटरनेट चाहिए।",
  },
  "companion.retry": { en: "Retry", hi: "फिर कोशिश करें" },
  "camera.consentLabel": {
    en: "Send this photo to the online AI Companion for exploration ideas. Photos are used only when you submit and are not stored on a server.",
    hi: "आइडिया पाने के लिए यह फ़ोटो ऑनलाइन साथी (AI) को भेजें। फ़ोटो केवल आपके भेजने पर उपयोग होती है और सर्वर पर सेव नहीं की जाती।",
  },
  "camera.usePhoto": { en: "Use this photo", hi: "यह फ़ोटो उपयोग करें" },
  "camera.retake": { en: "Retake", hi: "फिर से लें" },
  "camera.chooseFile": { en: "Choose file", hi: "फ़ाइल चुनें" },
  "camera.remove": { en: "Remove", hi: "हटाएं" },

  // MakePlan, TryIt & Reflect (Steps 2–4 of Project Flow)
  "plan.eyebrow": { en: "Small steps", hi: "आसान चरण" },
  "plan.title": { en: "See the steps", hi: "चरण देखें" },
  "plan.subtitle": {
    en: "Change any step to make this work with what you have.",
    hi: "अपने सामान के अनुसार किसी भी चरण को बदलें।",
  },
  "plan.materials": { en: "Materials", hi: "सामान" },
  "plan.time": { en: "Time", hi: "समय" },
  "plan.ifMissing": { en: "If missing", hi: "न हो तो" },
  "plan.safety": { en: "Safety", hi: "सुरक्षा" },
  "plan.simplify": {
    en: "Simplify into fewer steps",
    hi: "कम चरणों में आसान बनाएं",
  },
  "plan.showFull": { en: "Show full plan", hi: "पूरा प्लान देखें" },
  "plan.simplifiedNote": {
    en: "The plan now focuses on two starter steps.",
    hi: "अब यह प्लान दो आसान शुरुआती चरणों पर केंद्रित है।",
  },
  "plan.savePlan": { en: "Save plan", hi: "प्लान सेव करें" },
  "plan.planSaved": {
    en: "Plan saved on this device",
    hi: "प्लान इस डिवाइस पर सेव हो गया",
  },
  "plan.startTrying": { en: "Start trying", hi: "करके देखें" },
  "plan.edit": { en: "Edit", hi: "बदलें" },
  "plan.done": { en: "Done", hi: "हो गया" },

  "try.eyebrow": { en: "One thing at a time", hi: "एक समय में एक कदम" },
  "try.title": { en: "Try it", hi: "करके देखें" },
  "try.pace": { en: "You set the pace", hi: "अपनी रफ़्तार से चलें" },
  "try.currentStep": { en: "Current step", hi: "वर्तमान चरण" },
  "try.mayNeed": { en: "You may need:", hi: "आपको चाहिए:" },
  "try.exampleTime": { en: "Example time:", hi: "अनुमानित समय:" },
  "try.safetyNote": { en: "Safety Note:", hi: "सुरक्षा ध्यान:" },
  "try.markComplete": {
    en: "Mark complete & continue",
    hi: "पूरा करें और आगे बढ़ें",
  },
  "try.triedStep": { en: "I tried this step", hi: "मैंने यह आज़माया" },
  "try.askPhoto": { en: "Ask with Photo", hi: "फ़ोटो से मदद लें" },
  "try.askHelp": { en: "Ask for help", hi: "मदद मांगें" },
  "try.alternative": { en: "Alternative option", hi: "दूसरा आसान तरीका" },
  "try.footerHint": {
    en: "Mark step complete after trying it in the real world.",
    hi: "असली दुनिया में आज़माने के बाद चरण पूरा मार्क करें।",
  },

  "reflect.eyebrow": { en: "Notice what happened", hi: "देखें क्या सीखा" },
  "reflect.title": { en: "Reflect & what's next", hi: "अनुभव और अगला कदम" },
  "reflect.subtitle": {
    en: "There is no score here. Your own observations can help shape what you try next.",
    hi: "यहाँ कोई नंबर या परीक्षा नहीं है। आपका अनुभव तय करेगा कि आगे क्या आज़माना है।",
  },
  "reflect.impressions": { en: "Quick impressions", hi: "त्वरित अनुभव" },
  "reflect.impressionsSub": {
    en: "Tap any that match how it went:",
    hi: "जो आपके अनुभव से मेल खाए, उस पर टैप करें:",
  },
  "reflect.ownWords": {
    en: "(Optional) In your own words",
    hi: "(वैकल्पिक) अपने शब्दों में",
  },
  "reflect.enjoyedQ": {
    en: "What did you enjoy most?",
    hi: "सबसे अच्छा क्या लगा?",
  },
  "reflect.difficultQ": {
    en: "What was tricky or difficult?",
    hi: "क्या थोड़ा मुश्किल लगा?",
  },
  "reflect.learnedQ": {
    en: "What did you discover or learn?",
    hi: "आपने क्या नया जाना या सीखा?",
  },
  "reflect.whatNextQ": {
    en: "What would you like to do now?",
    hi: "अब आप क्या करना चाहेंगे?",
  },
  "reflect.summaryTitle": { en: "Your reflection", hi: "आपका अनुभव" },
  "reflect.nextAction": { en: "Next action", hi: "अगला कदम" },
  "reflect.returnHome": { en: "Return Home", hi: "होम पर लौटें" },
  "reflect.exploreMore": {
    en: "Explore more ideas",
    hi: "और आइडिया खोजें",
  },

  // Simplified 2-Screen Onboarding
  "onboard.aboutEyebrow": { en: "About you", hi: "आपके बारे में" },
  "onboard.aboutTitle": {
    en: "Interests & abilities",
    hi: "आपकी रुचियाँ और क्षमताएँ",
  },
  "onboard.aboutSub": {
    en: "Optional. Pick anything that fits — you can change this anytime.",
    hi: "वैकल्पिक। जो सही लगे चुनें — आप इसे कभी भी बदल सकते हैं।",
  },
  "onboard.interestsTitle": {
    en: "What do you enjoy?",
    hi: "आपको क्या पसंद है?",
  },
  "onboard.interestsSub": {
    en: "Things you feel curious about — no skill needed.",
    hi: "जिन चीज़ों में आपकी दिलचस्पी है — पहले से अनुभव ज़रूरी नहीं।",
  },
  "onboard.abilitiesTitle": {
    en: "What can you already do?",
    hi: "आप पहले से क्या कर सकते हैं?",
  },
  "onboard.abilitiesSub": {
    en: "Everyday things count — no formal training needed.",
    hi: "रोज़मर्रा की छोटी-बड़ी क्षमताएँ भी गिनी जाती हैं।",
  },
  "onboard.addCustomInterest": {
    en: "Add your own interest",
    hi: "अपनी कोई और रुचि जोड़ें",
  },
  "onboard.addCustomAbility": {
    en: "Add your own ability",
    hi: "अपनी कोई और क्षमता जोड़ें",
  },
  "onboard.addBtn": { en: "+ Add", hi: "+ जोड़ें" },
  "onboard.selectedCount": {
    en: "{count} selected",
    hi: "{count} चुने",
  },
  "onboard.nextResources": {
    en: "Next: Your resources",
    hi: "आगे: आपके संसाधन",
  },
  "onboard.skipToExplore": {
    en: "Skip & explore",
    hi: "छोड़ें और खोजें",
  },
  "onboard.resourcesEyebrow": {
    en: "Optional setup",
    hi: "वैकल्पिक जानकारी",
  },
  "onboard.resourcesTitle": {
    en: "Your available resources",
    hi: "आपके पास क्या उपलब्ध है?",
  },
  "onboard.resourcesSub": {
    en: "Helps recommend realistic activities for your time, budget, and tools.",
    hi: "इससे आपके समय, बजट और सामान के अनुसार सही आइडिया दिखाने में मदद मिलती है।",
  },
  "onboard.optionalTag": { en: "Optional", hi: "वैकल्पिक" },
  "onboard.finishExplore": {
    en: "Start exploring",
    hi: "खोजना शुरू करें",
  },
  "onboard.saveChanges": {
    en: "Save changes",
    hi: "बदलाव सेव करें",
  },
  "onboard.skipStep": {
    en: "Skip this step",
    hi: "यह चरण छोड़ें",
  },
  "onboard.resTime": { en: "Available time", hi: "उपलब्ध समय" },
  "onboard.resBudget": { en: "Budget", hi: "बजट" },
  "onboard.resDevices": { en: "Devices", hi: "डिवाइस" },
  "onboard.resInternet": { en: "Internet access", hi: "इंटरनेट" },
  "onboard.resTools": {
    en: "Tools & materials",
    hi: "सामान और औज़ार",
  },
}

export function resolveUILang(language?: string): UILang {
  if (!language) return "en"
  const lower = language.toLowerCase()
  if (lower === "hindi" || lower === "hi" || lower.includes("हिन्दी")) {
    return "hi"
  }
  return "en"
}

export function translate(
  key: string,
  lang: UILang,
  params?: Record<string, string | number>,
  fallback?: string,
): string {
  const entry = translations[key]
  let text = entry ? entry[lang] || entry.en : fallback || key
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v))
    }
  }
  return text
}

export function getLocalizedIdea(idea: Idea, lang: UILang): Idea {
  if (lang !== "hi") return idea
  const tr = ideaHindiTranslations[idea.id]
  if (!tr) return idea
  return {
    ...idea,
    title: tr.title,
    eyebrow: tr.eyebrow,
    description: tr.description,
    fit: tr.fit,
    time: tr.time,
    experiment: tr.experiment,
    caution: tr.caution,
    needs: tr.needs,
  }
}

export function useTranslation() {
  const { language, profile } = useAppState()
  const lang = resolveUILang(language || profile.language)

  const t = (
    key: string,
    params?: Record<string, string | number>,
    fallback?: string,
  ) => translate(key, lang, params, fallback)

  const localizeIdea = (idea: Idea) => getLocalizedIdea(idea, lang)

  return {
    t,
    lang,
    isHindi: lang === "hi",
    localizeIdea,
  }
}
