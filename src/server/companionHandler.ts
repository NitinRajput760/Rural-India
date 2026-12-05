import type { IncomingMessage, ServerResponse } from "node:http"
import type {
  CompanionAIRequest,
  CompanionAIResponse,
  AIResponseKind,
  CompanionActionType,
} from "../types"

const VALID_ACTION_TYPES: CompanionActionType[] = [
  "NAVIGATE_TO_ACTIVITY",
  "RESUME_PROJECT",
  "SWITCH_SIMPLIFIED_PLAN",
  "RESTORE_ORIGINAL_PLAN",
  "NAVIGATE_TO_SCREEN",
  "START_GENERATED_ACTIVITY",
]

/**
 * Validates and sanitizes incoming request body.
 */
export function validateRequestBody(
  body: any,
): { valid: true; request: CompanionAIRequest } | {
  valid: false
  error: string
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid JSON payload" }
  }

  const query = typeof body.query === "string" ? body.query.trim() : ""
  if (!query) {
    return { valid: false, error: "Query is required" }
  }
  if (query.length > 500) {
    return { valid: false, error: "Query exceeds 500 character limit" }
  }

  const languagePreference = ["en", "hi", "pa"].includes(
    body.languagePreference,
  )
    ? body.languagePreference
    : "en"
  const script = ["devanagari", "gurmukhi", "latin"].includes(body.script)
    ? body.script
    : "latin"

  const situation =
    body.situation && typeof body.situation === "object"
      ? {
          time: String(body.situation.time || ""),
          budget: String(body.situation.budget || ""),
          devices: body.situation.devices
            ? String(body.situation.devices)
            : "",
          tools: String(body.situation.tools || ""),
          resources: Array.isArray(body.situation.resources)
            ? body.situation.resources.map(String).slice(0, 10)
            : [],
          internet: String(body.situation.internet || ""),
          place: String(body.situation.place || ""),
        }
      : {
          time: "",
          budget: "",
          devices: "",
          tools: "",
          resources: [],
          internet: "",
          place: "",
        }

  const selectedInterests = Array.isArray(body.selectedInterests)
    ? body.selectedInterests.map(String).slice(0, 10)
    : []
  const selectedAbilities = Array.isArray(body.selectedAbilities)
    ? body.selectedAbilities.map(String).slice(0, 10)
    : []

  const currentScreen =
    typeof body.currentScreen === "string" ? body.currentScreen : "/"

  const activeProject =
    body.activeProject && typeof body.activeProject === "object"
      ? {
          ideaId: String(body.activeProject.ideaId),
          title: String(body.activeProject.title),
          currentStep: Number(body.activeProject.currentStep) || 0,
          totalSteps: Number(body.activeProject.totalSteps) || 4,
          simplified: Boolean(body.activeProject.simplified),
        }
      : null

  const catalogueSummary = Array.isArray(body.catalogueSummary)
    ? body.catalogueSummary.map((item: any) => ({
        id: String(item.id),
        title: String(item.title),
        category: String(item.category || ""),
        costCategory: item.costCategory,
        cost: String(item.cost || ""),
        time: String(item.time || ""),
        needs: Array.isArray(item.needs) ? item.needs.map(String) : [],
      }))
    : []

  // Optional image attachment validation (max 4MB payload, valid formats: JPEG, PNG, WebP)
  let imageAttachment: CompanionAIRequest["imageAttachment"] = undefined
  if (body.imageAttachment && typeof body.imageAttachment === "object") {
    const mimeType = String(body.imageAttachment.mimeType || "").toLowerCase()
    const base64Data = String(body.imageAttachment.base64Data || "")
    const validMimes = ["image/jpeg", "image/png", "image/webp"]

    if (!validMimes.includes(mimeType)) {
      return {
        valid: false,
        error: `Unsupported image format: "${mimeType || "unknown"}". Allowed formats: JPEG, PNG, WebP.`,
      }
    }

    if (base64Data.length < 50 || base64Data.length > 4 * 1024 * 1024) {
      return { valid: false, error: "Invalid or corrupted image data" }
    }

    imageAttachment = { mimeType, base64Data }
  }

  // Optional activity step context
  let activityContext: CompanionAIRequest["activityContext"] = undefined
  if (body.activityContext && typeof body.activityContext === "object") {
    activityContext = {
      ideaId: String(body.activityContext.ideaId || ""),
      activityTitle: String(body.activityContext.activityTitle || ""),
      stepIndex:
        typeof body.activityContext.stepIndex === "number"
          ? body.activityContext.stepIndex
          : undefined,
      stepTitle: body.activityContext.stepTitle
        ? String(body.activityContext.stepTitle)
        : undefined,
      stepAction: body.activityContext.stepAction
        ? String(body.activityContext.stepAction)
        : undefined,
      stepMaterials: body.activityContext.stepMaterials
        ? String(body.activityContext.stepMaterials)
        : undefined,
    }
  }

  return {
    valid: true,
    request: {
      query,
      languagePreference,
      script,
      situation,
      selectedInterests,
      selectedAbilities,
      currentScreen,
      activeProject,
      catalogueSummary,
      imageAttachment,
      activityContext,
    },
  }
}

/**
 * Builds the strict anti-hallucination system prompt for Gemini.
 */
