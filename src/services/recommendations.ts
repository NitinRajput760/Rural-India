import type {
  Idea,
  UserRecommendationProfile,
  MatchedActivity,
  CategorizedRecommendations,
  ActivityFilters,
  MatchCategory,
  ActivityAdaptation,
} from "@/types"

/**
 * Generates a high-synergy, practical adaptation when an activity matches a subset
 * of the user's selected interests.
 *
 * Strict quality conditions (Phases 1 & 2):
 * 1. Must connect the missing interest directly to the existing project's final outcome.
 * 2. Must have a clear, practical result (e.g. visual chord cards alongside digital tracker).
 * 3. Uses realistic household materials and tools.
 * 4. Fits in available time (+5–10 min).
 * 5. Must NOT introduce an unrelated second activity (no random snacks, jumping jacks, or fake joints).
 * 6. If no high-synergy connection exists, returns NULL honestly rather than inventing one.
 */
export function generateActivityAdaptation(
  idea: Idea,
  missingInterest: string,
): ActivityAdaptation | null {
  const mLower = missingInterest.toLowerCase()
  const cat = (idea.category || "").toLowerCase()
  const eyebrow = (idea.eyebrow || "").toLowerCase()
  const title = (idea.title || "").toLowerCase()
  const text = `${cat} ${eyebrow} ${title}`

  // 1. Missing interest: Drawing / Visual Art
  if (mLower.includes("draw") || mLower.includes("art")) {
    if (
      text.includes("music") ||
      text.includes("guitar") ||
      text.includes("sound") ||
      text.includes("song")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Design illustrated chord & rhythm cards",
        suggestionText:
          "Draw color-coded chord fingerings or rhythm pattern icons on scrap cardboard cards to keep by your practice area alongside the digital/audio tool.",
        requiredMaterials: "Scrap paper or card, pencil or pen",
        estimatedTime: "+5–10 min",
      }
    }
    if (
      text.includes("grow") ||
      text.includes("plant") ||
      text.includes("garden") ||
      text.includes("botany")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Sketch a botanical growth tracker",
        suggestionText:
          "Draw daily leaf profiles and seedling millimeter measurements on scrap cardboard to track plant progress visually.",
        requiredMaterials: "Paper sheet or notebook, pencil",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("servo") ||
      text.includes("gripper") ||
      text.includes("engineer") ||
      text.includes("hydraulic") ||
      text.includes("robot")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Draw a scale mechanism template",
        suggestionText:
          "Sketch full-scale cardboard linkage outlines with pivot points on paper before making cuts.",
        requiredMaterials: "Notepad or scrap paper, ruler, pencil",
        estimatedTime: "+5–10 min",
      }
    }
    if (
      text.includes("cook") ||
      text.includes("food") ||
      text.includes("recipe") ||
      text.includes("culinary")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Draw an illustrated step-by-step recipe card",
        suggestionText:
          "Draw simple icons for measurements and knife cuts on an index card for quick kitchen reference.",
        requiredMaterials: "Index card or scrap paper, colored pens",
        estimatedTime: "+5–10 min",
      }
    }
    if (
      text.includes("story") ||
      text.includes("writing") ||
      text.includes("culture") ||
      text.includes("communication")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Illustrate a story scene or character card",
        suggestionText:
          "Sketch the central character or a visual setting map on folded paper to bring your narrative to life.",
        requiredMaterials: "Scrap paper, pen or pencil",
        estimatedTime: "+5–10 min",
      }
    }
    if (
      text.includes("repair") ||
      text.includes("tool") ||
      text.includes("sharpen")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Sketch an exploded parts and wear diagram",
        suggestionText:
          "Draw a sketch showing where pivot rust or blade nicks are located before cleaning and reassembly.",
        requiredMaterials: "Scrap paper, pencil",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // 2. Missing interest: Technology / Digital
  if (mLower.includes("tech") || mLower.includes("code")) {
    if (
      text.includes("music") ||
      text.includes("guitar") ||
      text.includes("sound") ||
      text.includes("recording")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Check pitch and timing with a free web tuner",
        suggestionText:
          "Open a free browser metronome or chromatic tuner web app on your phone to calibrate your instrument timing.",
        requiredMaterials: "Phone web browser",
        estimatedTime: "+3–5 min",
      }
    }
    if (
      text.includes("story") ||
      text.includes("elder") ||
      text.includes("spoken") ||
      text.includes("memory") ||
      text.includes("culture")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Capture an archival voice recording",
        suggestionText:
          "Place your smartphone voice recorder on a soft cloth 30 cm away to record clean, high-fidelity audio of the spoken conversation.",
        requiredMaterials: "Smartphone voice recorder app",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("grow") ||
      text.includes("plant") ||
      text.includes("garden") ||
      text.includes("drip")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Set up daily timelapse photo angles",
        suggestionText:
          "Mark a fixed phone camera spot to take one photo at 9:00 AM daily to build a digital plant growth sequence.",
        requiredMaterials: "Phone camera",
        estimatedTime: "+2 min daily",
      }
    }
    if (
      text.includes("draw") ||
      text.includes("paint") ||
      text.includes("art") ||
      text.includes("animation")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Digitize and adjust lighting on phone",
        suggestionText:
          "Photograph your finished drawing under balanced daylight and use phone contrast controls to create a clean portfolio image.",
        requiredMaterials: "Phone camera with daylight",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("sport") ||
      text.includes("movement") ||
      text.includes("dance")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Record a slow-motion technique clip",
        suggestionText:
          "Have a friend record a 5-second slow-motion video of your drill to review footwork and posture.",
        requiredMaterials: "Phone camera with slow-mo",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // 3. Missing interest: Singing & Music / Audio
  if (mLower.includes("music") || mLower.includes("sing")) {
    if (
      text.includes("code") ||
      text.includes("tech") ||
      text.includes("web") ||
      text.includes("software")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Add web audio confirmation chimes",
        suggestionText:
          "Synthesize or record a simple 3-note audio confirmation chime for completed steps in your web tool.",
        requiredMaterials: "Web audio API or recorded voice chime",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("movement") ||
      text.includes("sport") ||
      text.includes("dance")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Set a 120-BPM rhythmic cadence",
        suggestionText:
          "Use a 120-BPM clapping or vocal beat count to synchronize timing during your movement and agility drills.",
        requiredMaterials: "Hand clapping or phone metronome",
        estimatedTime: "+3 min",
      }
    }
    if (
      text.includes("story") ||
      text.includes("culture") ||
      text.includes("elder")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Record an accompanying traditional folk verse",
        suggestionText:
          "Ask for and record a short traditional song, lullaby, or couplet connected to the oral history memory.",
        requiredMaterials: "Voice recorder app or singing voice",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // 4. Missing interest: Making things / Craft
  if (mLower.includes("mak") || mLower.includes("craft")) {
    if (
      text.includes("grow") ||
      text.includes("plant") ||
      text.includes("garden")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Craft a natural twine plant hanger or trellis",
        suggestionText:
          "Knot scrap cotton twine or jute into a macrame plant cradle or tie dry bamboo skewers into a climbing support.",
        requiredMaterials: "Scrap twine, scissors, dry twigs",
        estimatedTime: "+10 min",
      }
    }
    if (
      text.includes("music") ||
      text.includes("guitar") ||
      text.includes("sound")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Craft a recycled plectrum and acoustic amplifier",
        suggestionText:
          "Cut a teardrop guitar pick from an expired plastic card and fold a cardboard cone to amplify your phone speaker.",
        requiredMaterials: "Old plastic card, cardboard cone, scissors",
        estimatedTime: "+5–10 min",
      }
    }
    if (
      text.includes("draw") ||
      text.includes("paint") ||
      text.includes("art")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Make a cardboard perspective viewfinder",
        suggestionText:
          "Cut a 3x2 inch window into scrap cardboard to frame real-life subjects and improve drawing proportions.",
        requiredMaterials: "Scrap cardboard, ruler, scissors",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("code") ||
      text.includes("web") ||
      text.includes("screen")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Fold a sturdy cardboard phone stand",
        suggestionText:
          "Crease a cereal box strip into an angled easel stand so your phone stays upright at eye level while coding.",
        requiredMaterials: "Clean food box carton, ruler",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // 5. Missing interest: Cooking / Food
  if (mLower.includes("cook")) {
    if (
      text.includes("grow") ||
      text.includes("plant") ||
      text.includes("garden") ||
      text.includes("herb")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Plan a fresh harvest culinary pairing",
        suggestionText:
          "Plan a simple home recipe (fresh herbal tea infusion or vegetable seasoning) using the herbs or microgreens you are growing.",
        requiredMaterials: "Kitchen cup, warm water, fresh herb sprig",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("paint") ||
      text.includes("pigment") ||
      text.includes("dye") ||
      text.includes("nature")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Formulate edible kitchen spice paints",
        suggestionText:
          "Blend a pinch of cooking turmeric, beetroot peel water, or coffee grounds with a drop of warm water to test non-toxic edible paints.",
        requiredMaterials:
          "Pinch of turmeric or coffee grounds, 2 bottle caps, water",
        estimatedTime: "+5 min",
      }
    }
    // Strictly reject unrelated pairings (e.g. no snacks for robotics or sports)
    return null
  }

  // 6. Missing interest: Repairing Things
  if (mLower.includes("repair")) {
    if (
      text.includes("servo") ||
      text.includes("gripper") ||
      text.includes("arm") ||
      text.includes("cardboard") ||
      text.includes("linkage")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Build with modular, repairable joints",
        suggestionText:
          "Fasten linkages with removable cotter pins or reusable twine ties so worn cardboard pieces can be replaced easily without remaking the whole arm.",
        requiredMaterials: "Paperclips or twine, scissors",
        estimatedTime: "+5 min",
      }
    }
    if (
      text.includes("grow") ||
      text.includes("plant") ||
      text.includes("garden")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Restore an upcycled metal spoon into a trowel",
        suggestionText:
          "Scrub rust from an old bent kitchen spoon using abrasive cloth and smooth the edges to serve as a durable planting trowel.",
        requiredMaterials: "Old scrap metal spoon, cloth, drop of oil",
        estimatedTime: "+10 min",
      }
    }
    // Strictly reject unrelated repair pairings (e.g. no repair joints on stories or music)
    return null
  }

  // 7. Missing interest: Farming & Gardening
  if (mLower.includes("farm") || mLower.includes("garden")) {
    if (
      text.includes("art") ||
      text.includes("craft") ||
      text.includes("paint") ||
      text.includes("natural")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Collect botanical leaf vein impressions",
        suggestionText:
          "Place fallen leaves with prominent veins under your drawing paper and rub lightly with a soft pencil to capture natural leaf geometry.",
        requiredMaterials: "Fallen outdoor leaves, paper, soft pencil",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // 8. Missing interest: Sports & Movement
  if (mLower.includes("sport") || mLower.includes("movement")) {
    if (
      text.includes("music") ||
      text.includes("audio") ||
      text.includes("rhythm") ||
      text.includes("song")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Practice body percussion polyrhythms",
        suggestionText:
          "Add synchronized foot stomps and thigh slaps to internalize rhythmic tempos physically before playing.",
        requiredMaterials: "Standing space, hands and feet",
        estimatedTime: "+5 min",
      }
    }
    // Strictly reject agility jumping jacks during container gardening, coding, or repair
    return null
  }

  // 9. Missing interest: Helping Others
  if (mLower.includes("help") || mLower.includes("teach")) {
    if (
      text.includes("plant") ||
      text.includes("record") ||
      text.includes("card") ||
      text.includes("story") ||
      text.includes("craft")
    ) {
      return {
        missingInterest,
        suggestionTitle: "Prepare a 2-minute hands-on peer demo",
        suggestionText:
          "Show a sibling, friend, or neighbor what you made and teach them the single most useful step so they can try it too.",
        requiredMaterials: "Completed project artifact",
        estimatedTime: "+5 min",
      }
    }
    return null
  }

  // Reject all other arbitrary combinations
  return null
}

