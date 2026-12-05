import { ideas } from "@/data/ideas"
import type {
  Idea,
  UserProject,
  AssistantContext,
  InterpretedIntentResult,
  ExtractedConstraints,
} from "@/types"
import {
  detectLanguage,
  detectScript,
  normalizeQuery,
  getLocalizedDirectAnswer,
  getLocalizedClarification,
} from "./language"

/**
 * Extracts constraints (time, budget, tools, internet, place) from raw or normalized text.
 */
export function extractConstraints(query: string): ExtractedConstraints {
  const q = normalizeQuery(query)
  const constraints: ExtractedConstraints = {}

  // Time extraction
  if (
    q.includes("15") ||
    q.includes("20") ||
    q.includes("30") ||
    q.includes("quick") ||
    q.includes("short") ||
    q.includes("fast") ||
    q.includes("minute") ||
    q.includes("chheti") ||
    q.includes("jaldi")
  ) {
    constraints.time = "15–30 min"
  } else if (q.includes("hour") || q.includes("ghanta")) {
    constraints.time = "Under 1 hour"
  }

  // Budget extraction
  if (
    q.includes("free") ||
    q.includes("zero") ||
    q.includes("no cost") ||
    q.includes("no money") ||
    q.includes("muft") ||
    q.includes("mufat")
  ) {
    constraints.budget = "Free only"
  } else if (q.includes("100") || q.includes("50") || q.includes("₹")) {
    constraints.budget = "Up to ₹100"
  }

  // Internet extraction
  if (
    q.includes("offline") ||
    q.includes("no internet") ||
    q.includes("without internet") ||
    q.includes("without net") ||
    q.includes("no wifi") ||
    q.includes("no data") ||
    q.includes("bina net")
  ) {
    constraints.internet = "offline"
  }

  // Place extraction
  if (
    q.includes("home") ||
    q.includes("inside") ||
    q.includes("house") ||
    q.includes("indoor") ||
    q.includes("ghar") ||
    q.includes("ghare")
  ) {
    constraints.place = "At home"
  }

  // Check if a specific known activity title or keywords are referenced
  for (const idea of ideas) {
    const idWords = idea.id.split("-")
    if (
      q.includes(idea.title.toLowerCase()) ||
      q.includes(idea.id) ||
      (idWords.length > 1 && idWords.every((w) => q.includes(w)))
    ) {
      constraints.targetActivityId = idea.id
      break
    }
  }

  return constraints
}

/**
 * Checks for explicit ambiguity rules.
 * Returns ambiguity reason if uncertain, or null if query is clear.
 */
function detectAmbiguity(
  rawQuery: string,
  normalized: string,
  context: AssistantContext,
  projects: Record<string, UserProject>,
): {
  isAmbiguous: boolean
  reason: string
  directAnswer: string
  prompt: string
} | null {
  const q = normalized

  // 1. Multi-Intent Collision: User mentions both Resuming an old project AND Finding a new short activity
  const hasResumeWord =
    q.includes("resume") ||
    q.includes("continue") ||
    q.includes("old project") ||
    q.includes("pichhla")
  const hasFindNewWord =
    (q.includes("find") || q.includes("try") || q.includes("start")) &&
    (q.includes("new") ||
      q.includes("another") ||
      q.includes("drawing") ||
      q.includes("activity") ||
      q.includes("kuch naya"))

  if (hasResumeWord && hasFindNewWord) {
    const activeTitle = context.activeProject?.title || "your active project"
    return {
      isAmbiguous: true,
      reason: "MULTI_INTENT_COLLISION_RESUME_OR_NEW",
      directAnswer: `You mentioned both your previous project and finding a new activity.`,
      prompt: `Would you like to resume "${activeTitle}" or explore a new activity from Discover?`,
    }
  }

  // 2. Ambiguous "Start my project" when user already has an active project
  if (
    (q === "start my project" ||
      q === "start project" ||
      q === "let's begin" ||
      q === "shuru karo") &&
    context.activeProject
  ) {
    return {
      isAmbiguous: true,
      reason: "AMBIGUOUS_START_VS_RESUME",
      directAnswer: `You already have an active project in progress: "${context.activeProject.title}".`,
      prompt:
        "Did you want to resume this active project, or pick a completely new one?",
    }
  }

  // 3. Contradictory Budget Constraints (e.g. "free" but mentions high budget like ₹500)
  if (
    (q.includes("free") || q.includes("zero")) &&
    (q.includes("500") || q.includes("1000") || q.includes("buy expensive"))
  ) {
    return {
      isAmbiguous: true,
      reason: "CONTRADICTORY_BUDGET",
      directAnswer:
        "Your request mentions both free activities and a higher budget amount.",
      prompt:
        "Would you prefer ₹0 zero-cost activities using scrap materials, or projects that allow small purchases?",
    }
  }

  // 4. Contradictory Time Constraints (e.g. 15-minute quick starter AND 3-4 hours)
  if (
    (q.includes("15") ||
      q.includes("quick") ||
      q.includes("short") ||
      q.includes("jaldi") ||
      q.includes("chheti")) &&
    (q.includes("3 hour") ||
      q.includes("4 hour") ||
      q.includes("all day") ||
      q.includes("long term") ||
      q.includes("several hours"))
  ) {
    return {
      isAmbiguous: true,
      reason: "CONTRADICTORY_TIME",
      directAnswer:
        "Your request mentions both a quick 15-minute idea and a multi-hour project.",
      prompt:
        "Would you prefer a 15–30 minute quick starter, or a longer multi-hour exploration?",
    }
  }

  // 5. Ambiguous "make it faster" (could mean 15-min short activity or 2-step simplified plan)
  if (q === "make it faster" || q === "make it quicker" || q === "jaldi karo") {
    if (context.activeProject) {
      return {
        isAmbiguous: true,
        reason: "AMBIGUOUS_FASTER_VS_SIMPLIFY",
        directAnswer: `You can either switch "${context.activeProject.title}" to the 2-step simplified plan, or find a separate 15-minute activity.`,
        prompt: "Which would you prefer to do?",
      }
    }
  }

  // 6. Minimal vague inputs (e.g. 1-word generic queries)
  const tokens = q.trim().split(/\s+/)
  if (
    tokens.length === 1 &&
    ["activity", "project", "craft", "help", "kam", "idea"].includes(tokens[0])
  ) {
    return {
      isAmbiguous: true,
      reason: "VAGUE_SINGLE_KEYWORD",
      directAnswer:
        "I can help you explore activities, but I need a little more detail.",
      prompt:
        "Are you looking for something to make at home, a quick 30-minute idea, or a zero-cost starter?",
    }
  }

  return null
}

/**
 * Interprets user request into a structured intent result with app action and grounded response.
 * Purely testable, separate from UI, with zero hallucination.
 */
