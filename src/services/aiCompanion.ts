import { ideas, planForIdea } from "@/data/ideas"
import type {
  AssistantContext,
  UserProject,
  CompanionAIRequest,
  CompanionAIResponse,
  CompanionAppAction,
  CompanionActionType,
} from "@/types"
import { detectLanguage, detectScript } from "./language"

export interface AICompanionSuccessResult {
  success: true
  source: "gemini"
  response: CompanionAIResponse
  action?: CompanionAppAction
}

export interface AICompanionFallbackResult {
  success: false
  source: "basic"
  error: string
}

export type AICompanionResult = AICompanionSuccessResult | AICompanionFallbackResult

const ALLOWED_ACTION_TYPES: CompanionActionType[] = [
  "NAVIGATE_TO_ACTIVITY",
  "RESUME_PROJECT",
  "SWITCH_SIMPLIFIED_PLAN",
  "RESTORE_ORIGINAL_PLAN",
  "NAVIGATE_TO_SCREEN",
  "START_GENERATED_ACTIVITY",
]

/**
 * Prepares a privacy-preserving, minimal request payload for the AI companion backend.
 */
export function buildCompanionAIRequest(
  query: string,
  context: AssistantContext,
  options?: {
    imageAttachment?: CompanionAIRequest["imageAttachment"]
    activityContext?: CompanionAIRequest["activityContext"]
  },
): CompanionAIRequest {
  const languagePreference = detectLanguage(
    query,
    context.userProfile?.language,
  )
  const script = detectScript(query)

  // Minimal situation without any PII
  const situation = {
    time: context.userProfile?.situation.time || "",
    budget: context.userProfile?.situation.budget || "",
    devices: context.userProfile?.situation.devices || "",
    tools: context.userProfile?.situation.tools || "",
    resources: context.userProfile?.situation.resources || [],
    internet: context.userProfile?.situation.internet || "",
    place: context.userProfile?.situation.place || "",
  }

  // Active project metadata without private reflections
  const activeProject = context.activeProject
    ? {
        ideaId: context.activeProject.ideaId,
        title: context.activeProject.title,
        currentStep: context.activeProject.currentStep,
        totalSteps: context.activeProject.totalSteps,
        simplified: false, // Default unless specified
      }
    : null

  // Summarize 8 catalogue items strictly
  const catalogueSummary = ideas.map((idea) => ({
    id: idea.id,
    title: idea.title,
    category: idea.category || "craft",
    costCategory: idea.costCategory || "FREE_TO_START",
    cost: idea.cost,
    time: idea.time,
    needs: idea.needs.slice(0, 4),
  }))

  const imageAttachment = options?.imageAttachment
  const activityContext =
    options?.activityContext ||
    (context.activityHelpContext
      ? {
          ideaId: context.activityHelpContext.ideaId,
          activityTitle: context.activityHelpContext.activityTitle,
          stepIndex: context.activityHelpContext.stepIndex,
          stepTitle: context.activityHelpContext.stepTitle,
          stepAction: context.activityHelpContext.stepAction,
          stepMaterials: context.activityHelpContext.stepMaterials,
        }
      : undefined)

  return {
    query,
    languagePreference,
    script,
    situation,
    selectedInterests: context.userProfile?.interests || [],
    selectedAbilities: context.userProfile?.abilities || [],
    currentScreen: context.currentScreen || "/",
    activeProject,
    catalogueSummary,
    imageAttachment,
    activityContext,
  }
}

/**
 * Validates and converts the AI's proposed action into an app action.
 * Discards any action referencing an unknown activity ID or invalid action type.
 */