/**
 * Robust domain matching with word-boundary checks to prevent false substring collisions
 * (e.g., "repairing" containing "ai", or "training" containing "ai").
 */
function matchesDomain(userInterest: string, idea: Idea): boolean {
  const u = userInterest.toLowerCase().trim()
  const textToSearch = [
    ...(idea.interests || []),
    idea.eyebrow || "",
    idea.category || "",
    idea.title || "",
    ...(idea.skills || []),
  ]
    .join(" ")
    .toLowerCase()

  const wordsInTarget = textToSearch.split(/[\s+,/–—\-_.:;()]+/)
  const hasWord = (w: string) => wordsInTarget.includes(w)
  const hasSubstring = (s: string) => textToSearch.includes(s)

  // Direct exact/phrase check
  if (hasSubstring(u)) return true

  // Technology: tech, code, coding, robot, ai, digital, software, web, hardware
  if (u.includes("tech") || u === "coding") {
    if (
      hasWord("ai") ||
      hasWord("code") ||
      hasWord("coding") ||
      hasWord("tech") ||
      hasWord("robot") ||
      hasWord("software") ||
      hasWord("web") ||
      hasWord("digital") ||
      hasWord("hardware") ||
      hasWord("circuit") ||
      hasSubstring("technology") ||
      hasSubstring("botany & code") ||
      hasSubstring("music & tech") ||
      hasSubstring("music & code") ||
      hasSubstring("data & code") ||
      hasSubstring("edtech") ||
      hasSubstring("embedded tech") ||
      hasSubstring("wearable tech") ||
      hasSubstring("tech & sound")
    ) {
      return true
    }
  }

  // Singing & music: music, sing, singing, guitar, audio, sound, rhythm, vocal, beat
  if (u.includes("music") || u.includes("sing")) {
    if (
      hasWord("music") ||
      hasWord("sing") ||
      hasWord("singing") ||
      hasWord("guitar") ||
      hasWord("audio") ||
      hasWord("sound") ||
      hasWord("rhythm") ||
      hasWord("vocal") ||
      hasWord("beat") ||
      hasWord("chords") ||
      hasWord("acoustic") ||
      hasWord("percussion") ||
      hasSubstring("music & tech") ||
      hasSubstring("music & ai") ||
      hasSubstring("music & production") ||
      hasSubstring("tech & sound")
    ) {
      return true
    }
  }

  // Farming & gardening: garden, gardening, farm, farming, plant, plants, grow, growing, soil, botany
  if (u.includes("farm") || u.includes("garden")) {
    if (
      hasWord("garden") ||
      hasWord("gardening") ||
      hasWord("plant") ||
      hasWord("plants") ||
      hasWord("grow") ||
      hasWord("growing") ||
      hasWord("soil") ||
      hasWord("botany") ||
      idea.category === "growing" ||
      hasSubstring("botany & code") ||
      hasSubstring("growing & craft")
    ) {
      return true
    }
  }

  // Repairing things: strictly fixing, tool maintenance, sharpening, restoration (NOT software tools)
  if (u.includes("repair")) {
    if (
      hasWord("repair") ||
      hasWord("repairing") ||
      hasWord("sharpen") ||
      hasWord("sharpening") ||
      hasWord("fix") ||
      hasWord("fixing") ||
      hasWord("maintenance") ||
      hasWord("troubleshoot") ||
      hasWord("continuity") ||
      idea.category === "repair" ||
      hasSubstring("repair & making")
    ) {
      return true
    }
  }

  // Making things: craft, crafting, make, making, build, building, cardboard, origami, woodwork, construction
  if (u.includes("mak") || u.includes("craft")) {
    if (
      hasWord("craft") ||
      hasWord("crafting") ||
      hasWord("make") ||
      hasWord("making") ||
      hasWord("build") ||
      hasWord("building") ||
      hasWord("cardboard") ||
      hasWord("origami") ||
      hasWord("wood") ||
      hasWord("gripper") ||
      hasWord("mechanical") ||
      hasWord("servo") ||
      hasSubstring("growing & craft") ||
      hasSubstring("repair & making") ||
      hasSubstring("publishing & craft") ||
      hasSubstring("instrument craft") ||
      hasSubstring("wearable tech")
    ) {
      return true
    }
  }

  // Drawing: draw, drawing, sketch, sketching, paint, painting, art, arts, visual art, illustration, flipbook
  if (u.includes("draw") || u.includes("art")) {
    if (
      hasWord("draw") ||
      hasWord("drawing") ||
      hasWord("sketch") ||
      hasWord("sketching") ||
      hasWord("paint") ||
      hasWord("painting") ||
      hasWord("art") ||
      hasWord("arts") ||
      hasWord("illustration") ||
      hasWord("flipbook") ||
      hasWord("icon") ||
      hasSubstring("animation & art") ||
      hasSubstring("digital arts & ai") ||
      hasSubstring("ui & ai design")
    ) {
      return true
    }
  }

  // Cooking: cook, cooking, food, recipe, recipes, culinary, bake, baking, kitchen
  if (u.includes("cook")) {
    if (
      hasWord("cook") ||
      hasWord("cooking") ||
      hasWord("food") ||
      hasWord("recipe") ||
      hasWord("recipes") ||
      hasWord("culinary") ||
      hasWord("kitchen") ||
      hasWord("preservation") ||
      hasSubstring("creative & food") ||
      hasSubstring("culinary media") ||
      hasSubstring("culinary science")
    ) {
      return true
    }
  }

  // Sports: sport, sports, movement, athletic, fitness, exercise, agility, volleyball
  if (u.includes("sport") || u.includes("movement")) {
    if (
      hasWord("sport") ||
      hasWord("sports") ||
      hasWord("movement") ||
      hasWord("agility") ||
      hasWord("volleyball") ||
      hasWord("fitness") ||
      idea.category === "movement" ||
      hasSubstring("sports & movement")
    ) {
      return true
    }
  }

  // Helping others: help, helping, teach, teaching, community, culture, mentor
  if (u.includes("help") || u.includes("teach")) {
    if (
      hasWord("teach") ||
      hasWord("teaching") ||
      hasWord("community") ||
      hasWord("help") ||
      hasWord("helping") ||
      hasWord("culture") ||
      hasWord("education") ||
      hasWord("mentor") ||
      hasSubstring("communication & culture") ||
      hasSubstring("educational media")
    ) {
      return true
    }
  }

  // Business and entrepreneurship: business, product, pricing, budget, flyer, customer, local market
  if (u.includes("business") || u.includes("entrepreneur")) {
    if (
      hasWord("business") ||
      hasWord("entrepreneurship") ||
      hasWord("product") ||
      hasWord("pricing") ||
      hasWord("budget") ||
      hasWord("flyer") ||
      hasWord("packaging") ||
      hasWord("customer") ||
      hasSubstring("business")
    ) {
      return true
    }
  }

  return false
}