export function interpretAssistantRequest(
  query: string,
  context: AssistantContext,
  catalogue: Idea[] = ideas,
  projects: Record<string, UserProject> = {},
): InterpretedIntentResult {
  const script = detectScript(query)
  const userLangPref = context.userProfile?.language
  const lang = detectLanguage(query, userLangPref)
  const normalized = normalizeQuery(query)
  const constraints = extractConstraints(query)

  const relevantUserContext = {
    currentScreen: context.currentScreen,
    hasActiveProject: Boolean(context.activeProject),
    activeProjectTitle: context.activeProject?.title,
    userInterests: context.userProfile?.interests || [],
    userAbilities: context.userProfile?.abilities || [],
  }

  // Check explicit ambiguity rules before proceeding
  const ambiguity = detectAmbiguity(query, normalized, context, projects)
  if (ambiguity) {
    const locClarification = getLocalizedClarification(
      ambiguity.reason,
      lang,
      script,
      {
        activeTitle: context.activeProject?.title || "",
      },
    )

    const directAnswer =
      locClarification?.directAnswer ||
      getLocalizedDirectAnswer("AMBIGUOUS", lang, script) ||
      ambiguity.directAnswer
    const nextActionPrompt = locClarification?.prompt || ambiguity.prompt

    return {
      intent: "AMBIGUOUS_REQUEST",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [],
      isAmbiguous: true,
      ambiguityReason: ambiguity.reason,
      requiresConfirmation: false,
      response: {
        directAnswer,
        nextActionPrompt,
      },
    }
  }

  const q = normalized

  // -------------------------------------------------------------
  // 0. STEP_HELP (Top Priority: Active Project & Step Troubleshooting)
  // Prioritise current activity, phase and step before any new recommendation.
  // -------------------------------------------------------------
  const actHelp = context.activityHelpContext
  const hasActiveProj = Boolean(context.activeProject)
  const isJourneyScreen =
    context.currentScreen?.includes("/journey/6") ||
    context.currentScreen?.includes("/journey/5") ||
    context.currentScreen?.includes("/journey/4")

  const mentionsStepConfusion =
    q.includes("this step") ||
    q.includes("don't understand") ||
    q.includes("do not understand") ||
    q.includes("dont understand") ||
    q.includes("confused") ||
    q.includes("stuck") ||
    q.includes("how do i do this") ||
    q.includes("how to do this") ||
    q.includes("what do i do") ||
    q.includes("what to do next") ||
    q.includes("explain this step") ||
    q.includes("samajh nahi") ||
    q.includes("samajh ni")

  const mentionsMissingMaterial =
    q.includes("don't have") ||
    q.includes("do not have") ||
    q.includes("dont have") ||
    q.includes("no material") ||
    q.includes("no tool") ||
    q.includes("missing") ||
    q.includes("without") ||
    q.includes("nahi hai") ||
    q.includes("koi nahi")

  const mentionsSubstitution =
    q.includes("can i use") ||
    q.includes("use instead") ||
    q.includes("substitute") ||
    q.includes("replace") ||
    q.includes("instead of") ||
    q.includes("chalega") ||
    q.includes("chal jauga")

  const mentionsWordMeaning =
    q.includes("what does this word mean") ||
    q.includes("what does this mean") ||
    q.includes("what does") ||
    q.includes("word mean") ||
    q.includes("meaning of") ||
    q.includes("kya matlab") ||
    q.includes("ki matlab")

  const isExplicitNewActivityQuery =
    (q.includes("recommend") ||
      q.includes("find ") ||
      q.includes("show me ") ||
      q.includes("search ") ||
      q.includes("other project") ||
      q.includes("another project") ||
      q.includes("different project") ||
      q.includes("new activity") ||
      q.includes("other activity")) &&
    !mentionsStepConfusion &&
    !mentionsMissingMaterial &&
    !mentionsSubstitution

  const isStepHelpQuery =
    mentionsStepConfusion ||
    mentionsMissingMaterial ||
    mentionsSubstitution ||
    mentionsWordMeaning ||
    isExplicitNewActivityQuery ||
    Boolean(actHelp)

  if ((actHelp || hasActiveProj || isJourneyScreen) && isStepHelpQuery) {
    // Resolve target idea and step
    const targetIdeaId =
      actHelp?.ideaId ||
      context.activeProject?.ideaId ||
      constraints.targetActivityId ||
      catalogue[0].id
    const targetIdea =
      catalogue.find((i) => i.id === targetIdeaId) || catalogue[0]
    const targetProject = projects[targetIdea.id]
    const activePlan =
      targetProject?.customPlan || targetIdea.steps || catalogue[0].steps || []

    const stepIdx =
      actHelp?.stepIndex !== undefined
        ? actHelp.stepIndex
        : targetProject
          ? targetProject.currentStep
          : 0
    const targetStep = activePlan[stepIdx] || activePlan[0]

    const stepNum = stepIdx + 1
    const stepTitle = actHelp?.stepTitle || targetStep?.title || "Current Step"
    const actTitle = actHelp?.activityTitle || targetIdea.title

    // 0. EMERGENCY PAUSE (Smoke, sparks, excessive heat, burning smell)
    const emergencyMatches = [
      "smoke",
      "spark",
      "burning",
      "burn",
      "overheating",
      "hot to touch",
      "smell burning",
      "melting",
      "dhuaan",
      "chhanak",
      "jala",
      "jal raha",
    ].filter((e) => q.includes(e))

    if (emergencyMatches.length > 0) {
      return {
        intent: "STEP_HELP",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: [targetIdea],
        requiresConfirmation: false,
        response: {
          directAnswer: `⚠️ STOP & PAUSE IMMEDIATELY: Disconnect the battery or power source right now! If wires or components feel hot, smoke, or spark, do NOT touch bare metal. Let it cool on a non-flammable surface. Do not proceed until you have an adult inspect the connection for a short circuit.`,
          whyItFits: "Immediate safety override.",
          whatIsNeeded: "Safe cool down, disconnect power source immediately.",
          nextActionPrompt:
            "Step away and ask an adult to help check the circuit before reconnecting anything.",
        },
      }
    }

    // 1. Dangerous Materials Check (No Safe Substitute: Mains 220V/110V, acids, fuel)
    const dangerousMatches = [
      "mains",
      "220v",
      "110v",
      "wall socket",
      "wall outlet",
      "electric socket",
      "acid",
      "petrol",
      "kerosene",
    ].filter((d) => q.includes(d))

    if (dangerousMatches.length > 0) {
      return {
        intent: "STEP_HELP",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: [targetIdea],
        requiresConfirmation: false,
        response: {
          directAnswer: `⚠️ Strict Safety Rule for "${actTitle}": There is NO safe home substitute for ${dangerousMatches.join(", ")}. Never connect any hands-on project to household wall sockets or AC mains electricity. Only use safe low-voltage dry cells (1.5V AA/AAA or 3V coin cells).`,
          whyItFits:
            "Your physical safety is our strict, non-negotiable priority.",
          whatIsNeeded:
            "Safe low-voltage dry cell battery (1.5V AA/AAA or 3V coin cell) or non-electrical hand tools.",
          nextActionPrompt:
            "Please ask an adult or mentor if you are ever unsure about electrical safety.",
        },
      }
    }

    // Inspect full activity and step context for task-specific adaptations
    const stepText = [
      stepTitle,
      targetStep?.title || "",
      targetStep?.action || "",
      targetStep?.materials || "",
      targetStep?.alternative || "",
      actTitle,
      targetIdea.title || "",
      targetIdea.category || "",
      targetIdea.eyebrow || "",
    ]
      .join(" ")
      .toLowerCase()

    // 2. Task-Specific Material / Tool Substitutions
    let taskSpecificAnswer: string | null = null

    // BATTERY / 9V VOLTAGE SAFETY
    if (
      q.includes("9v") ||
      q.includes("9 volt") ||
      (q.includes("battery") && (q.includes("safe") || q.includes("voltage")))
    ) {
      taskSpecificAnswer = `⚠️ Voltage Warning for Step ${stepNum} ("${stepTitle}"): A 9V battery is NOT automatically safe for small LEDs or delicate circuits. A standard LED operates at 2.0V–3.2V; connecting it directly to a 9V battery will blow out and destroy the LED instantly without a 220Ω–470Ω current-limiting resistor! Safe option: Use a 1.5V AA/AAA battery or a 3V CR2032 coin cell directly. Only use a 9V battery if you have a proper resistor wired in series.`
    }
    // NEEDLE / PIN / TOOTHPICK / PUNCTURE
    else if (
      q.includes("needle") ||
      q.includes("pin") ||
      q.includes("toothpick") ||
      q.includes("compass") ||
      q.includes("puncture")
    ) {
      const isSewingTask =
        stepText.includes("sew") ||
        stepText.includes("stitch") ||
        stepText.includes("sewing thread") ||
        stepText.includes("conductive thread") ||
        stepText.includes("armband") ||
        stepText.includes("fabric") ||
        stepText.includes("cloth")

      const isPokingTask =
        stepText.includes("cap") ||
        stepText.includes("bottle") ||
        stepText.includes("hole") ||
        stepText.includes("drainage") ||
        stepText.includes("puncture") ||
        stepText.includes("irrigation") ||
        stepText.includes("container")

      const isAcousticStylus =
        stepText.includes("groove") ||
        stepText.includes("cone") ||
        stepText.includes("vibrate")

      if (isSewingTask) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Safety pins, toothpicks, compass points, and paperclips CANNOT serve as universal substitutes for a sewing needle—they will snag, rip the cloth, and cannot pull thread smoothly. Safe alternative: Use fabric adhesive, double-sided cloth tape, or fold the strap and secure with safety pins facing inward with adult supervision. Or pause this step until you have a blunt sewing needle.`
      } else if (q.includes("toothpick")) {
        taskSpecificAnswer = `⚠️ Safety Warning for Step ${stepNum} ("${stepTitle}"): A wooden toothpick is NOT a safe substitute for puncturing plastic bottles or caps. Toothpicks snap easily under pressure, risking splintering and finger injury. Use a metal safety pin with adult help, and always place the cap flat on a firm wooden cutting board. Never hold the plastic in your palm.`
      } else if (isPokingTask) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": To poke a small hole in the plastic, you can safely use an unfolded paperclip or a metal safety pin with adult supervision. ⚠️ Safety Warning: A wooden toothpick is too soft and will snap in plastic. Never hold the plastic in your open palm. Place the cap flat against a firm wooden cutting board and press down.`
      } else if (isAcousticStylus) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": To pick up acoustic vibrations from the groove, you can safely use a sewing pin or a dried stiff cactus thorn taped firmly to the paper cone. Work slowly with adult care so you do not prick your fingers.`
      } else {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}"): For puncturing plastic, only use a metal pin pressed downward on a firm wooden board (never toothpicks, which snap, and never held in palm). For sewing cloth, safety pins and paperclips cannot substitute for a needle—pause or use fabric adhesive.`
      }
    }
    // GLUE / ADHESIVE
    else if (
      q.includes("glue") ||
      q.includes("tape") ||
      q.includes("paste") ||
      q.includes("stick") ||
      q.includes("notch")
    ) {
      const isCardboardCraft =
        q.includes("notch") ||
        q.includes("cardboard") ||
        stepText.includes("linkage") ||
        stepText.includes("servo arm") ||
        stepText.includes("gripper") ||
        (stepText.includes("cardboard") && !stepText.includes("circuit"))

      const isElectrical =
        !isCardboardCraft &&
        (stepText.includes("circuit") ||
          stepText.includes("conductive") ||
          stepText.includes("battery") ||
          stepText.includes("led") ||
          stepText.includes("coin cell"))

      if (isCardboardCraft) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": You can safely use homemade flour-water paste (2 spoons wheat flour + 1 spoon water mixed into a smooth paste; takes 15 min to dry). Alternative: Interlocking notch-and-slot cuts (cutting small 5mm matching slits into both pieces so they slide together and lock firmly with zero glue!). This makes your mechanism modular and reusable.`
      } else if (isElectrical) {
        taskSpecificAnswer = `For electrical Step ${stepNum} ("${stepTitle}") of "${actTitle}": Do NOT use flour paste, school PVA glue, or wet adhesive on wires or battery contacts, as moisture causes short circuits and stops current flow. Safe substitute: Fasten bare wire contacts tightly against the battery using a tight rubber band, a spring wooden clothespeg, or dry electrical insulation tape.`
      } else {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": You can substitute paper strips brushed with flour-and-water paste, cotton string ties, or interlocking notch folds.`
      }
    }
    // CARDBOARD / BOX
    else if (q.includes("cardboard") || q.includes("box")) {
      const isHeavyMechanism =
        stepText.includes("servo") ||
        stepText.includes("gripper") ||
        stepText.includes("hydraulic") ||
        stepText.includes("arm") ||
        stepText.includes("lever")

      if (isHeavyMechanism) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Thin cereal box card is too flexible for mechanical linkages and will bend under force. Safe substitute: Corrugated cardboard from shipping boxes or shoe boxes. If only cereal box card is available, glue two layers together first so the arm stays rigid.`
      } else {
        taskSpecificAnswer = `Yes! For Step ${stepNum} ("${stepTitle}"), clean cereal boxes, biscuit packaging, or the back cover of an old notebook work great as flat sturdy supports and fold cleanly along scored lines.`
      }
    }
    // SOIL / DIRT
    else if (q.includes("soil") || q.includes("dirt") || q.includes("mud")) {
      const isLongTermPlant =
        stepText.includes("grow") ||
        stepText.includes("plant") ||
        stepText.includes("garden") ||
        stepText.includes("pot")

      if (isLongTermPlant) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Outdoor backyard garden soil mixed with crushed dried leaves works great to keep soil aerated and prevent root rot. Note: Wet paper towels or cotton work for initial 3–5 day seed germination, but cannot support plant growth after roots develop because they lack nutrients and root support.`
      } else {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}"): Damp cotton wool or folded kitchen paper towels on a clean plate work great to sprout seeds.`
      }
    }
    // SHARPENING STONE / OIL / TOOL MAINTENANCE
    else if (
      q.includes("stone") ||
      q.includes("sharpen") ||
      q.includes("oil") ||
      q.includes("hone") ||
      q.includes("burr") ||
      q.includes("rust")
    ) {
      if (q.includes("sharpen") || q.includes("stone") || q.includes("hone")) {
        taskSpecificAnswer = `⚠️ Adult Supervision Required for "${actTitle}": Do NOT attempt freehand blade sharpening or aggressive grinding on your own. Beginner tool maintenance should focus on safe rust inspection, gentle cleaning with dry sand or cloth, and protective oiling. If a blade genuinely needs edge sharpening, have an experienced adult or blacksmith demonstrate on a proper whetstone.`
      } else {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Under adult guidance, 2–3 drops of vegetable cooking oil or mineral machine oil wiped on with a clean rag safely protects the cleaned metal from humidity and new rust.`
      }
    }
    // KNIFE / SCISSORS / CUTTING TOOL
    else if (
      q.includes("knife") ||
      q.includes("blade") ||
      q.includes("scissor") ||
      q.includes("cut with")
    ) {
      taskSpecificAnswer = `⚠️ Sharp Tool Safety for "${actTitle}": Never use exposed kitchen chef knives or razor blades for crafting. Safe alternatives: Use rounded-tip safety craft scissors, or score cardboard along a blunt metal ruler and fold-tear cleanly. If a heavy bottle or thick carton must be cut, ask an experienced adult to make the cut for you.`
    }
    // AUDIO / RECORDING / GUITAR PICK
    else if (
      q.includes("record") ||
      q.includes("mic") ||
      q.includes("pick") ||
      q.includes("plectrum")
    ) {
      if (q.includes("pick") || q.includes("plectrum")) {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": You can cut a teardrop-shaped pick from an expired plastic card or the flat lid of a yogurt container.`
      } else {
        taskSpecificAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": You do not need studio recording gear. The free voice recorder or memo app on any smartphone placed 30 cm away on a folded cloth works cleanly for two-track demos.`
      }
    }

    // 3. Word / Term Definition Glossary
    const TERM_GLOSSARY: Record<string, string> = {
      "friction-fit":
        "joining two pieces by pushing them tightly together so surface friction holds them, without needing glue or screws.",
      "friction fit":
        "joining two pieces by pushing them tightly together so surface friction holds them, without needing glue or screws.",
      aperture:
        "a small opening or puncture that lets water or light pass through at a slow, controlled rate.",
      drainage:
        "poking small holes at the bottom so excess water drains out and plant roots do not rot.",
      scoring:
        "lightly pressing a blunt edge or ruler into cardboard along a line so it folds cleanly without ripping.",
      germination:
        "when a seed wakes up from moisture and sends out its first tiny root and green shoot.",
      piezo:
        "a small flat buzzer disc that turns physical vibrations into electrical audio signals.",
      drip: "water dropping slowly one bead at a time instead of flowing in a stream.",
      conductive:
        "a material (like copper wire or metal thread) that allows electric current to flow through it easily.",
      fulcrum:
        "the pivot point around which a lever turns (like the screw in a pair of scissors).",
      linkage:
        "an assembly of rigid bars or cardboard strips connected by pivots to transmit motion.",
      honing:
        "polishing and refining a sharpened tool edge on a fine stone or leather to remove microscopic burrs.",
      bevel:
        "the angled sloping surface leading down to a tool's sharp cutting edge.",
      continuity:
        "an unbroken complete electrical pathway that allows current to flow in a circle from positive to negative.",
      strumming:
        "sweeping fingers or a pick across multiple strings in a rhythmic motion.",
      cadence:
        "a rhythmic flow or sequence of chords/movements that creates a feeling of tempo or resolution.",
    }

    const matchedTerms: string[] = []
    for (const [term, explanation] of Object.entries(TERM_GLOSSARY)) {
      if (q.includes(term) && !matchedTerms.some((t) => t.includes(term))) {
        matchedTerms.push(`"${term}" means ${explanation}`)
      }
    }
    const matchedTermExplanation =
      matchedTerms.length > 0 ? matchedTerms.join(" Also, ") : null

    // 4. Unrelated Question Detection
    const isUnrelatedToActiveStep =
      !mentionsStepConfusion &&
      !mentionsMissingMaterial &&
      !mentionsSubstitution &&
      !mentionsWordMeaning &&
      !taskSpecificAnswer &&
      !matchedTermExplanation &&
      !isExplicitNewActivityQuery &&
      (q.includes("tomato") ||
        q.includes("garden") ||
        q.includes("cook") ||
        q.includes("recipe") ||
        q.includes("cricket") ||
        q.includes("football") ||
        q.includes("song") ||
        q.includes("weather") ||
        q.includes("capital"))

    // 5. Unclear or Incomplete Question Detection
    const tokens = q.trim().split(/\s+/)
    const isUnclearOrIncomplete =
      tokens.length <= 2 &&
      [
        "material",
        "materials",
        "what",
        "how",
        "help",
        "next",
        "tool",
        "tools",
        "?",
      ].some((w) => q.includes(w)) &&
      !taskSpecificAnswer &&
      !matchedTermExplanation

    let directAnswer: string

    if (isExplicitNewActivityQuery) {
      directAnswer = `You are currently on Step ${stepNum} ("${stepTitle}") of "${actTitle}". If you'd like to switch activities (such as finding ${
        q.includes("music")
          ? "a music project"
          : q.includes("cook")
            ? "a cooking project"
            : "another project"
      }), you can pause your current progress here first so you never lose it.`
    } else if (isUnrelatedToActiveStep) {
      directAnswer = `You are currently on Step ${stepNum} ("${stepTitle}") of "${actTitle}". That question seems unrelated to what you are building right now. If you'd like to explore something else, you can pause this project, or we can focus on finishing this step first.`
    } else if (isUnclearOrIncomplete) {
      directAnswer = `I'm here to help with Step ${stepNum} ("${stepTitle}") of "${actTitle}". Are you missing a material, confused about the instruction, or ready to continue? Tell me what specific part you need help with.`
    } else if (taskSpecificAnswer) {
      directAnswer = taskSpecificAnswer
    } else if (matchedTermExplanation) {
      directAnswer = `In Step ${stepNum} ("${stepTitle}") of "${actTitle}": ${matchedTermExplanation}`
    } else if (mentionsWordMeaning) {
      directAnswer = `In Step ${stepNum} ("${stepTitle}"): ${targetStep?.action || "Follow the step instructions carefully"}. If any specific word is unfamiliar, tell me which one and I will explain it simply.`
    } else if (mentionsStepConfusion) {
      directAnswer = `Here is how to do Step ${stepNum} ("${stepTitle}") easily:\n1. Focus on: ${targetStep?.action || "preparing your materials on a flat surface"}.\n2. Alternative: ${targetStep?.alternative || "Take your time; try with scrap cardboard or paper first."}`
    } else {
      // General material or step assistance
      const stepAlt =
        targetStep?.alternative ||
        "clean plastic bottles, cardboard packaging, and scrap cloth"
      directAnswer = `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": If you are missing any material, you can use home alternatives like ${stepAlt}. All activities in CURIO are designed to work with everyday scrap items.`
    }

    return {
      intent: "STEP_HELP",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [targetIdea],
      suggestedAction: {
        id: `action_step_${targetIdea.id}_${stepIdx}`,
        label: `Continue Step ${stepNum}: "${stepTitle}"`,
        type: "RESUME_PROJECT",
        payload: {
          ideaId: targetIdea.id,
          stepIndex: stepIdx,
        },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer,
        whyItFits: `Grounds your question directly in Step ${stepNum} of "${actTitle}".`,
        whatIsNeeded: targetStep?.materials
          ? `Step materials: ${targetStep.materials}`
          : undefined,
        timeAndCost: targetStep?.time
          ? `Estimated step time: ${targetStep.time}`
          : undefined,
        nextActionPrompt:
          "Would you like more tips on this step, or are you ready to continue?",
      },
    }
  }

  // 1. RESTORE_ORIGINAL_PLAN (Section 2: Plan Preservation)
  if (
    q.includes("restore original") ||
    q.includes("restore plan") ||
    q.includes("full plan") ||
    q.includes("original plan") ||
    q.includes("bring back full") ||
    q.includes("unsimplify")
  ) {
    const targetIdeaId =
      constraints.targetActivityId ||
      context.activeProject?.ideaId ||
      catalogue[0].id
    const targetIdea =
      catalogue.find((i) => i.id === targetIdeaId) || catalogue[0]
    const activeProj = projects[targetIdea.id]

    const locAnswer =
      getLocalizedDirectAnswer("RESTORE_PLAN", lang, script, {
        title: targetIdea.title,
        steps: activeProj?.originalPlan?.length || 4,
      }) || `Restoring the full original plan for "${targetIdea.title}".`

    return {
      intent: "SIMPLIFY_ACTIVITY",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [targetIdea],
      suggestedAction: {
        id: `action_restore_${targetIdea.id}`,
        label: `Restore original full plan (${activeProj?.originalPlan?.length || 4} steps)`,
        type: "RESTORE_ORIGINAL_PLAN",
        payload: {
          ideaId: targetIdea.id,
          simplify: false,
        },
        requiresConfirmation: true,
        confirmationPrompt: `Restore the full original plan for "${targetIdea.title}"? This brings back all detailed steps.`,
      },
      requiresConfirmation: true,
      response: {
        directAnswer: locAnswer,
        whyItFits:
          "Restoring the original plan returns all detailed steps while keeping your customizations safe.",
        nextActionPrompt: "Would you like to restore the full plan?",
      },
    }
  }

  // 2. RESUME_PROJECT
  // Distinguish "start a new [activity]" vs "start my [activity]"
  const hasResumeSignal =
    q.includes("resume") ||
    q.includes("continue") ||
    q.includes("pick up") ||
    q.includes("my project") ||
    q.includes("where was i") ||
    q.includes("leave off") ||
    q.includes("left off") ||
    q.includes("reopen") ||
    ((q.includes("start my") ||
      q.includes("open my") ||
      q.includes("chalu karo")) &&
      Boolean(constraints.targetActivityId))

  const isExplicitlyNew =
    q.includes("new") ||
    q.includes("another") ||
    q.includes("naya") ||
    q.includes("nava") ||
    q.includes("start a new") ||
    q.includes("start an")

  if (hasResumeSignal && !isExplicitlyNew) {
    const targetProject =
      constraints.targetActivityId && projects[constraints.targetActivityId]
        ? projects[constraints.targetActivityId]
        : context.activeProject
          ? projects[context.activeProject.ideaId] || null
          : Object.values(projects).find(
              (p) => p.status === "in-progress" || p.status === "paused",
            ) || null

    if (targetProject) {
      const matchIdea = catalogue.find((i) => i.id === targetProject.ideaId)
      const stepNumber = targetProject.currentStep + 1
      const totalSteps = targetProject.totalSteps

      const locAnswer =
        getLocalizedDirectAnswer("RESUME_PROJECT", lang, script, {
          title: targetProject.title,
          step: stepNumber,
          total: totalSteps,
        }) ||
        `You are currently on Step ${stepNumber} of ${totalSteps} in "${targetProject.title}".`

      return {
        intent: "RESUME_PROJECT",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: matchIdea ? [matchIdea] : [],
        suggestedAction: {
          id: `action_resume_${targetProject.ideaId}`,
          label: `Resume "${targetProject.title}" (Step ${stepNumber} of ${totalSteps})`,
          type: "RESUME_PROJECT",
          payload: {
            ideaId: targetProject.ideaId,
            stepIndex: targetProject.currentStep,
          },
          requiresConfirmation: false,
        },
        requiresConfirmation: false,
        response: {
          directAnswer: locAnswer,
          whyItFits:
            "Picking up where you left off keeps your momentum without restarting.",
          timeAndCost: matchIdea
            ? `${matchIdea.time} • ${matchIdea.cost}`
            : undefined,
          nextActionPrompt:
            "Tap below to resume this project right at your active step.",
        },
      }
    } else {
      const locAnswer =
        getLocalizedDirectAnswer("NO_ACTIVE_PROJECT", lang, script) ||
        "You don't have any active projects in progress right now."

      return {
        intent: "RESUME_PROJECT",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: [],
        missingInformation: "No projects in progress found.",
        suggestedAction: {
          id: "action_nav_discover",
          label: "Browse activities in Discover",
          type: "NAVIGATE_TO_SCREEN",
          payload: { screenPath: "/discover" },
          requiresConfirmation: false,
        },
        requiresConfirmation: false,
        response: {
          directAnswer: locAnswer,
          whyItFits:
            "You can start a new project from our Discover catalogue anytime.",
          nextActionPrompt:
            "Would you like to browse beginner starter ideas in Discover?",
        },
      }
    }
  }

  // 3. SIMPLIFY_ACTIVITY
  if (
    q.includes("simplify") ||
    q.includes("easier") ||
    q.includes("too hard") ||
    q.includes("too difficult") ||
    q.includes("fewer steps") ||
    q.includes("reduce steps") ||
    q.includes("stuck") ||
    q.includes("saral") ||
    q.includes("sokha")
  ) {
    const targetIdeaId =
      constraints.targetActivityId ||
      context.activeProject?.ideaId ||
      catalogue[0].id
    const targetIdea =
      catalogue.find((i) => i.id === targetIdeaId) || catalogue[0]
    const activeProj = projects[targetIdea.id]

    const isAlreadySimplified = activeProj ? activeProj.simplified : false

    if (isAlreadySimplified) {
      const locAnswer =
        getLocalizedDirectAnswer("ALREADY_SIMPLIFIED", lang, script, {
          title: targetIdea.title,
        }) ||
        `"${targetIdea.title}" is already set to the 2-step simplified plan.`

      return {
        intent: "SIMPLIFY_ACTIVITY",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: [targetIdea],
        requiresConfirmation: false,
        response: {
          directAnswer: locAnswer,
          whyItFits: "It focuses only on the essential starter experiment.",
          whatIsNeeded: targetIdea.needs.slice(0, 2).join(", "),
          nextActionPrompt:
            "Focus on Step 1: gather one simple container and observe for 5 minutes.",
        },
      }
    }

    const locAnswer =
      getLocalizedDirectAnswer("SIMPLIFY_ACTIVITY", lang, script, {
        title: targetIdea.title,
      }) ||
      `We can simplify "${targetIdea.title}" down to 2 essential steps instead of the full plan.`

    return {
      intent: "SIMPLIFY_ACTIVITY",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [targetIdea],
      suggestedAction: {
        id: `action_simplify_${targetIdea.id}`,
        label: "Switch to 2-step simplified plan",
        type: "SWITCH_SIMPLIFIED_PLAN",
        payload: {
          ideaId: targetIdea.id,
          simplify: true,
        },
        requiresConfirmation: true,
        confirmationPrompt: `Switch "${targetIdea.title}" to a 2-step plan? Your full original plan is safely preserved and can be restored anytime.`,
      },
      requiresConfirmation: true,
      response: {
        directAnswer: locAnswer,
        whyItFits:
          "A 2-step plan lets you test the core idea quickly without getting overwhelmed.",
        whatIsNeeded: `Uses only: ${targetIdea.needs.slice(0, 2).join(", ")}`,
        timeAndCost: `${targetIdea.time} • ${targetIdea.cost}`,
        nextActionPrompt:
          "Would you like me to switch this project to the simplified plan?",
      },
    }
  }

  // 4. ADAPT_PROJECT_PLAN
  if (
    q.includes("adapt") ||
    q.includes("substitute") ||
    q.includes("no materials") ||
    q.includes("missing tool") ||
    q.includes("don't have") ||
    q.includes("replace tool") ||
    q.includes("koi tool nahi") ||
    q.includes("no spade")
  ) {
    const targetIdeaId =
      constraints.targetActivityId ||
      context.activeProject?.ideaId ||
      catalogue[0].id
    const targetIdea =
      catalogue.find((i) => i.id === targetIdeaId) || catalogue[0]

    return {
      intent: "ADAPT_PROJECT_PLAN",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [targetIdea],
      requiresConfirmation: true,
      suggestedAction: {
        id: `action_adapt_${targetIdea.id}`,
        label: `View adapted plan for "${targetIdea.title}"`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: targetIdea.id },
        requiresConfirmation: false,
      },
      response: {
        directAnswer: `You can adapt "${targetIdea.title}" using everyday substitutes.`,
        whyItFits:
          "All activities are designed for rural and home settings where specialised tools are optional.",
        whatIsNeeded: `Substitutes: Use clean discarded plastic bottles instead of pots, kitchen spoons instead of trowels, and plain scrap paper.`,
        timeAndCost: `Estimated cost stays ${targetIdea.cost}`,
        nextActionPrompt:
          "Would you like to open this activity to review the step alternatives?",
      },
    }
  }

  // 5. COMBINE_INTERESTS
  if (
    q.includes("combine") ||
    q.includes("combination") ||
    q.includes("two interests") ||
    q.includes("pair") ||
    q.includes("together") ||
    q.includes("both") ||
    q.includes("mila ke") ||
    q.includes("ral ke")
  ) {
    const userInterests = relevantUserContext.userInterests

    // Missing information check: user has no interests in profile and mentioned none in query
    if (
      userInterests.length === 0 &&
      !q.includes("draw") &&
      !q.includes("farm") &&
      !q.includes("cook") &&
      !q.includes("sport") &&
      !q.includes("music") &&
      !q.includes("repair")
    ) {
      return {
        intent: "COMBINE_INTERESTS",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: [],
        missingInformation: "No interests selected in your profile yet.",
        suggestedAction: {
          id: "action_nav_interests",
          label: "Select your interests",
          type: "NAVIGATE_TO_SCREEN",
          payload: { screenPath: "/journey/1" },
          requiresConfirmation: false,
        },
        requiresConfirmation: false,
        response: {
          directAnswer:
            "To find creative combinations, which two interests would you like to pair?",
          whyItFits:
            "For example, you could combine farming + making things, or storytelling + local history.",
          nextActionPrompt:
            "Please choose your interests in Step 1 or tell me two areas you enjoy.",
        },
      }
    }

    // Find cross-disciplinary activities in catalogue
    const comboActivities = catalogue.filter((i) => i.eyebrow.includes("+"))
    const bestMatch = comboActivities[0] || catalogue[0]

    const locAnswer =
      getLocalizedDirectAnswer("COMBINE", lang, script, {
        title: bestMatch.title,
        eyebrow: bestMatch.eyebrow,
      }) ||
      `Yes! "${bestMatch.title}" combines ${bestMatch.eyebrow.toLowerCase()}.`

    return {
      intent: "COMBINE_INTERESTS",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: comboActivities,
      suggestedAction: {
        id: `action_open_${bestMatch.id}`,
        label: `Explore "${bestMatch.title}" (${bestMatch.eyebrow})`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: bestMatch.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: locAnswer,
        whyItFits: bestMatch.fit,
        whatIsNeeded: bestMatch.needs.slice(0, 3).join(", "),
        timeAndCost: `${bestMatch.time} • ${bestMatch.cost}`,
        nextActionPrompt: "Tap below to explore this combination activity.",
      },
    }
  }

  // 6. FIND_SHORT_ACTIVITY
  if (
    constraints.time ||
    q.includes("short") ||
    q.includes("quick") ||
    q.includes("fast") ||
    q.includes("30 min") ||
    q.includes("15 min") ||
    q.includes("20 min") ||
    q.includes("minutes") ||
    q.includes("chheti") ||
    q.includes("jaldi")
  ) {
    const shortActivities = catalogue.filter(
      (i) =>
        i.time.includes("10") || i.time.includes("20") || i.time.includes("30"),
    )
    const pick = shortActivities[0] || catalogue[2]

    const locAnswer =
      getLocalizedDirectAnswer("FIND_SHORT", lang, script, {
        title: pick.title,
        time: pick.time,
      }) || `"${pick.title}" can be completed in ${pick.time}.`

    return {
      intent: "FIND_SHORT_ACTIVITY",
      relevantUserContext,
      extractedConstraints: {
        ...constraints,
        time: constraints.time || "15–30 min",
      },
      matchedActivities: shortActivities,
      suggestedAction: {
        id: `action_open_${pick.id}`,
        label: `Open "${pick.title}" (${pick.time})`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: pick.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: locAnswer,
        whyItFits: `It requires minimal setup and teaches ${(pick.learning || "practical skills").toLowerCase()}.`,
        whatIsNeeded: pick.needs.slice(0, 3).join(", "),
        timeAndCost: `${pick.time} • ${pick.cost}`,
        nextActionPrompt: "Would you like to open this short activity?",
      },
    }
  }

  // 7. FIND_LOW_COST_ACTIVITY
  const isSpecificActivityCostQuery =
    Boolean(constraints.targetActivityId) &&
    (q.includes("how much") ||
      q.includes("cost of") ||
      q.includes("price of") ||
      q.includes("cost?"))

  if (
    !isSpecificActivityCostQuery &&
    (constraints.budget ||
      q.includes("free") ||
      q.includes("zero cost") ||
      q.includes("low cost") ||
      q.includes("cheap") ||
      q.includes("no money") ||
      q.includes("cost") ||
      q.includes("budget") ||
      q.includes("muft") ||
      q.includes("mufat"))
  ) {
    const isFreeQuery =
      q.includes("free") ||
      q.includes("zero") ||
      q.includes("muft") ||
      q.includes("mufat")
    const profileBudget = context.userProfile?.situation.budget

    if (!isFreeQuery && !profileBudget && !constraints.budget) {
      return {
        intent: "FIND_LOW_COST_ACTIVITY",
        relevantUserContext,
        extractedConstraints: constraints,
        matchedActivities: catalogue.filter(
          (i) =>
            i.costCategory === "FREE_TO_START" ||
            i.cost.toLowerCase().includes("free"),
        ),
        missingInformation: "Approximate budget not specified.",
        suggestedAction: {
          id: "action_filter_household",
          label: "Explore activities using home items",
          type: "NAVIGATE_TO_SCREEN",
          payload: { screenPath: "/discover" },
          requiresConfirmation: false,
        },
        requiresConfirmation: false,
        response: {
          directAnswer:
            "Most activities use items you already have at home without needing anything new.",
          whyItFits:
            "Activities are designed around reused household materials and scrap items.",
          timeAndCost: "Using home materials",
          nextActionPrompt:
            "Would you like to explore activities using items you have?",
        },
      }
    }

    const freeActivities = catalogue.filter(
      (i) =>
        i.costCategory === "FREE_TO_START" ||
        i.costCategory === "USES_EXISTING_MATERIALS" ||
        i.cost.toLowerCase().includes("free"),
    )
    const pick = freeActivities[0] || catalogue[0]

    const locAnswer =
      getLocalizedDirectAnswer("FIND_FREE", lang, script, {
        title: pick.title,
      }) || `"${pick.title}" uses simple materials you can find at home.`

    return {
      intent: "FIND_LOW_COST_ACTIVITY",
      relevantUserContext,
      extractedConstraints: {
        ...constraints,
      },
      matchedActivities: freeActivities,
      suggestedAction: {
        id: `action_open_${pick.id}`,
        label: `Open "${pick.title}"`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: pick.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: locAnswer,
        whyItFits:
          "It reuses materials you likely already have around the house.",
        whatIsNeeded: pick.needs.slice(0, 3).join(", "),
        timeAndCost: `${pick.time} • ${pick.cost}`,
        nextActionPrompt: "Tap below to start exploring this free activity.",
      },
    }
  }

  // 8. FIND_OFFLINE_ACTIVITY
  if (
    constraints.internet === "offline" ||
    q.includes("offline") ||
    q.includes("no internet") ||
    q.includes("without internet") ||
    q.includes("without net") ||
    q.includes("no wifi") ||
    q.includes("bina net")
  ) {
    const offlineActivities = catalogue.filter((i) => !i.internetRequired)
    const pick = offlineActivities[0] || catalogue[0]

    const locAnswer =
      getLocalizedDirectAnswer("FIND_OFFLINE", lang, script) ||
      "All activities in our catalogue are 100% offline once loaded."

    return {
      intent: "FIND_OFFLINE_ACTIVITY",
      relevantUserContext,
      extractedConstraints: { ...constraints, internet: "offline" },
      matchedActivities: offlineActivities,
      suggestedAction: {
        id: `action_open_${pick.id}`,
        label: `Open "${pick.title}" (100% Offline)`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: pick.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: locAnswer,
        whyItFits:
          "They do not require continuous internet, data packs, or streaming.",
        whatIsNeeded: pick.needs.slice(0, 3).join(", "),
        timeAndCost: `${pick.time} • ${pick.cost}`,
        nextActionPrompt: `You can try "${pick.title}" right now without any internet connection.`,
      },
    }
  }

  // 9. FIND_SIMILAR_ACTIVITY
  if (
    q.includes("similar") ||
    (q.includes("another") && q.includes("like")) ||
    q.includes("like this") ||
    q.includes("related") ||
    q.includes("is tarah da")
  ) {
    const baseId =
      constraints.targetActivityId ||
      context.activeProject?.ideaId ||
      catalogue[0].id
    const baseIdea = catalogue.find((i) => i.id === baseId) || catalogue[0]

    // Find similar activity sharing category or eyebrow, excluding base
    const similar = catalogue.filter(
      (i) =>
        i.id !== baseIdea.id &&
        (i.category === baseIdea.category || i.eyebrow === baseIdea.eyebrow),
    )
    const pick = similar[0] || catalogue.filter((i) => i.id !== baseIdea.id)[0]

    return {
      intent: "FIND_SIMILAR_ACTIVITY",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [pick],
      suggestedAction: {
        id: `action_open_${pick.id}`,
        label: `Explore "${pick.title}"`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: pick.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: `Similar to "${baseIdea.title}", "${pick.title}" offers a practical hands-on challenge.`,
        whyItFits: `Both focus on ${pick.category || "practical crafts"} and use everyday resources.`,
        whatIsNeeded: pick.needs.slice(0, 3).join(", "),
        timeAndCost: `${pick.time} • ${pick.cost}`,
        nextActionPrompt: "Would you like to explore this similar activity?",
      },
    }
  }

  // 10. EXPLAIN_ACTIVITY (Disambiguated from EXPLAIN_APP_FEATURE)
  const hasSpecificTarget = Boolean(constraints.targetActivityId)
  const asksHowToMake =
    q.includes("how do i make") ||
    q.includes("how to make") ||
    q.includes("how do i do") ||
    q.includes("how to do") ||
    q.includes("how can i") ||
    q.includes("how does") ||
    q.includes("what is") ||
    q.includes("details") ||
    q.includes("cost of") ||
    q.includes("how much") ||
    q.includes("what is the cost") ||
    q.includes("kaise banaye") ||
    q.includes("kivein banaiye")

  const mentionsExplain =
    q.includes("explain") ||
    q.includes("tell me about") ||
    q.includes("how does this work") ||
    q.includes("how does the activity") ||
    q.includes("what is this activity") ||
    q.includes("bare dasso") ||
    (hasSpecificTarget && asksHowToMake)

  if (mentionsExplain) {
    const targetIdeaId =
      constraints.targetActivityId ||
      context.activeProject?.ideaId ||
      catalogue[0].id
    const targetIdea =
      catalogue.find((i) => i.id === targetIdeaId) || catalogue[0]

    return {
      intent: "EXPLAIN_ACTIVITY",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [targetIdea],
      suggestedAction: {
        id: `action_open_${targetIdea.id}`,
        label: `View "${targetIdea.title}" details`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: targetIdea.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: `"${targetIdea.title}" is a practical activity: ${targetIdea.description}`,
        whyItFits: targetIdea.fit,
        whatIsNeeded: `Materials: ${targetIdea.needs.join(", ")}`,
        timeAndCost: `Time: ${targetIdea.time} | Cost: ${targetIdea.cost}`,
        nextActionPrompt: `Caution: ${targetIdea.caution}`,
      },
    }
  }

  // 11. EXPLAIN_APP_FEATURE
  if (
    q.includes("how do i") ||
    q.includes("where are") ||
    q.includes("how to save") ||
    q.includes("how does plan work") ||
    q.includes("saved works") ||
    q.includes("profile") ||
    q.includes("simplified plan") ||
    q.includes("make a plan") ||
    q.includes("plan work") ||
    q.includes("kithe ne")
  ) {
    let screen = "/discover"
    let explanation =
      "You can browse and search all practical activities in the Discover tab."

    if (q.includes("save") || q.includes("saved")) {
      screen = "/saved"
      explanation =
        "Tap the bookmark icon on any card to save it. View all your saved ideas in the 'Saved' tab."
    } else if (q.includes("project") || q.includes("progress")) {
      screen = "/projects"
      explanation =
        "The 'My Projects' tab displays all your active, paused, and completed projects."
    } else if (q.includes("profile") || q.includes("interest")) {
      screen = "/profile"
      explanation =
        "You can update your interests, abilities, and time budget anytime in your Profile."
    } else if (q.includes("simplified") || q.includes("plan")) {
      screen = "/projects"
      explanation =
        "The 2-step simplified plan toggle lets you test just the essential starter experiment without overwhelming steps."
    }

    return {
      intent: "EXPLAIN_APP_FEATURE",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: [],
      suggestedAction: {
        id: `action_nav_${screen.replace("/", "")}`,
        label: `Go to ${screen.replace("/", "")}`,
        type: "NAVIGATE_TO_SCREEN",
        payload: { screenPath: screen },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: explanation,
        nextActionPrompt: "Tap below to go directly to this screen.",
      },
    }
  }

  // 12. FIND_ACTIVITY (General search / recommendation)
  if (
    q.includes("find") ||
    q.includes("suggest") ||
    q.includes("recommend") ||
    q.includes("what can i") ||
    q.includes("ideas") ||
    q.includes("activity") ||
    q.includes("make") ||
    q.includes("start") ||
    q.includes("kuch naya") ||
    q.includes("kujh nava") ||
    constraints.place === "At home"
  ) {
    const isHome =
      constraints.place === "At home" ||
      q.includes("home") ||
      q.includes("ghar") ||
      q.includes("ghare")
    const matched = constraints.targetActivityId
      ? [
          catalogue.find((i) => i.id === constraints.targetActivityId) ||
            catalogue[0],
        ]
      : isHome
        ? catalogue.filter(
            (i) =>
              i.place.toLowerCase().includes("home") ||
              i.materialsCategory === "Basic home items" ||
              i.materialsCategory === "None",
          )
        : catalogue.slice(0, 2)
    const pick = matched[0] || catalogue[0]

    return {
      intent: "FIND_ACTIVITY",
      relevantUserContext,
      extractedConstraints: constraints,
      matchedActivities: matched,
      suggestedAction: {
        id: `action_open_${pick.id}`,
        label: `Open "${pick.title}"`,
        type: "NAVIGATE_TO_ACTIVITY",
        payload: { ideaId: pick.id },
        requiresConfirmation: false,
      },
      requiresConfirmation: false,
      response: {
        directAnswer: isHome
          ? `For doing things right at home, I recommend "${pick.title}".`
          : `I recommend starting with "${pick.title}".`,
        whyItFits: pick.fit,
        whatIsNeeded: pick.needs.slice(0, 3).join(", "),
        timeAndCost: `${pick.time} • ${pick.cost}`,
        nextActionPrompt: isHome
          ? "It uses common household items and can be set up right at home."
          : "Would you like to open this activity or browse other options?",
      },
    }
  }

  // 13. UNKNOWN_REQUEST (Clarification fallback)
  return {
    intent: "UNKNOWN_REQUEST",
    relevantUserContext,
    extractedConstraints: constraints,
    matchedActivities: [],
    missingInformation: "Request topic unclear.",
    requiresConfirmation: false,
    response: {
      directAnswer:
        "I didn't quite catch what you'd like to do. I can help you find a short activity, combine your interests, simplify a plan, or resume a project.",
      nextActionPrompt:
        "Try choosing one of the suggested prompts below to get started.",
    },
  }
}