export function validateProposedAction(
  proposedAction?: CompanionAIResponse["proposedAction"],
  projects: Record<string, UserProject> = {},
  fallbackGeneratedActivity?: import("@/types").GeneratedActivity,
): CompanionAppAction | undefined {
  if (!proposedAction || typeof proposedAction !== "object") return undefined

  if (!ALLOWED_ACTION_TYPES.includes(proposedAction.type)) {
    return undefined
  }

  // Handle dynamic generated activity action
  if (proposedAction.type === "START_GENERATED_ACTIVITY") {
    const gen = proposedAction.generatedActivity || fallbackGeneratedActivity
    return {
      id: `action_ai_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      label:
        proposedAction.label || `Start "${gen?.title || "Custom Activity"}"`,
      type: "START_GENERATED_ACTIVITY",
      payload: {
        ideaId: gen?.id,
        generatedActivity: gen,
      },
      requiresConfirmation: Boolean(proposedAction.requiresConfirmation),
      confirmationPrompt: proposedAction.confirmationPrompt,
    }
  }

  // Activity ID validation for catalogue actions
  const validIdeaIds = new Set(ideas.map((i) => i.id))
  if (proposedAction.ideaId && !validIdeaIds.has(proposedAction.ideaId)) {
    // Hallucinated activity ID: silently drop action to protect client state
    return undefined
  }

  const idea = proposedAction.ideaId
    ? ideas.find((i) => i.id === proposedAction.ideaId)
    : undefined

  // Determine confirmation requirement
  const isStateMutating =
    proposedAction.type === "SWITCH_SIMPLIFIED_PLAN" ||
    proposedAction.type === "RESTORE_ORIGINAL_PLAN"

  const requiresConfirmation =
    proposedAction.requiresConfirmation !== undefined
      ? proposedAction.requiresConfirmation
      : isStateMutating

  // Validate step index dynamically against the specific activity's actual step count
  let validatedStepIndex: number | undefined = undefined
  if (typeof proposedAction.stepIndex === "number") {
    // 1. Must be a non-negative integer
    if (
      !Number.isInteger(proposedAction.stepIndex) ||
      proposedAction.stepIndex < 0
    ) {
      return undefined // Reject negative or non-integer indices
    }

    // 2. Determine actual step count for the referenced activity
    if (proposedAction.ideaId) {
      const activeProj = projects[proposedAction.ideaId]
      const actualStepCount = activeProj
        ? activeProj.simplified
          ? activeProj.simplifiedPlan?.length || 2
          : activeProj.customPlan?.length ||
            planForIdea(proposedAction.ideaId).length
        : planForIdea(proposedAction.ideaId).length

      // 3. Must be strictly less than the activity's actual step count (0-based)
      if (proposedAction.stepIndex >= actualStepCount) {
        return undefined // Reject out-of-range index
      }
      validatedStepIndex = proposedAction.stepIndex
    } else {
      // Step index supplied without an activity reference: cannot validate range, reject for safety
      return undefined
    }
  }

  // Validate screen path if action is NAVIGATE_TO_SCREEN
  let validatedScreenPath: string | undefined = undefined
  if (proposedAction.type === "NAVIGATE_TO_SCREEN") {
    const rawPath = proposedAction.screenPath?.trim() || ""
    const ALLOWED_SCREEN_PREFIXES = [
      "/discover",
      "/saved",
      "/projects",
      "/profile",
      "/journey",
      "/onboarding",
      "/home",
      "/welcome",
      "/ai",
    ]
    if (
      rawPath.startsWith("/") &&
      ALLOWED_SCREEN_PREFIXES.some((prefix) => rawPath.startsWith(prefix))
    ) {
      validatedScreenPath = rawPath
    } else {
      // Disallow external URLs or invalid paths
      return undefined
    }
  } else if (proposedAction.screenPath) {
    validatedScreenPath = proposedAction.screenPath
  }

  return {
    id: `action_ai_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    label:
      proposedAction.label || (idea ? `Open "${idea.title}"` : "View details"),
    type: proposedAction.type,
    payload: {
      ideaId: proposedAction.ideaId,
      stepIndex: validatedStepIndex,
      screenPath: validatedScreenPath,
      simplify: proposedAction.type === "SWITCH_SIMPLIFIED_PLAN",
    },
    requiresConfirmation,
    confirmationPrompt:
      proposedAction.confirmationPrompt ||
      (isStateMutating
        ? `Are you sure you want to change the plan for "${idea?.title || "this activity"}"?`
        : undefined),
    isExecuted: false,
  }
}

/**
 * Sends a sanitized query to the secure backend AI endpoint with a configurable timeout.
 * Returns either a validated Gemini response or a clear fallback signal.
 */
export async function sendCompanionAIQuery(
  query: string,
  context: AssistantContext,
  projects: Record<string, UserProject> = {},
  options: {
    timeoutMs?: number
    endpointUrl?: string
    imageAttachment?: CompanionAIRequest["imageAttachment"]
    activityContext?: CompanionAIRequest["activityContext"]
  } = {},
): Promise<AICompanionResult> {
  const timeoutMs =
    options.timeoutMs ?? (options.imageAttachment ? 12000 : 10000) // Generous timeout for multimodal & activity generation
  const endpoint = options.endpointUrl ?? "/api/companion/chat"

  const requestPayload = buildCompanionAIRequest(query, context, {
    imageAttachment: options.imageAttachment,
    activityContext: options.activityContext,
  })

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestPayload),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}))
      const errorMessage =
        errorJson?.message || `Server returned HTTP ${res.status}`
      return {
        success: false,
        source: "basic",
        error: errorMessage,
      }
    }

    const data = (await res.json()) as any

    if (
      !data ||
      !data.success ||
      !data.data ||
      typeof data.data.directAnswer !== "string"
    ) {
      return {
        success: false,
        source: "basic",
        error: "Malformed response payload from AI endpoint",
      }
    }

    const aiResponse: CompanionAIResponse = data.data
    if (data.isFallback) {
      return {
        success: false,
        source: "basic",
        error: "AI service temporarily unavailable; using basic helper.",
      }
    }

    const validatedAction = validateProposedAction(
      aiResponse.proposedAction,
      projects,
      aiResponse.generatedActivity,
    )

    return {
      success: true,
      source: "gemini",
      response: aiResponse,
      action: validatedAction,
    }
  } catch (err: any) {
    clearTimeout(timeoutId)
    const isTimeout = err.name === "AbortError" || err.name === "TimeoutError"
    return {
      success: false,
      source: "basic",
      error: isTimeout
        ? "AI response timed out after 10s"
        : err.message || "Network error",
    }
  }
}