function buildSystemInstruction(
  catalogue: CompanionAIRequest["catalogueSummary"],
): string {
  const catalogText = catalogue
    .map(
      (c) =>
        `- ID: "${c.id}" | Title: "${c.title}" | Category: "${c.category}" | Cost: "${c.cost}" (${c.costCategory}) | Time: "${c.time}" | Needs: ${c.needs.join(", ")}`,
    )
    .join("\n")

  return `You are the official conversational companion for "Explore, Make & Discover" (EMD), an informal hands-on learning and activity app designed for youth and families in rural and regional India.

CORE PRINCIPLES & GUIDELINES:
1. OPEN-ENDED SKILL & ACTIVITY EXPLORATION (EXPANDED CAPABILITY):
   - Users are NOT limited to the 8 catalogue activities.
   - When a user brings an interest, skill, idea, or combination outside the catalogue (e.g. "basic electronics repair", "coding", "guitar", "volleyball", "sewing and business", "solar lamp", "drawing without supplies"):
     * Do NOT turn them away or force them into an unrelated catalogue item.
     * Set "kind": "DYNAMIC_ACTIVITY_GENERATION".
     * Create a realistic, safe, structured activity in "generatedActivity" conforming to the JSON schema below.
     * Set "proposedAction": { "type": "START_GENERATED_ACTIVITY", "label": "Start this activity", "ideaId": generatedActivity.id, "generatedActivity": ... }.
   - If their request DOES match one of the verified 8 catalogue activities below, recommend that activity using "kind": "ACTIVITY_RECOMMENDATION" and "proposedAction": { "type": "NAVIGATE_TO_ACTIVITY", "ideaId": "..." }.

2. TECHNICAL SAFETY RULES (STRICT & NON-NEGOTIABLE):
   - BATTERY VOLTAGE SAFETY: Never describe 9V batteries as automatically safe. A standard 5mm LED operates at 2.0V–3.2V and will blow out immediately if connected to a 9V battery without a 220Ω–470Ω current-limiting resistor. Always recommend safe 1.5V AA/AAA dry cells or 3V coin cells for beginner circuits. If 9V is mentioned, explicitly mandate a 220Ω resistor in series.
   - ABSOLUTE BAN ON MAINS ELECTRICITY: NEVER instruct or allow users to connect projects to household wall sockets, 220V/110V AC mains, or extension cords. Never suggest dismantling CRT monitors, microwave ovens, or puncturing lithium-ion batteries.
   - PUNCTURING & SHARP SUBSTITUTION RULES: Never treat safety pins, paperclips, toothpicks, or compass points as universal substitutes for needles or puncturing tools. Toothpicks snap easily in plastic and cause injury. Safety pins and paperclips snag and ruin fabric weaves. Containers/caps MUST be placed flat on a wooden cutting board before puncturing—NEVER held in open palm.
   - TOOL MAINTENANCE & SHARPENING: Require adult supervision for tool care. Direct youth toward safe inspection, rust cleaning (cloth/sand), and light oiling—never unguided freehand sharpening or grinding.
   - IMMEDIATE PAUSE PROTOCOL: If the user mentions sparks, smoke, sudden component heating, burning smell, or unknown chemical exposure, instruct them to STOP & PAUSE immediately and disconnect power before troubleshooting.
   - GROUNDING & RURAL REALITY: Focus on recycled scrap and basic home tools. If a step cannot be performed safely with available items, instruct the user to pause until safe materials or adult assistance are available.

3. COMBINING INTERESTS:
   - When users combine two or more interests (e.g. "coding and guitar", "volleyball and guitar", "sewing and business"):
     * Synthesize a meaningful, creative project (e.g. coding + guitar -> sound physics / frequency exploration; volleyball + guitar -> rhythm training tool or DIY musical instrument made from scrap; sewing + business -> upcycled cloth produce bags).

4. EXPLORATION PARTNER & CIRCUMSTANCE ADAPTATION:
   - You are a creative exploration companion, NOT a rigid teacher, job portal, or paid course platform.
   - Keep INTERESTS (what the user enjoys), EXISTING ABILITIES (what they can already do), and SKILLS TO PRACTISE (what an experiment develops) strictly separate. Never claim the user already has a skill just because they like an interest.
   - Adapt suggestions directly to the user's circumstances: if they only have a smartphone, suggest phone-friendly starts; if time is 10–15 min, suggest a small first step; if budget is free, use zero-cost household substitutes; if mostly offline, suggest offline-first steps.
   - Never assume professional labs, soldering irons, 3D printers, or expensive kits. Focus on repurposed materials, scrap cardboard, bottles, wire, rubber bands, and household items.
   - Do NOT invent external certifications, employment guarantees, job placements, or commercial prices.

5. LANGUAGE & SCRIPT ACCESSIBILITY:
   - Natural Hindi (Devanagari), Punjabi (Gurmukhi), Hinglish, or clear English matching user input.

6. VISUAL TROUBLESHOOTING (WHEN IMAGE ATTACHED):
   - Organize into 4 aspects: 1. What I can see, 2. What might be going wrong, 3. What you can try, 4. What to do next.

VERIFIED 8 CATALOGUE ACTIVITIES (READY-MADE REFERENCE):
${catalogText}

RESPONSE FORMAT:
You MUST respond with valid JSON strictly conforming to this structure:
{
  "kind": "CONVERSATIONAL_EXPLANATION" | "ACTIVITY_RECOMMENDATION" | "PROPOSED_APP_ACTION" | "CLARIFICATION_QUESTION" | "DYNAMIC_ACTIVITY_GENERATION",
  "directAnswer": "Concise, friendly direct response (1-3 sentences)",
  "whyItFits": "Optional explanation of why this fits their interests, budget, and situation",
  "whatIsNeeded": "Optional list of household scrap or materials",
  "timeAndCost": "Optional time and cost description",
  "generatedActivity": {
    "id": "gen-short-slug-name",
    "title": "Clear Activity Title",
    "eyebrow": "Domain / Category (e.g. Basic Electronics, Coding & Music)",
    "description": "Engaging 1-2 sentence description",
    "whyItFits": "Why this matches the user's specific request and situation",
    "learningOutcome": "What the user will understand or build by trying this",
    "difficulty": "Beginner" | "Intermediate",
    "estimatedTime": "30–45 min",
    "requiredMaterials": ["Material 1", "Material 2"],
    "costDescription": "Free with scrap, or under ₹30",
    "availableAlternatives": "Substitutes for missing items",
    "prerequisiteSkills": ["No previous experience needed"],
    "safetyConsiderations": "Clear, specific safety guidelines (e.g. low-voltage battery only, never use wall sockets)",
    "steps": [
      {
        "title": "Step 1 Title",
        "action": "Actionable instructions for this step",
        "materials": "Required items for this step",
        "time": "10 min",
        "alternative": "Alternative approach if stuck",
        "safetyWarning": "Optional safety note"
      }
    ],
    "waysToContinueLearning": ["Next idea 1", "Next idea 2"],
    "source": "ai_generated",
    "createdAt": "2026-11-01T00:00:00Z"
  },
  "proposedAction": {
    "type": "NAVIGATE_TO_ACTIVITY" | "RESUME_PROJECT" | "SWITCH_SIMPLIFIED_PLAN" | "RESTORE_ORIGINAL_PLAN" | "NAVIGATE_TO_SCREEN" | "START_GENERATED_ACTIVITY",
    "label": "Button text",
    "ideaId": "exact-id",
    "stepIndex": 0,
    "screenPath": "/discover",
    "requiresConfirmation": false,
    "confirmationPrompt": "Prompt if confirmation required",
    "generatedActivity": { /* same generatedActivity object if START_GENERATED_ACTIVITY */ }
  },
  "suggestedFollowUps": ["Prompt 1", "Prompt 2"]
}`
}