/**
 * Scores an activity against the user's profile and returns a transparent, grounded matching rationale.
 */
export function scoreAndMatchActivity(
  idea: Idea,
  profile: UserRecommendationProfile,
): MatchedActivity {
  let score = 10 // base baseline
  const reasons: string[] = []

  const userInterests = [
    ...(profile.interests || []),
    ...(profile.customInterests || []),
  ]

  // Track distinct user selected interests combined by this idea
  const combinedUserInterests: string[] = []

  // Check matching against canonical domains with boundary-aware token matching
  for (const userInterest of userInterests) {
    if (matchesDomain(userInterest, idea)) {
      if (!combinedUserInterests.includes(userInterest)) {
        combinedUserInterests.push(userInterest)
      }
    }
  }

  // Multi-interest synergy scoring:
  // 1 match = +20, 2 matches = +55, 3+ matches = +90
  const matchCount = combinedUserInterests.length
  if (matchCount === 1) {
    score += 20
  } else if (matchCount === 2) {
    score += 55 // Significant combination synergy bonus
  } else if (matchCount >= 3) {
    score += 90 // Triple-interest combination bonus
  }

  // Cross-domain multi-skill eyebrow bonus
  if (matchCount >= 2 && idea.eyebrow.includes("+")) {
    score += 10
  }

  // Match skills / abilities
  const matchedSkills: string[] = []
  const userAbilitiesLower = (profile.abilities || []).map((a) =>
    a.toLowerCase(),
  )
  if (idea.skills && idea.skills.length > 0) {
    for (const skill of idea.skills) {
      if (
        userAbilitiesLower.some(
          (ua) =>
            ua.includes(skill.toLowerCase()) ||
            skill.toLowerCase().includes(ua),
        )
      ) {
        matchedSkills.push(skill)
      }
    }
    if (matchedSkills.length === 1) score += 10
    else if (matchedSkills.length >= 2) score += 22
  }

  // Constraint matching: Time
  const userTime = (profile.situation.time || "").toLowerCase()
  if (userTime) {
    if (userTime.includes("15") || userTime.includes("30")) {
      if (
        idea.time.includes("10") ||
        idea.time.includes("20") ||
        idea.time.includes("30")
      ) {
        score += 10
        reasons.push("fits your 15–30 min timeframe")
      } else {
        score -= 6
      }
    } else if (userTime.includes("hour")) {
      if (!idea.time.includes("days") && !idea.time.includes("hours")) {
        score += 8
        reasons.push("takes under 1 hour")
      }
    }
  }

  // Constraint matching: Tools & Materials
  const userTools = (profile.situation.tools || "").toLowerCase()
  if (userTools) {
    if (userTools.includes("none") && idea.materialsCategory === "None") {
      score += 10
      reasons.push("requires no tools")
    } else if (
      userTools.includes("basic") &&
      (idea.materialsCategory === "Basic home items" ||
        idea.materialsCategory === "None")
    ) {
      score += 6
      reasons.push("uses common items already at home")
    }
  }

  // Constraint matching: Internet
  const userInternet = (profile.situation.internet || "").toLowerCase()
  if (userInternet.includes("no") && !idea.internetRequired) {
    score += 5
    reasons.push("works 100% offline")
  }

  // Constraint matching: Location
  const userPlace = (profile.situation.place || "").toLowerCase()
  if (userPlace.includes("home") && idea.place.toLowerCase().includes("home")) {
    score += 5
    reasons.push("can be tried right at home")
  }

  // Determine truthful match category
  let matchCategory: MatchCategory
  let matchCategoryLabel: string

  const totalUserInterests = userInterests.length
  if (totalUserInterests >= 2) {
    if (matchCount >= totalUserInterests) {
      matchCategory = "ALL_INTERESTS"
      matchCategoryLabel = "Combines all selected interests"
    } else if (matchCount >= 2) {
      matchCategory = "TWO_INTERESTS"
      matchCategoryLabel = "Combines two selected interests"
    } else if (matchCount === 1) {
      matchCategory = "ONE_INTEREST"
      matchCategoryLabel = "Matches one selected interest"
    } else {
      matchCategory = "RESOURCE_FIT"
      matchCategoryLabel = "Matches your timeframe & tools"
    }
  } else if (totalUserInterests === 1) {
    if (matchCount === 1) {
      matchCategory = "ALL_INTERESTS"
      matchCategoryLabel = "Combines all selected interests"
    } else {
      matchCategory = "RESOURCE_FIT"
      matchCategoryLabel = "Matches your timeframe & tools"
    }
  } else {
    matchCategory = "RESOURCE_FIT"
    matchCategoryLabel = "Matches your timeframe & tools"
  }

  // Generate practical adaptation if partial match
  let adaptationOption: ActivityAdaptation | null = null
  if (matchCategory !== "ALL_INTERESTS" && totalUserInterests > matchCount) {
    const missing = userInterests.filter(
      (ui) => !combinedUserInterests.includes(ui),
    )
    if (missing.length > 0) {
      adaptationOption = generateActivityAdaptation(idea, missing[0])
    }
  }

  // Build transparent, human-readable match reason displaying which interests are combined
  let matchReason: string
  if (combinedUserInterests.length >= 2) {
    matchReason = `Combines your selected interests in ${combinedUserInterests.join(" + ")}${
      reasons.length > 0 ? ` and ${reasons[0]}` : ""
    }.`
  } else if (combinedUserInterests.length === 1) {
    matchReason = `Matches your interest in ${combinedUserInterests[0]}${
      matchedSkills.length > 0
        ? ` and uses your skill in ${matchedSkills[0]}`
        : reasons.length > 0
          ? ` and ${reasons[0]}`
          : ""
    }.`
  } else if (matchedSkills.length > 0) {
    matchReason = `Builds on your ability in ${matchedSkills[0]}${
      reasons.length > 0 ? ` and ${reasons[0]}` : ""
    }.`
  } else if (reasons.length > 0) {
    matchReason = `Suggested because it ${reasons.slice(0, 2).join(" and ")}.`
  } else {
    matchReason = "Beginner-friendly starter activity using everyday items."
  }

  return {
    idea,
    score,
    matchReason,
    matchedInterests: combinedUserInterests,
    matchedSkills,
    combinedUserInterests,
    matchCategory,
    matchCategoryLabel,
    adaptationOption,
    isRuleBased: true,
  }
}

