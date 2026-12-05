import type { Idea } from "@/types"

export interface ActivityVisualMeta {
  src: string
  altEn: string
  altHi: string
  fallbackCategory: string
}

export const ACTIVITY_IMAGE_MAP: Record<string, ActivityVisualMeta> = {
  "container-garden": {
    src: "/images/activities/container-garden.jpg",
    altEn: "Small container herb and vegetable garden in warm sunlight",
    altHi: "धूप में रखे छोटे गमलों और डिब्बों का बाग",
    fallbackCategory: "Gardening",
  },
  "recipe-card": {
    src: "/images/activities/recipe-card.jpg",
    altEn: "Hand-drawn illustrated family recipe card with spices",
    altHi: "मसालों के साथ हाथ से बना पारिवारिक रेसिपी कार्ड",
    fallbackCategory: "Cooking",
  },
  "sports-drill": {
    src: "/images/activities/sports-drill.svg",
    altEn: "Young people practicing volleyball on a marked outdoor court",
    altHi: "मैदान में वॉलीबॉल का अभ्यास करते युवा",
    fallbackCategory: "Sports",
  },
  "tool-maintenance": {
    src: "/images/activities/tool-maintenance.jpg",
    altEn: "Cleaning and oiling a metal hand tool on a wooden workbench",
    altHi: "लकड़ी की मेज़ पर हाथ के औज़ार की सफ़ाई और तेल लगाना",
    fallbackCategory: "Repair",
  },
  "natural-pigment-drawing": {
    src: "/images/activities/natural-pigment-drawing.svg",
    altEn: "Natural earth pigments in bowls beside a botanical sketch",
    altHi: "कटोरियों में प्राकृतिक मिट्टी और हल्दी के रंग व चित्र",
    fallbackCategory: "Drawing",
  },
  "story-recording": {
    src: "/images/activities/story-recording.svg",
    altEn: "Recording an elder's spoken story on a smartphone",
    altHi: "फ़ोन पर बुज़ुर्ग की कहानी रिकॉर्ड करना",
    fallbackCategory: "Storytelling",
  },
  "bottle-drip-irrigation": {
    src: "/images/activities/bottle-drip-irrigation.svg",
    altEn: "Recycled plastic bottle drip system watering a green plant",
    altHi: "पुरानी बोतल से पौधे में बूंद-बूंद सिंचाई",
    fallbackCategory: "Gardening",
  },
  "solar-drying-tray": {
    src: "/images/activities/solar-drying-tray.svg",
    altEn: "Homemade solar drying tray with sliced fruit in sunlight",
    altHi: "धूप में फल सुखाने की घरेलू सोलर ट्रे",
    fallbackCategory: "Cooking",
  },
  "business-local-product-idea": {
    src: "/images/activities/business-local-product-idea.svg",
    altEn: "Hand-sketched local product packaging and label design",
    altHi: "स्थानीय उत्पाद के लिए हाथ से बना पैकेजिंग और लेबल डिज़ाइन",
    fallbackCategory: "Business",
  },
  "music-ai-lyrics": {
    src: "/images/activities/music-ai-lyrics.svg",
    altEn: "Notebook with handwritten song lyrics and headphones",
    altHi: "हाथ से लिखे गीत की कॉपी और हेडफ़ोन",
    fallbackCategory: "Music",
  },
  "guitar-audio-recording": {
    src: "/images/activities/guitar-audio-recording.jpg",
    altEn: "Home acoustic music recording setup with phone and instrument",
    altHi: "घर पर फ़ोन और वाद्य के साथ संगीत रिकॉर्डिंग की व्यवस्था",
    fallbackCategory: "Music",
  },
  "coding-music-sequencer": {
    src: "/images/activities/coding-music-sequencer.jpg",
    altEn: "Browser beat sequencer grid on laptop with headphones",
    altHi: "लैपटॉप पर बीट सीक्वेंसर और हेडफ़ोन",
    fallbackCategory: "Coding",
  },
  "singing-audio-editing": {
    src: "/images/activities/singing-audio-editing.jpg",
    altEn: "Singing into a microphone with headphones",
    altHi: "माइक और हेडफ़ोन के साथ गायन अभ्यास",
    fallbackCategory: "Singing",
  },
  "ai-writing-story": {
    src: "/images/activities/ai-writing-story.svg",
    altEn: "Open sketchbook with a branching story mind-map",
    altHi: "कॉपी में कहानी के अलग-अलग मोड़ का नक्शा",
    fallbackCategory: "Writing",
  },
  "coding-design-portfolio": {
    src: "/images/activities/coding-design-portfolio.svg",
    altEn: "Minimalist web portfolio wireframe sketched beside a laptop",
    altHi: "कागज़ पर वेबसाइट डिज़ाइन और लैपटॉप",
    fallbackCategory: "Design",
  },
  "electronics-music-piezo": {
    src: "/images/activities/electronics-music-piezo.svg",
    altEn: "Piezo contact microphone attached to an acoustic guitar",
    altHi: "गिटार पर लगा पीज़ो कॉन्टैक्ट माइक्रोफ़ोन",
    fallbackCategory: "Electronics",
  },
  "photo-coding-gallery": {
    src: "/images/activities/photo-coding-gallery.svg",
    altEn: "Camera beside a laptop showing a clean photo gallery grid",
    altHi: "कैमरा और लैपटॉप पर फ़ोटो गैलरी",
    fallbackCategory: "Photography",
  },
  "teaching-coding-flashcards": {
    src: "/images/activities/teaching-coding-flashcards.svg",
    altEn: "Handwritten study flashcards beside a digital quiz",
    altHi: "अभ्यास के फ़्लैशकार्ड और डिजिटल क्विज़",
    fallbackCategory: "Teaching",
  },
  "drawing-animation-flipbook": {
    src: "/images/activities/drawing-animation-flipbook.svg",
    altEn: "Hand-drawn paper flipbook showing animation frames",
    altHi: "हाथ से बना एनीमेशन फ़्लिपबुक",
    fallbackCategory: "Drawing",
  },
  "business-pricing-budget": {
    src: "/images/activities/business-pricing-budget.svg",
    altEn: "Cost and pricing breakdown sheet on notebook with calculator",
    altHi: "कॉपी और कैलकुलेटर पर लागत व कीमत का हिसाब",
    fallbackCategory: "Business",
  },
  "music-video-editing": {
    src: "/images/activities/music-video-editing.jpg",
    altEn: "Smartphone on a tripod filming an acoustic performance",
    altHi: "ट्राइपॉड पर फ़ोन से संगीत वीडियो की रिकॉर्डिंग",
    fallbackCategory: "Video",
  },
  "robotics-coding-arm": {
    src: "/images/activities/robotics-coding-arm.jpg",
    altEn: "Cardboard mechanical servo arm on a craft desk",
    altHi: "कार्डबोर्ड से बना यांत्रिक रोबोटिक हाथ",
    fallbackCategory: "Robotics",
  },
  "writing-drawing-zine": {
    src: "/images/activities/writing-drawing-zine.jpg",
    altEn: "Folded 8-page handmade illustrated mini zine",
    altHi: "हाथ से बनी आठ पन्नों की चित्रित पुस्तिका",
    fallbackCategory: "Writing",
  },
  "dance-video-study": {
    src: "/images/activities/dance-video-study.svg",
    altEn: "Dancer practicing movement outdoors with a phone tripod",
    altHi: "कैमरे के सामने नृत्य मुद्राओं का अभ्यास",
    fallbackCategory: "Dance",
  },
  "craft-electronics-lantern": {
    src: "/images/activities/craft-electronics-lantern.svg",
    altEn: "Glowing origami paper LED lantern on an evening table",
    altHi: "एलईडी रोशनी से चमकती कागज़ की लालटेन",
    fallbackCategory: "Craft",
  },
  "business-customer-discovery": {
    src: "/images/activities/business-customer-discovery.svg",
    altEn: "Notebook with local interview notes and solution sketch",
    altHi: "स्थानीय बातचीत के नोट्स और समाधान का स्केच",
    fallbackCategory: "Business",
  },
  "cooking-video-reel": {
    src: "/images/activities/cooking-video-reel.svg",
    altEn: "Smartphone filming fresh vegetables cooking in a pan",
    altHi: "कड़ाही में पकती सब्ज़ियों का छोटा वीडियो",
    fallbackCategory: "Cooking",
  },
  "gardening-coding-sensor": {
    src: "/images/activities/gardening-coding-sensor.svg",
    altEn: "Potted plant with a DIY soil moisture sensor probe",
    altHi: "गमले की मिट्टी में नमी जांचने का सरल सेंसर",
    fallbackCategory: "Gardening",
  },
  "sports-agility-circuit": {
    src: "/images/activities/sports-agility-circuit.svg",
    altEn: "Marked outdoor agility zig-zag circuit with cones",
    altHi: "मैदान में कोन और रेखाओं से बना फुर्ती अभ्यास सर्किट",
    fallbackCategory: "Sports",
  },
  "business-shop-poster": {
    src: "/images/activities/business-shop-poster.svg",
    altEn: "Clean promotional flyer layout for a local service",
    altHi: "स्थानीय सेवा के लिए साफ़ प्रचार पोस्टर डिज़ाइन",
    fallbackCategory: "Business",
  },
  "teaching-video-tutorial": {
    src: "/images/activities/teaching-video-tutorial.jpg",
    altEn: "Drawing a clear diagram on a whiteboard for a video lesson",
    altHi: "वीडियो पाठ के लिए व्हाइटबोर्ड पर चित्र बनाना",
    fallbackCategory: "Teaching",
  },
  "sports-highlight-reel": {
    src: "/images/activities/sports-highlight-reel.svg",
    altEn: "Smartphone filming and trimming an outdoor sports drill clip",
    altHi: "फ़ोन पर खेल अभ्यास की हाइलाइट क्लिप की एडिटिंग",
    fallbackCategory: "Sports",
  },
  "electronics-craft-wearable": {
    src: "/images/activities/electronics-craft-wearable.svg",
    altEn: "Hand-stitched fabric safety armband with glowing LED",
    altHi: "चमकते एलईडी वाला हाथ से सिला सुरक्षा आर्मबैंड",
    fallbackCategory: "Electronics",
  },
  "drawing-design-poster": {
    src: "/images/activities/drawing-design-poster.jpg",
    altEn: "Hand-lettered geometric typography poster with markers",
    altHi: "मार्कर और स्केल से बना आकर्षक पोस्टर",
    fallbackCategory: "Design",
  },
  "writing-audio-podcast": {
    src: "/images/activities/writing-audio-podcast.svg",
    altEn: "Cozy home podcast setup with mic and script notebook",
    altHi: "घर पर पॉडकास्ट रिकॉर्डिंग और स्क्रिप्ट कॉपी",
    fallbackCategory: "Writing",
  },
  "sports-coaching-card": {
    src: "/images/activities/sports-coaching-card.svg",
    altEn: "Three-step illustrated sports drill coaching card",
    altHi: "तीन चरणों वाला चित्रित खेल अभ्यास कार्ड",
    fallbackCategory: "Sports",
  },
  "coding-data-habits": {
    src: "/images/activities/coding-data-habits.svg",
    altEn: "Colorful 7-day habit progress chart on paper and tablet",
    altHi: "सात दिनों की आदतों का रंगीन प्रगति चार्ट",
    fallbackCategory: "Coding",
  },
  "photo-storytelling-essay": {
    src: "/images/activities/photo-storytelling-essay.svg",
    altEn: "Framing a rural street photograph with a smartphone",
    altHi: "फ़ोन कैमरे से गाँव की गली की तस्वीर खींचना",
    fallbackCategory: "Photography",
  },
  "robotics-craft-gripper": {
    src: "/images/activities/robotics-craft-gripper.svg",
    altEn: "Hydraulic cardboard claw gripper powered by water syringes",
    altHi: "सिरिंज और पानी से चलने वाला कार्डबोर्ड ग्रिपर",
    fallbackCategory: "Robotics",
  },
  "ai-design-icons": {
    src: "/images/activities/ai-design-icons.svg",
    altEn: "Hand-sketched minimalist icon concepts on grid paper",
    altHi: "ग्राफ़ पेपर पर हाथ से बने आइकन डिज़ाइन",
    fallbackCategory: "Design",
  },
  "dance-music-rhythm": {
    src: "/images/activities/dance-music-rhythm.jpg",
    altEn: "Young people clapping and stepping in a rhythmic circle",
    altHi: "ताल और ताली के साथ समूह में लयबद्ध अभ्यास",
    fallbackCategory: "Dance",
  },
  "tech-mobile-budget-sheet": {
    src: "/images/activities/tech-mobile-budget-sheet.svg",
    altEn: "Personal monthly expense tracker on phone and notebook",
    altHi: "फ़ोन और कॉपी पर मासिक खर्च ट्रैकर",
    fallbackCategory: "Tech",
  },
  "tech-ai-study-helper": {
    src: "/images/activities/tech-ai-study-helper.svg",
    altEn: "Using AI prompts with a notebook to learn a tricky topic",
    altHi: "कठिन विषय समझने के लिए AI प्रॉम्प्ट और कॉपी",
    fallbackCategory: "Tech",
  },
  "cooking-science-ferment": {
    src: "/images/activities/cooking-science-ferment.svg",
    altEn: "Glass jar of sparkling homemade ginger soda with fresh ginger",
    altHi: "कांच के जार में घर का बना अदरक सोडा",
    fallbackCategory: "Cooking",
  },
  "video-animation-clay": {
    src: "/images/activities/video-animation-clay.svg",
    altEn: "Claymation figures on a mini stage in front of a phone",
    altHi: "फ़ोन कैमरे के सामने मिट्टी के खिलौनों का एनीमेशन",
    fallbackCategory: "Video",
  },
  "teaching-design-infographic": {
    src: "/images/activities/teaching-design-infographic.svg",
    altEn: "Hand-drawn 4-quadrant infographic cheat sheet with markers",
    altHi: "चार भागों वाला हाथ से बना जानकारी चार्ट",
    fallbackCategory: "Teaching",
  },
  "community-skill-map": {
    src: "/images/activities/community-skill-map.svg",
    altEn: "Community skill map connecting local artisans and mentors",
    altHi: "स्थानीय कारीगरों और मार्गदर्शकों को जोड़ने वाला कौशल मानचित्र",
    fallbackCategory: "Speaking",
  },
  "tech-interactive-story-game": {
    src: "/images/activities/tech-interactive-story-game.svg",
    altEn: "Mobile browser showing an interactive branching choice story",
    altHi: "फ़ोन ब्राउज़र पर विकल्पों वाली इंटरैक्टिव कहानी",
    fallbackCategory: "Coding",
  },
  "repair-bicycle-safety-check": {
    src: "/images/activities/repair-bicycle-safety-check.svg",
    altEn: "Bicycle safety check with tire, brake, and chain inspection",
    altHi: "साइकिल के टायर, ब्रेक और चेन की सुरक्षा जांच",
    fallbackCategory: "Repair",
  },
  "drawing-ai-digital-art": {
    src: "/images/activities/drawing-ai-digital-art.svg",
    altEn: "Bold ink sketch on paper beside a digital illustration",
    altHi: "कागज़ पर बने चित्र के साथ डिजिटल कला",
    fallbackCategory: "Drawing",
  },
}

export function getActivityVisual(
  idea: Pick<Idea, "id" | "title" | "eyebrow">,
  lang: "en" | "hi" = "en",
): { src: string | null; alt: string; fallbackCategory: string } {
  const mapped = ACTIVITY_IMAGE_MAP[idea.id]
  if (mapped) {
    return {
      src: mapped.src,
      alt: lang === "hi" ? mapped.altHi : mapped.altEn,
      fallbackCategory: mapped.fallbackCategory,
    }
  }
  return {
    src: null,
    alt: idea.title,
    fallbackCategory: idea.eyebrow || "Explore",
  }
}