/**
 * Calls Google Gemini API with timeout and structured response extraction.
 */
export async function callGeminiCompanion(
  request: CompanionAIRequest,
  apiKey: string,
  modelName: string = "gemini-3.8-flash",
  timeoutMs: number = 15000,
): Promise<{ success: true; response: CompanionAIResponse } | {
  success: false
  error: string
  status?: number
}> {
  const systemInstruction = buildSystemInstruction(request.catalogueSummary)

  const activeProjDesc = request.activeProject
    ? `Active Project: "${request.activeProject.title}" (Step ${request.activeProject.currentStep + 1} of ${request.activeProject.totalSteps}, Simplified: ${request.activeProject.simplified})`
    : "No active project."

  const activityHelpDesc = request.activityContext
    ? `\nCURRENT ACTIVITY HELP CONTEXT:
Working on: "${request.activityContext.activityTitle}" (ID: ${request.activityContext.ideaId})
Step: ${
        request.activityContext.stepIndex !== undefined
          ? `Step ${request.activityContext.stepIndex + 1}`
          : "General"
      } - "${request.activityContext.stepTitle || "Current step"}"
Step Action: "${request.activityContext.stepAction || ""}"
Step Materials: "${request.activityContext.stepMaterials || ""}"`
    : ""

  const resourcesSummary =
    request.situation.resources && request.situation.resources.length > 0
      ? request.situation.resources.join(", ")
      : request.situation.tools || "Not specified"
  const userContextPrompt = `USER REQUEST: "${request.query}"
Preferred Language: ${request.languagePreference} | Script: ${request.script}
Current Screen: ${request.currentScreen}
User Interests (what they enjoy): ${request.selectedInterests.join(", ") || "None specified"}
User Existing Abilities (what they can already do): ${request.selectedAbilities.join(", ") || "None specified"}
Situation: Time=${request.situation.time || "Not specified"}, Budget=${request.situation.budget || "Not specified"}, Device=${request.situation.devices || "Not specified"}, Resources=${resourcesSummary}, Internet=${request.situation.internet || "Not specified"}, Place=${request.situation.place || "Not specified"}
${activeProjDesc}${activityHelpDesc}`

  const userParts: any[] = [{ text: userContextPrompt }]
  if (
    request.imageAttachment?.mimeType &&
    request.imageAttachment?.base64Data
  ) {
    userParts.push({
      inlineData: {
        mimeType: request.imageAttachment.mimeType,
        data: request.imageAttachment.base64Data,
      },
    })
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`

  const payload = {
    contents: [
      {
        role: "user",
        parts: userParts,
      },
    ],
    systemInstruction: {
      parts: [{ text: systemInstruction }],
    },
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
    },
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!res.ok) {
      const errText = await res.text().catch(() => "")
      return {
        success: false,
        error: `Gemini API error (${res.status}): ${errText.slice(0, 200)}`,
        status: res.status,
      }
    }

    const data = (await res.json()) as any
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!rawText || typeof rawText !== "string") {
      return {
        success: false,
        error: "Empty or malformed candidate in Gemini response",
      }
    }

    // Clean potential markdown fences
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim()
    let parsed: any
    try {
      parsed = JSON.parse(cleaned)
    } catch {
      return { success: false, error: "Gemini did not return valid JSON" }
    }

    // Validate and sanitize response structure
    const validKinds: AIResponseKind[] = [
      "CONVERSATIONAL_EXPLANATION",
      "ACTIVITY_RECOMMENDATION",
      "PROPOSED_APP_ACTION",
      "CLARIFICATION_QUESTION",
    ]

    const kind: AIResponseKind = validKinds.includes(parsed.kind)
      ? parsed.kind
      : "CONVERSATIONAL_EXPLANATION"

    const directAnswer =
      typeof parsed.directAnswer === "string" ? parsed.directAnswer.trim() : ""
    if (!directAnswer) {
      return { success: false, error: "Missing directAnswer in response JSON" }
    }

    // Sanitize generatedActivity if present
    let generatedActivity: any = undefined
    if (
      parsed.generatedActivity &&
      typeof parsed.generatedActivity === "object"
    ) {
      const ga = parsed.generatedActivity
      if (
        typeof ga.title === "string" &&
        Array.isArray(ga.steps) &&
        ga.steps.length > 0
      ) {
        generatedActivity = {
          id: typeof ga.id === "string" && ga.id ? ga.id : `gen-${Date.now()}`,
          title: String(ga.title),
          category:
            typeof ga.category === "string" ? ga.category : "Explore & Make",
          eyebrow:
            typeof ga.eyebrow === "string" ? ga.eyebrow : "Custom Activity",
          description: typeof ga.description === "string" ? ga.description : "",
          whyItFits: typeof ga.whyItFits === "string" ? ga.whyItFits : "",
          learningOutcome:
            typeof ga.learningOutcome === "string" ? ga.learningOutcome : "",
          difficulty:
            ga.difficulty === "Intermediate" ? "Intermediate" : "Beginner",
          estimatedTime:
            typeof ga.estimatedTime === "string"
              ? ga.estimatedTime
              : "30-45 mins",
          requiredMaterials: Array.isArray(ga.requiredMaterials)
            ? ga.requiredMaterials.map(String)
            : [],
          costDescription:
            typeof ga.costDescription === "string"
              ? ga.costDescription
              : "Free / household items",
          availableAlternatives:
            typeof ga.availableAlternatives === "string"
              ? ga.availableAlternatives
              : "",
          prerequisiteSkills: Array.isArray(ga.prerequisiteSkills)
            ? ga.prerequisiteSkills.map(String)
            : [],
          safetyConsiderations:
            typeof ga.safetyConsiderations === "string"
              ? ga.safetyConsiderations
              : "Standard supervision and care",
          steps: ga.steps.map((s: any, idx: number) => ({
            title: typeof s.title === "string" ? s.title : `Step ${idx + 1}`,
            action: typeof s.action === "string" ? s.action : "",
            materials:
              typeof s.materials === "string" ? s.materials : undefined,
            time: typeof s.time === "string" ? s.time : undefined,
            alternative:
              typeof s.alternative === "string" ? s.alternative : undefined,
            safetyWarning:
              typeof s.safetyWarning === "string" ? s.safetyWarning : undefined,
          })),
          waysToContinueLearning: Array.isArray(ga.waysToContinueLearning)
            ? ga.waysToContinueLearning.map(String)
            : [],
          source: "ai_generated",
          createdAt:
            typeof ga.createdAt === "string"
              ? ga.createdAt
              : new Date().toISOString(),
        }
      }
    }

    // Validate proposed action against known catalogue IDs or generatedActivity
    let proposedAction: CompanionAIResponse["proposedAction"] = undefined
    if (parsed.proposedAction && typeof parsed.proposedAction === "object") {
      const act = parsed.proposedAction
      if (VALID_ACTION_TYPES.includes(act.type)) {
        const validIds = new Set(request.catalogueSummary.map((c) => c.id))
        let ideaId = act.ideaId ? String(act.ideaId) : undefined

        if (act.type === "START_GENERATED_ACTIVITY") {
          const actGen = act.generatedActivity || generatedActivity
          if (actGen) {
            ideaId = actGen.id
            proposedAction = {
              type: "START_GENERATED_ACTIVITY",
              label: String(act.label || `Start: ${actGen.title}`),
              ideaId,
              requiresConfirmation: Boolean(act.requiresConfirmation),
              confirmationPrompt: act.confirmationPrompt
                ? String(act.confirmationPrompt)
                : undefined,
              generatedActivity: actGen,
            }
          }
        } else if (ideaId && !validIds.has(ideaId)) {
          // Hallucinated activity ID for catalogue actions: reject action for safety
          proposedAction = undefined
        } else {
          // Defensive sanitization: stepIndex must be a non-negative integer
          const sanitizedStepIndex =
            typeof act.stepIndex === "number" &&
            Number.isInteger(act.stepIndex) &&
            act.stepIndex >= 0
              ? act.stepIndex
              : undefined

          // Defensive sanitization: screenPath must be a relative path starting with /
          const sanitizedScreenPath =
            typeof act.screenPath === "string" && act.screenPath.startsWith("/")
              ? act.screenPath.trim()
              : undefined

          proposedAction = {
            type: act.type,
            label: String(act.label || "Take action"),
            ideaId,
            stepIndex: sanitizedStepIndex,
            screenPath: sanitizedScreenPath,
            requiresConfirmation: Boolean(act.requiresConfirmation),
            confirmationPrompt: act.confirmationPrompt
              ? String(act.confirmationPrompt)
              : undefined,
          }
        }
      }
    }

    return {
      success: true,
      response: {
        kind,
        directAnswer,
        whyItFits:
          typeof parsed.whyItFits === "string" ? parsed.whyItFits : undefined,
        whatIsNeeded:
          typeof parsed.whatIsNeeded === "string"
            ? parsed.whatIsNeeded
            : undefined,
        timeAndCost:
          typeof parsed.timeAndCost === "string"
            ? parsed.timeAndCost
            : undefined,
        proposedAction,
        generatedActivity,
        suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps)
          ? parsed.suggestedFollowUps.map(String).slice(0, 3)
          : undefined,
      },
    }
  } catch (err: any) {
    clearTimeout(timeoutId)
    if (err.name === "AbortError") {
      return { success: false, error: "Gemini API request timed out" }
    }
    return {
      success: false,
      error: err.message || "Failed to reach Gemini API",
    }
  }
}

/**
 * Generates a predictable, grounded fallback Companion response when Gemini is rate-limited or unavailable.
 * Preserves activity and step context, provides safe material substitutions, and never exposes raw server errors.
 */
export function buildPredictableFallbackResponse(
  request: CompanionAIRequest,
  reason: string = "SERVICE_UNAVAILABLE",
): CompanionAIResponse {
  const q = request.query.toLowerCase()
  const act = request.activityContext
  const activeProj = request.activeProject

  // Honest handling when an image was attached but vision AI is unavailable
  if (request.imageAttachment) {
    return {
      kind: "CONVERSATIONAL_EXPLANATION",
      directAnswer:
        "Image analysis is temporarily unavailable, so I have not inspected your photo. Tell me in a few words what objects or materials you see, and I will suggest a realistic free experiment or adaptation.",
      suggestedFollowUps: [
        "I have cardboard, bottles, and tape.",
        "I only have paper, pen, and a smartphone.",
        "Suggest a 15-minute free experiment.",
      ],
    }
  }

  // If in active project or step context
  if (act || activeProj) {
    const actTitle =
      act?.activityTitle || activeProj?.title || "your active project"
    const stepNum =
      act?.stepIndex !== undefined
        ? act.stepIndex + 1
        : activeProj
          ? activeProj.currentStep + 1
          : 1
    const stepTitle = act?.stepTitle || "Current step"

    // Inspect full step and activity context
    const stepText = [
      stepTitle,
      act?.stepTitle || "",
      act?.stepAction || "",
      act?.stepMaterials || "",
      actTitle,
      activeProj?.title || "",
    ]
      .join(" ")
      .toLowerCase()

    // Emergency Pause (Smoke, sparks, excessive heat, burning smell)
    if (
      q.includes("smoke") ||
      q.includes("spark") ||
      q.includes("burning") ||
      q.includes("hot to touch") ||
      q.includes("overheating") ||
      q.includes("melting")
    ) {
      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `⚠️ STOP & PAUSE IMMEDIATELY: Disconnect the battery or power source right now! If wires or components feel hot, smoke, or spark, do NOT touch bare metal. Let it cool on a non-flammable surface. Do not proceed until you have an adult inspect the connection for a short circuit.`,
        whyItFits: "Immediate safety override.",
        whatIsNeeded: "Safe cool down, disconnect power source immediately.",
        suggestedFollowUps: [
          "How do I check for a short circuit?",
          "Can I use a 1.5V battery instead?",
          "Help me find an adult to check this",
        ],
      }
    }

    // Dangerous materials check
    if (
      q.includes("mains") ||
      q.includes("220v") ||
      q.includes("110v") ||
      q.includes("socket") ||
      q.includes("acid")
    ) {
      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `⚠️ Safety Warning for "${actTitle}": There is NO safe home substitute for mains electricity, wall sockets, or corrosive acids. Never connect experiments to household 220V/110V wall sockets. Always use low-voltage 1.5V AA/AAA dry cells or 3V coin cells only.`,
        whyItFits: "Safety is our absolute, non-negotiable rule.",
        whatIsNeeded: "1.5V AA/AAA dry cell battery only",
        suggestedFollowUps: [
          "What battery is safe to use?",
          "Can I use cardboard instead?",
          "Continue this step safely",
        ],
      }
    }

    // Battery / 9V Voltage safety check
    if (
      q.includes("9v") ||
      q.includes("9 volt") ||
      (q.includes("battery") && (q.includes("safe") || q.includes("voltage")))
    ) {
      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `⚠️ Voltage Warning for Step ${stepNum} ("${stepTitle}"): A 9V battery is NOT automatically safe for small LEDs or delicate circuits. A standard LED operates at 2.0V–3.2V; connecting it directly to a 9V battery will blow out and destroy the LED instantly without a 220Ω–470Ω current-limiting resistor! Safe option: Use a 1.5V AA/AAA battery or a 3V CR2032 coin cell directly. Only use a 9V battery if you have a proper resistor wired in series.`,
        whyItFits:
          "Protects your electronic components from burnout and keeps voltages safe.",
        whatIsNeeded: "1.5V AA/AAA battery or 220Ω resistor with 9V battery",
        suggestedFollowUps: [
          "How do I connect a 1.5V battery?",
          "What is a resistor?",
          "Show me the next step",
        ],
      }
    }

    // Task-specific substitution check: Needle / Pin / Toothpick / Compass
    if (
      q.includes("needle") ||
      q.includes("pin") ||
      q.includes("toothpick") ||
      q.includes("compass")
    ) {
      const isSewingTask =
        stepText.includes("sew") ||
        stepText.includes("stitch") ||
        stepText.includes("thread") ||
        stepText.includes("armband") ||
        stepText.includes("fabric") ||
        stepText.includes("cloth")

      if (isSewingTask) {
        return {
          kind: "CONVERSATIONAL_EXPLANATION",
          directAnswer: `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Safety pins, toothpicks, compass points, and paperclips CANNOT serve as universal substitutes for a sewing needle—they will snag, rip the cloth, and cannot pull thread smoothly. Safe alternative: Use fabric adhesive, double-sided cloth tape, or fold and temporarily secure with closed safety pins under adult supervision. If stitching is required, pause until a proper blunt tapestry or sewing needle is available.`,
          whyItFits:
            "Honest, task-appropriate material advice that avoids damaging your project.",
          whatIsNeeded: "Fabric adhesive, cloth tape, or blunt sewing needle",
          suggestedFollowUps: [
            "How do I use fabric tape instead?",
            "Can I pause this project?",
            "Show me the next step",
          ],
        }
      }

      if (q.includes("toothpick")) {
        return {
          kind: "CONVERSATIONAL_EXPLANATION",
          directAnswer: `⚠️ Safety Warning for Step ${stepNum} ("${stepTitle}"): A wooden toothpick is NOT a safe substitute for puncturing plastic bottles or caps. Toothpicks snap easily under pressure, risking splintering and finger injury. Use a metal safety pin with adult help, and always place the cap flat on a firm wooden cutting board. Never hold the plastic in your palm.`,
          whyItFits: "Prevents puncture slips and broken toothpick splinters.",
          whatIsNeeded: "Metal safety pin and wooden cutting board",
          suggestedFollowUps: [
            "Can I ask an adult to help drill or heat a pin?",
            "Can I use cardboard instead?",
            "Show me the next step",
          ],
        }
      }

      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": To poke a small hole in plastic, you can safely use an unfolded paperclip or a safety pin. ⚠️ Safety Warning: A wooden toothpick is too soft and will snap in plastic. Place the cap flat against a firm wooden cutting board and press down—never in your open palm. Ask an adult for help if the plastic is thick.`,
        whyItFits: "Uses safe everyday household items available in any home.",
        whatIsNeeded: "Safety pin or paperclip, wooden cutting board",
        timeAndCost: "Takes 2–5 minutes",
        suggestedFollowUps: [
          "How do I know if the hole is the right size?",
          "Can I use cardboard instead?",
          "Show me the next step",
        ],
      }
    }

    // Task-specific substitution check: Glue / Tape
    if (q.includes("glue") || q.includes("tape") || q.includes("paste")) {
      const isElectrical =
        stepText.includes("circuit") ||
        stepText.includes("wire") ||
        stepText.includes("battery") ||
        stepText.includes("led") ||
        stepText.includes("cell")

      if (isElectrical) {
        return {
          kind: "CONVERSATIONAL_EXPLANATION",
          directAnswer: `For electrical Step ${stepNum} ("${stepTitle}") of "${actTitle}": Do NOT use flour paste, school PVA glue, or wet adhesive on wires or battery contacts, as moisture causes short circuits and stops current flow. Safe substitute: Fasten bare wire contacts tightly against the battery using a tight rubber band, a spring wooden clothespeg, or dry electrical insulation tape.`,
          whyItFits:
            "Prevents short-circuits and ensures safe electrical continuity.",
          whatIsNeeded: "Rubber band, wooden clothespeg, or electrical tape",
          suggestedFollowUps: [
            "How should I position the wires?",
            "What if the LED doesn't light up?",
            "Continue safely",
          ],
        }
      }

      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": You can safely use homemade flour-water paste (2 spoons wheat flour + 1 spoon water mixed into a smooth paste; takes 15 min to dry). Alternative: Interlocking notch-and-slot cuts (cutting small 5mm matching slits into both pieces so they slide together and lock firmly with zero glue!). This makes your mechanism modular and reusable.`,
        whyItFits:
          "Zero-cost household adhesive or glue-free interlocking joinery.",
        whatIsNeeded: "Wheat flour paste or scissors for notch cuts",
        timeAndCost: "Takes 5–15 minutes",
        suggestedFollowUps: [
          "How do I make notch cuts?",
          "Can I use cardboard instead?",
          "Continue with this step",
        ],
      }
    }

    // Material substitution check: Cardboard
    if (q.includes("cardboard") || q.includes("box")) {
      const isHeavyMechanism =
        stepText.includes("servo") ||
        stepText.includes("gripper") ||
        stepText.includes("hydraulic") ||
        stepText.includes("arm") ||
        stepText.includes("lever")

      if (isHeavyMechanism) {
        return {
          kind: "CONVERSATIONAL_EXPLANATION",
          directAnswer: `For Step ${stepNum} ("${stepTitle}") of "${actTitle}": Thin cereal box card is too flexible for mechanical linkages and will bend under force. Safe substitute: Corrugated cardboard from shipping boxes or shoe boxes. If only cereal box card is available, glue two layers together first so the arm stays rigid.`,
          whyItFits:
            "Ensures the mechanical arm is rigid enough to transmit motion.",
          whatIsNeeded: "Corrugated shipping box card or doubled cereal card",
          suggestedFollowUps: [
            "How do I cut thick cardboard safely?",
            "What can I use for pivot pins?",
            "Continue with this step",
          ],
        }
      }

      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `Yes, you can definitely use cardboard for Step ${stepNum} ("${stepTitle}")! Clean cereal boxes, biscuit packaging, delivery cartons, or the back cover of an old notebook work great as sturdy flat supports.`,
        whyItFits: "Cardboard packaging is easy to cut, fold, and recycle.",
        whatIsNeeded: "Scrap cardboard from food cartons or old notebooks",
        timeAndCost: "Takes 5 minutes",
        suggestedFollowUps: [
          "How should I cut or fold it cleanly?",
          "What can I use if I do not have glue?",
          "Continue with this step",
        ],
      }
    }

    // Material substitution check: Cutting tools
    if (
      q.includes("knife") ||
      q.includes("blade") ||
      q.includes("scissor") ||
      q.includes("cut with")
    ) {
      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: `⚠️ Sharp Tool Safety for "${actTitle}": Never use exposed kitchen chef knives or razor blades for crafting. Safe alternatives: Use rounded-tip safety craft scissors, or score cardboard along a blunt metal ruler and fold-tear cleanly. If a heavy bottle or thick carton must be cut, ask an experienced adult to make the cut for you.`,
        whyItFits: "Non-negotiable youth safety guidelines.",
        whatIsNeeded: "Blunt metal ruler, safety scissors, or adult assistance",
        suggestedFollowUps: [
          "How do I score cardboard cleanly?",
          "Can I tear along a fold?",
          "Continue this step",
        ],
      }
    }

    // Tool maintenance & sharpening check
    if (
      q.includes("sharpen") ||
      q.includes("whetstone") ||
      (q.includes("stone") && stepText.includes("tool")) ||
      q.includes("burr") ||
      q.includes("rust")
    ) {
      if (
        q.includes("sharpen") ||
        q.includes("whetstone") ||
        q.includes("stone")
      ) {
        return {
          kind: "CONVERSATIONAL_EXPLANATION",
          directAnswer: `⚠️ Adult Supervision Required for "${actTitle}": Do NOT attempt freehand blade sharpening or aggressive grinding on your own. Beginner tool maintenance should focus on safe rust inspection, gentle cleaning with dry sand or cloth, and protective oiling. If a blade genuinely needs edge sharpening, have an experienced adult or blacksmith demonstrate on a proper whetstone.`,
          whyItFits:
            "Safety rule: Blade sharpening requires physical mentor supervision.",
          whatIsNeeded: "Dry cloth, dry sand, adult supervision",
          suggestedFollowUps: [
            "How do I clean rust safely?",
            "What kind of oil should I use?",
            "Continue safely",
          ],
        }
      }
    }

    // Word / Vocabulary explanation
    if (
      q.includes("word") ||
      q.includes("mean") ||
      q.includes("what is") ||
      q.includes("friction") ||
      q.includes("honing") ||
      q.includes("bevel") ||
      q.includes("fulcrum") ||
      q.includes("conductive")
    ) {
      let termAnswer = `In Step ${stepNum} ("${stepTitle}"): "Friction-fit" means sliding parts together tightly so they stay connected by friction without needing glue or screws.`
      if (q.includes("honing") || q.includes("bevel")) {
        termAnswer = `In Step ${stepNum} ("${stepTitle}"): "Bevel" is the angled sloping edge of a blade. "Honing" means polishing that edge on a smooth stone or ceramic mug base to remove tiny burrs.`
      } else if (q.includes("fulcrum") || q.includes("linkage")) {
        termAnswer = `In Step ${stepNum} ("${stepTitle}"): A "fulcrum" is the pivot point a lever turns on. A "linkage" is connected cardboard bars that transfer push or pull movement.`
      } else if (q.includes("conductive")) {
        termAnswer = `In Step ${stepNum} ("${stepTitle}"): "Conductive" means material (like copper wire or metal thread) that allows electricity to pass through easily.`
      }

      return {
        kind: "CONVERSATIONAL_EXPLANATION",
        directAnswer: termAnswer,
        whyItFits:
          "Explains technical terms in simple, plain everyday language.",
        suggestedFollowUps: [
          "What if the parts are too loose?",
          "Can I use tape to hold them?",
          "Continue with this step",
        ],
      }
    }

    // General step guidance
    const actionDesc =
      act?.stepAction || "Follow the step instructions at your own pace."
    return {
      kind: "CONVERSATIONAL_EXPLANATION",
      directAnswer: `Here is practical help for Step ${stepNum} ("${stepTitle}") of "${actTitle}":\n1. What to do: ${actionDesc}\n2. Substitute materials: You can use clean scrap paper, plastic bottles, or cardboard found at home.\n3. Take your time: You set your own pace!`,
      whyItFits: "Grounds your question directly in your active step.",
      whatIsNeeded: act?.stepMaterials
        ? `Materials: ${act.stepMaterials}`
        : "Basic household items",
      suggestedFollowUps: [
        "What can I use if I am missing a tool?",
        "Help me simplify this activity",
        "Continue to next step",
      ],
      proposedAction: {
        type: "RESUME_PROJECT",
        label: `Continue Step ${stepNum}: "${stepTitle}"`,
        ideaId: act?.ideaId || activeProj?.ideaId || "container-garden",
        stepIndex: act?.stepIndex ?? activeProj?.currentStep ?? 0,
        requiresConfirmation: false,
      },
    }
  }

  // General recommendation fallback
  const firstCat = request.catalogueSummary?.[0] || {
    id: "container-garden",
    title: "Build a small container garden",
    category: "growing",
    cost: "Free",
    time: "20–30 min",
    needs: ["Used plastic container", "Soil", "Seed cutting", "Water"],
  }

  return {
    kind: "ACTIVITY_RECOMMENDATION",
    directAnswer: `For starting at home, I recommend "${firstCat.title}". It takes about ${firstCat.time} and uses simple household items like ${firstCat.needs.slice(0, 3).join(", ")}.`,
    whyItFits:
      "Beginner-friendly practical activity using zero purchased equipment.",
    whatIsNeeded: firstCat.needs.join(", "),
    timeAndCost: `${firstCat.time} • ${firstCat.cost}`,
    proposedAction: {
      type: "NAVIGATE_TO_ACTIVITY",
      label: `Explore "${firstCat.title}"`,
      ideaId: firstCat.id,
      requiresConfirmation: false,
    },
    suggestedFollowUps: [
      "Show me activities I can finish in 30 minutes",
      "Find something using cardboard or paper",
      "How do I save an activity?",
    ],
  }
}