/**
 * Organizes activities into 4 distinct, non-overlapping categories for the user.
 * Guarantees NO duplicate activities across categories.
 */
export function getCategorizedRecommendations(
  ideas: Idea[],
  profile: UserRecommendationProfile,
): CategorizedRecommendations {
  const scored = ideas.map((idea) => scoreAndMatchActivity(idea, profile))
  const usedIdeaIds = new Set<string>()

  // 1. Recommended For You: Highest scoring matches
  const sortedByScore = [...scored].sort((a, b) => b.score - a.score)
  const recommendedForYou: MatchedActivity[] = []

  for (const item of sortedByScore) {
    if (recommendedForYou.length >= 2) break
    recommendedForYou.push(item)
    usedIdeaIds.add(item.idea.id)
  }

  // 2. Explore Your Interests: Matches selected interests (excluding already shown)
  const exploreInterests: MatchedActivity[] = []
  for (const item of sortedByScore) {
    if (usedIdeaIds.has(item.idea.id)) continue
    if (item.matchedInterests.length > 0) {
      exploreInterests.push(item)
      usedIdeaIds.add(item.idea.id)
      if (exploreInterests.length >= 2) break
    }
  }

  // 3. Combine Your Interests: Cross-disciplinary combinations (eyebrow has '+')
  const combineInterests: MatchedActivity[] = []
  for (const item of sortedByScore) {
    if (usedIdeaIds.has(item.idea.id)) continue
    if (item.idea.eyebrow.includes("+")) {
      combineInterests.push(item)
      usedIdeaIds.add(item.idea.id)
      if (combineInterests.length >= 2) break
    }
  }

  // 4. Try Something New: Broadening horizons (ideas in areas not currently chosen)
  const trySomethingNew: MatchedActivity[] = []
  for (const item of sortedByScore) {
    if (usedIdeaIds.has(item.idea.id)) continue
    trySomethingNew.push({
      ...item,
      matchReason: `Try something new: Explore ${item.idea.eyebrow.toLowerCase()} with no prior experience needed.`,
    })
    usedIdeaIds.add(item.idea.id)
    if (trySomethingNew.length >= 2) break
  }

  // Edge Case: If catalogue had unassigned items and any section was starved, distribute cleanly
  if (recommendedForYou.length === 0 && sortedByScore.length > 0) {
    recommendedForYou.push(sortedByScore[0])
    usedIdeaIds.add(sortedByScore[0].idea.id)
  }

  return {
    recommendedForYou,
    exploreInterests,
    combineInterests,
    trySomethingNew,
  }
}

