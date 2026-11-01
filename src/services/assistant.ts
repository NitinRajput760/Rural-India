import { ideas } from "@/data/ideas"
import type {
  AssistantContext,
  UserProject,
  CompanionAppAction,
  InterpretedIntentResult,
} from "@/types"
import { interpretAssistantRequest } from "./intent"

export interface AssistantResponsePayload {
  text: string
  relatedIdeaId?: string
  suggestions?: string[]
  action?: CompanionAppAction
  requiresConfirmation?: boolean
  interpretedResult?: InterpretedIntentResult
}

/**
 * Builds standard contextual prompt suggestions based on user context and current screen.
 */
export function getContextualPrompts(context: AssistantContext): string[] {
  const path = context.currentScreen.toLowerCase()

  // Screen-specific prompts for journey execution (Make plan / Try it)
  if (
    path.includes("/journey/5") ||
    path.includes("/journey/6") ||
    path.includes("/journey/4")
  ) {
    return [
      "Help me simplify this activity.",
      "What can I use if I do not have all materials?",
      "How much time will this take?",
      "Find something I can make at home.",
    ]
  }

  // Screen-specific prompts for My Projects
  if (path.includes("/projects") || context.activeProject) {
    return [
      "Suggest something similar to my previous project.",
      "Help me simplify this activity.",
      "Can I combine two of my interests?",
      "Show me activities I can finish in 30 minutes.",
    ]
  }

  // Screen-specific prompts for Discover
  if (path.includes("/discover")) {
    return [
      "Show me activities I can finish in 30 minutes.",
      "Find something I can make at home.",
      "Can I combine two of my interests?",
      "What beginner projects cost nothing?",
    ]
  }

  // General default suggested prompts
  return [
    "Find something I can make at home.",
    "Show me activities I can finish in 30 minutes.",
    "Can I combine two of my interests?",
    "Suggest something similar to my previous project.",
    "Help me simplify this activity.",
  ]
}

/**
 * Generates a rule-based simulated companion response grounded in the real catalogue
 * using the structured intent interpretation layer.
 */
export function generateSimulatedResponse(
  userText: string,
  context: AssistantContext,
  projects: Record<string, UserProject> = {},
): AssistantResponsePayload {
  // If user explicitly sent a photo inspection request without specific question in offline mode
  if (context.activityHelpContext && userText.includes("inspect this photo")) {
    const ctx = context.activityHelpContext
    const stepNum =
      ctx.stepIndex !== undefined ? `Step ${ctx.stepIndex + 1}` : "this step"
    const stepName = ctx.stepTitle ? ` ("${ctx.stepTitle}")` : ""

    const text = [
      `I can see you're working on "${ctx.activityTitle}" at ${stepNum}${stepName}.`,
      `Here is practical troubleshooting guidance for this step:`,
      `1. What to check: Inspect your ${ctx.stepMaterials || "materials"} to ensure everything is aligned, dry, and secure.`,
      `2. What might be going wrong: Loose joins, uneven folds, or air gaps are the most common snags here.`,
      `3. What you can try: Use scrap twine, rubber bands, or repurposed cardboard to reinforce any loose parts.`,
      `4. What to do next: ${ctx.stepAction || "Carefully re-test the fit and proceed with the step."}`,
    ].join("\n\n")

    return {
      text,
      relatedIdeaId: ctx.ideaId,
      suggestions: [
        "Help me simplify this activity.",
        "What can I use if I do not have all materials?",
        "Can I try an easier alternative?",
      ],
    }
  }

  const result = interpretAssistantRequest(userText, context, ideas, projects)

  // Format message text concisely and cleanly
  const messageLines: string[] = [result.response.directAnswer]

  if (result.response.whyItFits) {
    messageLines.push(`Why it fits: ${result.response.whyItFits}`)
  }

  if (result.response.whatIsNeeded) {
    messageLines.push(`What is needed: ${result.response.whatIsNeeded}`)
  }

  if (result.response.timeAndCost) {
    messageLines.push(`Time & Cost: ${result.response.timeAndCost}`)
  }

  if (result.response.nextActionPrompt) {
    messageLines.push(result.response.nextActionPrompt)
  }

  const text = messageLines.join("\n\n")

  // Generate dynamic follow-up suggestions based on intent
  let suggestions: string[] = []
  switch (result.intent) {
    case "RESUME_PROJECT":
      suggestions = [
        "Help me simplify this activity.",
        "Show me activities I can finish in 30 minutes.",
        "Suggest something similar to my previous project.",
      ]
      break
    case "SIMPLIFY_ACTIVITY":
      suggestions = [
        "What can I use if I do not have all materials?",
        "Show me activities I can finish in 30 minutes.",
        "Find something I can make at home.",
      ]
      break
    case "COMBINE_INTERESTS":
      suggestions = [
        "Find something I can make at home.",
        "Show me activities I can finish in 30 minutes.",
        "Suggest something similar to my previous project.",
      ]
      break
    case "FIND_SHORT_ACTIVITY":
      suggestions = [
        "Can I combine two of my interests?",
        "Find something I can make at home.",
        "What beginner projects cost nothing?",
      ]
      break
    case "FIND_LOW_COST_ACTIVITY":
      suggestions = [
        "Show me activities I can finish in 30 minutes.",
        "Can I combine two of my interests?",
        "Find something I can make at home.",
      ]
      break
    case "FIND_OFFLINE_ACTIVITY":
      suggestions = [
        "Find something I can make at home.",
        "Show me activities I can finish in 30 minutes.",
      ]
      break
    case "FIND_SIMILAR_ACTIVITY":
      suggestions = [
        "Help me simplify this activity.",
        "Can I combine two of my interests?",
        "Show me activities I can finish in 30 minutes.",
      ]
      break
    default:
      suggestions = [
        "Find something I can make at home.",
        "Show me activities I can finish in 30 minutes.",
        "Can I combine two of my interests?",
        "Suggest something similar to my previous project.",
      ]
      break
  }

  const primaryMatchedIdea = result.matchedActivities[0]

  return {
    text,
    relatedIdeaId: primaryMatchedIdea ? primaryMatchedIdea.id : undefined,
    suggestions,
    action: result.suggestedAction,
    requiresConfirmation: result.requiresConfirmation,
    interpretedResult: result,
  }
}