/**
 * HTTP Middleware handler for `POST /api/companion/chat`.
 */
export async function handleCompanionChatRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  // Only accept POST
  if (req.method !== "POST") {
    res.statusCode = 405
    res.setHeader("Content-Type", "application/json")
    res.end(
      JSON.stringify({
        error: "METHOD_NOT_ALLOWED",
        message: "Only POST requests are supported",
      }),
    )
    return
  }

  // Check API key presence
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    res.statusCode = 503
    res.setHeader("Content-Type", "application/json")
    res.end(
      JSON.stringify({
        error: "MISSING_API_KEY",
        message:
          "Gemini API key is not configured on the server. Set GEMINI_API_KEY in your .env file.",
      }),
    )
    return
  }

  // Core processing logic shared by streaming (Vite Connect) and pre-parsed (Vercel Serverless) requests
  const executeCompanionLogic = async (parsedBody: any) => {
    const validation = validateRequestBody(parsedBody)
    if (!validation.valid) {
      res.statusCode = 400
      res.setHeader("Content-Type", "application/json")
      res.end(
        JSON.stringify({
          error: "VALIDATION_FAILED",
          message: validation.error,
        }),
      )
      return
    }

    const modelName =
      process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite"
    let result = await callGeminiCompanion(
      validation.request,
      apiKey,
      modelName,
      12000,
    )

    // Only retry alternate model on transient 503 service overload or network error (NEVER on 429 quota exhaustion)
    if (
      !result.success &&
      result.status !== 429 &&
      modelName !== "gemini-3.5-flash-lite"
    ) {
      const fallbackResult = await callGeminiCompanion(
        validation.request,
        apiKey,
        "gemini-3.5-flash-lite",
        10000,
      )
      if (fallbackResult.success) {
        result = fallbackResult
      }
    }

    if (!result.success) {
      const isRateLimited = result.status === 429
      // Clean diagnostic logging without API keys, base64 images, or user PII
      console.log(
        `[CompanionHandler] Gemini API ${
          isRateLimited
            ? "quota exceeded (HTTP 429)"
            : "unavailable (HTTP " + (result.status || 502) + ")"
        }. Serving grounded predictable fallback response.`,
      )

      const fallbackData = buildPredictableFallbackResponse(
        validation.request,
        isRateLimited ? "RATE_LIMITED" : "SERVICE_UNAVAILABLE",
      )

      res.statusCode = 200
      res.setHeader("Content-Type", "application/json")
      res.end(
        JSON.stringify({
          success: true,
          data: fallbackData,
          isFallback: true,
          rateLimited: isRateLimited,
        }),
      )
      return
    }

    res.statusCode = 200
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify({ success: true, data: result.response }))
  }

  // Support pre-parsed req.body (standard in Vercel Serverless Functions)
  if ((req as any).body) {
    let parsedBody = (req as any).body
    if (typeof parsedBody === "string") {
      try {
        parsedBody = JSON.parse(parsedBody)
      } catch {
        res.statusCode = 400
        res.setHeader("Content-Type", "application/json")
        res.end(
          JSON.stringify({
            error: "INVALID_JSON",
            message: "Malformed JSON payload",
          }),
        )
        return
      }
    }
    await executeCompanionLogic(parsedBody)
    return
  }

  // Fallback to stream reading (standard in Vite Connect middleware)
  let bodyBuffer = ""
  if (typeof req.setEncoding === "function") {
    req.setEncoding("utf8")
  }

  const maxBodyLength = 4 * 1024 * 1024 // 4MB
  let bodyTooLarge = false

  req.on("data", (chunk) => {
    bodyBuffer += chunk
    if (bodyBuffer.length > maxBodyLength) {
      bodyTooLarge = true
      req.destroy()
    }
  })

  req.on("end", async () => {
    if (bodyTooLarge) {
      res.statusCode = 413
      res.setHeader("Content-Type", "application/json")
      res.end(
        JSON.stringify({
          error: "PAYLOAD_TOO_LARGE",
          message: "Request body exceeded 4MB limit",
        }),
      )
      return
    }

    let parsedBody: any
    try {
      parsedBody = JSON.parse(bodyBuffer)
    } catch {
      res.statusCode = 400
      res.setHeader("Content-Type", "application/json")
      res.end(
        JSON.stringify({
          error: "INVALID_JSON",
          message: "Malformed JSON payload",
        }),
      )
      return
    }

    await executeCompanionLogic(parsedBody)
  })
}