/**
 * Filter activities by multiple independent criteria (time, budget, tools, category, difficulty, search).
 */
export function filterActivities(
  ideas: Idea[],
  filters: ActivityFilters,
): Idea[] {
  return ideas.filter((idea) => {
    // Search query matching
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase()
      const matchesSearch =
        idea.title.toLowerCase().includes(q) ||
        idea.description.toLowerCase().includes(q) ||
        idea.eyebrow.toLowerCase().includes(q) ||
        idea.needs.some((need) => need.toLowerCase().includes(q)) ||
        (idea.skills && idea.skills.some((s) => s.toLowerCase().includes(q))) ||
        (idea.learning && idea.learning.toLowerCase().includes(q))

      if (!matchesSearch) return false
    }

    // Time filter
    if (filters.time && filters.time !== "All") {
      if (filters.time === "15–30 min") {
        if (
          !idea.time.includes("10") &&
          !idea.time.includes("20") &&
          !idea.time.includes("30")
        ) {
          return false
        }
      } else if (
        filters.time === "Under 1 hour" ||
        filters.time === "Under 1 hr"
      ) {
        if (
          idea.time.includes("hours") ||
          idea.time.includes("days") ||
          idea.time.includes("2+")
        ) {
          return false
        }
      } else if (filters.time === "2+ hrs" || filters.time === "A few hours") {
        if (
          !idea.time.includes("hours") &&
          !idea.time.includes("days") &&
          !idea.time.includes("2+")
        ) {
          return false
        }
      }
    }

    // Materials / Tools filter
    if (filters.tools && filters.tools !== "All") {
      if (filters.tools === "Basic home items") {
        if (
          idea.materialsCategory !== "Basic home items" &&
          idea.materialsCategory !== "None"
        ) {
          return false
        }
      } else if (filters.tools === "Paper & stationery") {
        if (idea.materialsCategory !== "Paper & stationery") return false
      }
    }

    // Category filter
    if (filters.category && filters.category !== "All") {
      if (
        idea.category?.toLowerCase() !== filters.category.toLowerCase() &&
        !idea.eyebrow.toLowerCase().includes(filters.category.toLowerCase())
      ) {
        return false
      }
    }

    // Difficulty filter
    if (filters.difficulty && filters.difficulty !== "All") {
      if (
        (idea.difficulty || "Beginner").toLowerCase() !==
        filters.difficulty.toLowerCase()
      ) {
        return false
      }
    }

    return true
  })
}
