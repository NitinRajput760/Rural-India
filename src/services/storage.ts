import type {
  StoredAppData,
  UserProfile,
  UserSituation,
  UserReflections,
  UserPreferences,
  PlanStep,
  UserProject,
  ProjectStatus,
} from "@/types"
import { ideas, planForIdea } from "@/data/ideas"

export const STORAGE_KEY = "emd_app_data_v1"
export const CURRENT_SCHEMA_VERSION = 2

function generateLocalUserId(): string {
  try {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return `usr_${crypto.randomUUID().slice(0, 8)}`
    }
  } catch {
    // Fallback if crypto is unavailable
  }
  return `usr_${Math.random().toString(36).slice(2, 10)}`
}

/**
 * Returns safe default application state for brand new users.
 * Important: A new user has NO active or preselected project until they choose one.
 */
export function getSafeDefaultData(): StoredAppData {
  const now = new Date().toISOString()

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile: {
      id: generateLocalUserId(),
      name: "",
      ageRange: "",
      language: "English",
      isAnonymous: true,
      hasCompletedWelcome: false,
      hasCompletedOnboarding: false,
      onboardingStep: 1,
      createdAt: now,
      updatedAt: now,
    },
    interests: {
      selected: [],
      other: "",
    },
    abilities: {
      selected: [],
      note: "",
    },
    situation: {
      time: "",
      budget: "",
      devices: "",
      tools: "",
      resources: [],
      internet: "",
      place: "",
      help: "",
    },
    savedIdeaIds: [],
    savedPlan: false,
    activeIdeaId: null,
    projects: {},
    activePlan: [],
    simplifiedPlan: false,
    currentStep: 0,
    projectPaused: false,
    hasStartedProject: false,
    completedProjectIds: [],
    reflections: {
      enjoyed: "",
      difficult: "",
      learned: "",
      next: "Continue this activity",
    },
    preferences: {
      language: "English",
      accessibility: {
        largerText: false,
        reducedMotion: false,
        simpleLanguage: true,
      },
      privacy: {
        saveOnDevice: true,
        usageData: false,
      },
    },
    conversations: {},
    activeConversationId: null,
    generatedActivities: {},
    chatMessages: [],
    feedback: [],
    lastSyncedAt: null,
  }
}

/**
 * Validates, repairs, and migrates raw data to a guaranteed-safe StoredAppData.
 * Handles schema v1 -> v2 migration safely preserving existing progress.
 */
export function validateAndMigrateData(raw: unknown): StoredAppData {
  const fallback = getSafeDefaultData()

  if (!raw || typeof raw !== "object") {
    return fallback
  }

  const obj = raw as Record<string, unknown>

  // Profile validation
  const rawProfile = obj.profile as Record<string, unknown> || {}
  const profile: UserProfile = {
    id:
      typeof rawProfile.id === "string" && rawProfile.id.length > 0
        ? rawProfile.id
        : fallback.profile.id,
    name: typeof rawProfile.name === "string" ? rawProfile.name.trim() : "",
    ageRange:
      typeof rawProfile.ageRange === "string" ? rawProfile.ageRange : "",
    language:
      typeof rawProfile.language === "string" && rawProfile.language.length > 0
        ? rawProfile.language
        : typeof (obj.preferences as Record<string, unknown>)?.language ===
            "string"
          ? String((obj.preferences as Record<string, unknown>).language)
          : fallback.profile.language,
    isAnonymous:
      typeof rawProfile.isAnonymous === "boolean"
        ? rawProfile.isAnonymous
        : true,
    hasCompletedWelcome:
      typeof rawProfile.hasCompletedWelcome === "boolean"
        ? rawProfile.hasCompletedWelcome
        : false,
    hasCompletedOnboarding:
      typeof rawProfile.hasCompletedOnboarding === "boolean"
        ? rawProfile.hasCompletedOnboarding
        : false,
    onboardingStep:
      typeof rawProfile.onboardingStep === "number" &&
      !isNaN(rawProfile.onboardingStep)
        ? Math.max(1, Math.min(4, Math.floor(rawProfile.onboardingStep)))
        : 1,
    createdAt:
      typeof rawProfile.createdAt === "string"
        ? rawProfile.createdAt
        : fallback.profile.createdAt,
    updatedAt: new Date().toISOString(),
  }

  // Interests validation
  const rawInterests = obj.interests as Record<string, unknown> || {}
  const selectedInterests = Array.isArray(rawInterests.selected)
    ? rawInterests.selected.filter(
        (item): item is string => typeof item === "string",
      )
    : []
  const otherInterest =
    typeof rawInterests.other === "string" ? rawInterests.other : ""

  // Abilities validation
  const rawAbilities = obj.abilities as Record<string, unknown> || {}
  const selectedAbilities = Array.isArray(rawAbilities.selected)
    ? rawAbilities.selected.filter(
        (item): item is string => typeof item === "string",
      )
    : []
  const abilityNote =
    typeof rawAbilities.note === "string" ? rawAbilities.note : ""

  // Situation validation
  const rawSituation = obj.situation as Record<string, unknown> || {}
  const situation: UserSituation = {
    time: typeof rawSituation.time === "string" ? rawSituation.time : "",
    budget: typeof rawSituation.budget === "string" ? rawSituation.budget : "",
    devices:
      typeof rawSituation.devices === "string" ? rawSituation.devices : "",
    tools: typeof rawSituation.tools === "string" ? rawSituation.tools : "",
    resources: Array.isArray(rawSituation.resources)
      ? rawSituation.resources.filter(
          (item): item is string => typeof item === "string",
        )
      : [],
    internet:
      typeof rawSituation.internet === "string" ? rawSituation.internet : "",
    place: typeof rawSituation.place === "string" ? rawSituation.place : "",
    help: typeof rawSituation.help === "string" ? rawSituation.help : "",
  }

  // Saved ideas validation
  const savedIdeaIds = Array.isArray(obj.savedIdeaIds)
    ? obj.savedIdeaIds.filter((id): id is string => typeof id === "string")
    : []
  const savedPlan =
    typeof obj.savedPlan === "boolean" ? obj.savedPlan : fallback.savedPlan

  // Completed projects validation
  const completedProjectIds = Array.isArray(obj.completedProjectIds)
    ? obj.completedProjectIds.filter(
        (id): id is string => typeof id === "string",
      )
    : []

  // Reflections validation
  const rawReflections = obj.reflections as Record<string, unknown> || {}
  const reflections: UserReflections = {
    enjoyed:
      typeof rawReflections.enjoyed === "string"
        ? rawReflections.enjoyed
        : fallback.reflections.enjoyed,
    difficult:
      typeof rawReflections.difficult === "string"
        ? rawReflections.difficult
        : fallback.reflections.difficult,
    learned:
      typeof rawReflections.learned === "string"
        ? rawReflections.learned
        : fallback.reflections.learned,
    next:
      typeof rawReflections.next === "string"
        ? rawReflections.next
        : fallback.reflections.next,
  }

  // Projects map validation & migration
  const projects: Record<string, UserProject> = {}
  const rawProjects = obj.projects as Record<string, unknown> || {}

  // Parse existing projects map
  for (const [key, rawProj] of Object.entries(rawProjects)) {
    if (!rawProj || typeof rawProj !== "object") continue
    const p = rawProj as Record<string, unknown>
    const ideaId = typeof p.ideaId === "string" ? p.ideaId : key
    const ideaDef = ideas.find((i) => i.id === ideaId)
    if (!ideaDef) continue

    const validStatuses: ProjectStatus[] = [
      "not-started",
      "in-progress",
      "paused",
      "completed",
    ]
    const status: ProjectStatus = validStatuses.includes(
      p.status as ProjectStatus,
    )
      ? p.status as ProjectStatus
      : completedProjectIds.includes(ideaId)
        ? "completed"
        : Boolean(p.isPaused)
          ? "paused"
          : "in-progress"

    const simplified = typeof p.simplified === "boolean" ? p.simplified : false
    let customPlan: PlanStep[]
    if (Array.isArray(p.customPlan) && p.customPlan.length > 0) {
      customPlan = p.customPlan
        .filter(
          (s): s is PlanStep =>
            s &&
            typeof s === "object" &&
            typeof s.title === "string" &&
            typeof s.action === "string",
        )
        .map((s) => ({
          title: String(s.title),
          action: String(s.action),
          materials: typeof s.materials === "string" ? s.materials : "",
          time: typeof s.time === "string" ? s.time : "",
          alternative: typeof s.alternative === "string" ? s.alternative : "",
        }))
      if (customPlan.length === 0) customPlan = planForIdea(ideaId)
    } else {
      customPlan = planForIdea(ideaId)
    }

    const totalSteps = simplified
      ? Math.min(2, customPlan.length)
      : Math.max(1, customPlan.length)
    const currentStep =
      typeof p.currentStep === "number" && !isNaN(p.currentStep)
        ? Math.max(0, Math.min(Math.floor(p.currentStep), totalSteps - 1))
        : 0

    const rawProjRefl = p.reflections as Record<string, unknown> || {}
    const projReflections: UserReflections = {
      enjoyed:
        typeof rawProjRefl.enjoyed === "string" ? rawProjRefl.enjoyed : "",
      difficult:
        typeof rawProjRefl.difficult === "string" ? rawProjRefl.difficult : "",
      learned:
        typeof rawProjRefl.learned === "string" ? rawProjRefl.learned : "",
      next:
        typeof rawProjRefl.next === "string"
          ? rawProjRefl.next
          : "Continue this activity",
    }

    // Dual-plan preservation validation & versioned migration
    const defaultFullPlan = planForIdea(ideaId)
    const originalPlan: PlanStep[] =
      Array.isArray(p.originalPlan) && p.originalPlan.length > 0
        ? p.originalPlan as PlanStep[]
        : customPlan.length > 2
          ? customPlan
          : defaultFullPlan

    const simplifiedPlan: PlanStep[] =
      Array.isArray(p.simplifiedPlan) && p.simplifiedPlan.length > 0
        ? p.simplifiedPlan as PlanStep[]
        : originalPlan.slice(0, 2)

    const selectedPlanVersion: "original" | "simplified" =
      p.selectedPlanVersion === "simplified" || simplified
        ? "simplified"
        : "original"

    const originalStep =
      typeof p.originalStep === "number" && !isNaN(p.originalStep)
        ? Math.max(
            0,
            Math.min(Math.floor(p.originalStep), originalPlan.length - 1),
          )
        : selectedPlanVersion === "original"
          ? currentStep
          : 0

    const simplifiedStep =
      typeof p.simplifiedStep === "number" && !isNaN(p.simplifiedStep)
        ? Math.max(
            0,
            Math.min(Math.floor(p.simplifiedStep), simplifiedPlan.length - 1),
          )
        : selectedPlanVersion === "simplified"
          ? currentStep
          : 0

    projects[ideaId] = {
      ideaId,
      title: typeof p.title === "string" ? p.title : ideaDef.title,
      eyebrow: typeof p.eyebrow === "string" ? p.eyebrow : ideaDef.eyebrow,
      status,
      currentStep,
      totalSteps,
      simplified,
      customPlan,
      originalPlan,
      simplifiedPlan,
      selectedPlanVersion,
      originalStep,
      simplifiedStep,
      reflections: projReflections,
      startedAt:
        typeof p.startedAt === "string"
          ? p.startedAt
          : new Date().toISOString(),
      lastUpdatedAt:
        typeof p.lastUpdatedAt === "string"
          ? p.lastUpdatedAt
          : new Date().toISOString(),
      completedAt:
        typeof p.completedAt === "string"
          ? p.completedAt
          : status === "completed"
            ? new Date().toISOString()
            : undefined,
    }
  }

  // Schema v1 migration: if user had active project in v1 but no projects map
  const v1HasStarted =
    Boolean(obj.hasStartedProject) || Boolean(obj.activeIdeaId)
  const rawActiveIdeaId =
    typeof obj.activeIdeaId === "string" ? obj.activeIdeaId : null

  if (rawActiveIdeaId && !projects[rawActiveIdeaId]) {
    const match =
      ideas.find((i) => i.id === rawActiveIdeaId) ||
      {
        id: rawActiveIdeaId,
        title: rawActiveIdeaId
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" "),
        eyebrow: "Active project",
        description: "",
        fit: "",
        time: "",
        cost: "",
        place: "",
        needs: [],
        experiment: "",
        caution: "",
      } as typeof ideas[0]

    const v1Plan =
      Array.isArray(obj.activePlan) && obj.activePlan.length > 0
        ? obj.activePlan as PlanStep[]
        : planForIdea(match.id)
    const v1Simplified = Boolean(obj.simplifiedPlan)
    const v1Step =
      typeof obj.currentStep === "number" ? Math.max(0, obj.currentStep) : 0
    const v1Paused = Boolean(obj.projectPaused)
    const isCompleted = completedProjectIds.includes(match.id)

    projects[match.id] = {
      ideaId: match.id,
      title: match.title,
      eyebrow: match.eyebrow,
      status: isCompleted ? "completed" : v1Paused ? "paused" : "in-progress",
      currentStep: v1Step,
      totalSteps: v1Simplified
        ? Math.min(2, v1Plan.length)
        : Math.max(1, v1Plan.length),
      simplified: v1Simplified,
      customPlan: v1Plan,
      originalPlan: planForIdea(match.id),
      simplifiedPlan: planForIdea(match.id).slice(0, 2),
      reflections,
      startedAt: profile.createdAt,
      lastUpdatedAt: profile.updatedAt,
      completedAt: isCompleted ? new Date().toISOString() : undefined,
    }
  }

  // Active idea ID validation
  let activeIdeaId: string | null = null
  if (
    rawActiveIdeaId &&
    ideas.some((i) => i.id === rawActiveIdeaId) &&
    (projects[rawActiveIdeaId] || v1HasStarted)
  ) {
    activeIdeaId = rawActiveIdeaId
  } else {
    // If there are projects, default active to the most recently updated in-progress or paused project
    const projectList = Object.values(projects)
    const activeOrPaused = projectList.filter(
      (p) => p.status === "in-progress" || p.status === "paused",
    )
    if (activeOrPaused.length > 0) {
      activeOrPaused.sort(
        (a, b) =>
          new Date(b.lastUpdatedAt).getTime() -
          new Date(a.lastUpdatedAt).getTime(),
      )
      activeIdeaId = activeOrPaused[0].ideaId
    } else if (projectList.length > 0) {
      activeIdeaId = projectList[0].ideaId
    } else {
      activeIdeaId = null // Clean new user
    }
  }

  const hasStartedProject = Object.keys(projects).length > 0

  // Active project derived values
  const activeProj = activeIdeaId ? projects[activeIdeaId] : null
  const activePlan = activeProj
    ? activeProj.customPlan
    : activeIdeaId
      ? planForIdea(activeIdeaId)
      : []
  const simplifiedPlan = activeProj ? activeProj.simplified : false
  const currentStep = activeProj ? activeProj.currentStep : 0
  const projectPaused = activeProj ? activeProj.status === "paused" : false

  // Preferences validation
  const rawPreferences = obj.preferences as Record<string, unknown> || {}
  const rawAccess =
    rawPreferences.accessibility as Record<string, unknown> || {}
  const rawPrivacy = rawPreferences.privacy as Record<string, unknown> || {}

  const preferences: UserPreferences = {
    language:
      typeof rawPreferences.language === "string"
        ? rawPreferences.language
        : fallback.preferences.language,
    accessibility: {
      largerText:
        typeof rawAccess.largerText === "boolean"
          ? rawAccess.largerText
          : fallback.preferences.accessibility.largerText,
      reducedMotion:
        typeof rawAccess.reducedMotion === "boolean"
          ? rawAccess.reducedMotion
          : fallback.preferences.accessibility.reducedMotion,
      simpleLanguage:
        typeof rawAccess.simpleLanguage === "boolean"
          ? rawAccess.simpleLanguage
          : fallback.preferences.accessibility.simpleLanguage,
    },
    privacy: {
      saveOnDevice:
        typeof rawPrivacy.saveOnDevice === "boolean"
          ? rawPrivacy.saveOnDevice
          : fallback.preferences.privacy.saveOnDevice,
      usageData:
        typeof rawPrivacy.usageData === "boolean"
          ? rawPrivacy.usageData
          : fallback.preferences.privacy.usageData,
    },
  }

  // Chat messages validation (legacy single-thread)
  const chatMessages = Array.isArray(obj.chatMessages)
    ? obj.chatMessages.filter(
        (msg): msg is {
          role: "user" | "assistant"
          text: string
        } =>
          Boolean(
            msg &&
              typeof msg === "object" &&
              (msg.role === "user" || msg.role === "assistant") &&
              typeof msg.text === "string",
          ),
      )
    : []

  // Multi-conversation history validation & safe migration
  const rawConvs = obj.conversations as Record<string, unknown> || {}
  const conversations: Record<string, import("@/types").ChatConversation> = {}

  if (rawConvs && typeof rawConvs === "object") {
    for (const [convId, rawConv] of Object.entries(rawConvs)) {
      if (!rawConv || typeof rawConv !== "object") continue
      const c = rawConv as Record<string, unknown>
      const id = typeof c.id === "string" && c.id.trim() ? c.id : convId
      const title =
        typeof c.title === "string" && c.title.trim()
          ? c.title.trim()
          : "Discovery Chat"
      const createdAt =
        typeof c.createdAt === "string" ? c.createdAt : new Date().toISOString()
      const lastUpdatedAt =
        typeof c.lastUpdatedAt === "string" ? c.lastUpdatedAt : createdAt

      const rawMsgs = Array.isArray(c.messages) ? c.messages : []
      const validMsgs: import("@/types").ChatMessage[] = []

      for (let i = 0; i < rawMsgs.length; i++) {
        const m = rawMsgs[i]
        if (!m || typeof m !== "object") continue
        const mObj = m as Record<string, unknown>
        if (
          (mObj.role === "user" || mObj.role === "assistant") &&
          typeof mObj.text === "string"
        ) {
          validMsgs.push({
            id:
              typeof mObj.id === "string" && mObj.id.trim()
                ? mObj.id
                : `msg_${id}_${i}`,
            role: mObj.role,
            text: mObj.text,
            timestamp:
              typeof mObj.timestamp === "string"
                ? mObj.timestamp
                : lastUpdatedAt,
            suggestions: Array.isArray(mObj.suggestions)
              ? mObj.suggestions.filter(
                  (s): s is string => typeof s === "string",
                )
              : undefined,
            relatedIdeaId:
              typeof mObj.relatedIdeaId === "string"
                ? mObj.relatedIdeaId
                : undefined,
            isSimulated:
              typeof mObj.isSimulated === "boolean"
                ? mObj.isSimulated
                : mObj.role === "assistant",
            attachment:
              mObj.attachment && typeof mObj.attachment === "object"
                ? mObj.attachment as import("@/types").ImageAttachment
                : undefined,
            activityContext:
              mObj.activityContext && typeof mObj.activityContext === "object"
                ? mObj.activityContext as import("@/types").ActivityHelpContext
                : undefined,
          })
        }
      }

      conversations[id] = {
        id,
        title,
        createdAt,
        lastUpdatedAt,
        messages: validMsgs,
      }
    }
  }

  // Gracefully migrate legacy chatMessages if no conversations exist yet
  if (Object.keys(conversations).length === 0 && chatMessages.length > 0) {
    const legacyConvId = "conv_legacy_default"
    conversations[legacyConvId] = {
      id: legacyConvId,
      title: "Discovery Chat",
      createdAt: profile.createdAt,
      lastUpdatedAt: new Date().toISOString(),
      messages: chatMessages.map((m, idx) => ({
        id: `msg_legacy_${idx}`,
        role: m.role,
        text: m.text,
        timestamp: new Date().toISOString(),
        isSimulated: m.role === "assistant",
      })),
    }
  }

  // Active conversation ID validation
  let activeConversationId: string | null = null
  const rawActiveConvId =
    typeof obj.activeConversationId === "string"
      ? obj.activeConversationId
      : null

  if (rawActiveConvId && conversations[rawActiveConvId]) {
    activeConversationId = rawActiveConvId
  } else {
    const convList = Object.values(conversations)
    if (convList.length > 0) {
      convList.sort(
        (a, b) =>
          new Date(b.lastUpdatedAt).getTime() -
          new Date(a.lastUpdatedAt).getTime(),
      )
      activeConversationId = convList[0].id
    }
  }

  // Feedback validation
  const feedback = Array.isArray(obj.feedback)
    ? obj.feedback.filter(
        (f) =>
          f &&
          typeof f === "object" &&
          typeof f.id === "string" &&
          typeof f.message === "string",
      )
    : []

  // Generated Activities validation
  const rawGenActivities =
    obj.generatedActivities as Record<string, unknown> || {}
  const generatedActivities: Record<string, import("@/types").GeneratedActivity> =
    {}
  if (rawGenActivities && typeof rawGenActivities === "object") {
    for (const [gId, rawAct] of Object.entries(rawGenActivities)) {
      if (!rawAct || typeof rawAct !== "object") continue
      const act = rawAct as any
      if (typeof act.title === "string" && Array.isArray(act.steps)) {
        generatedActivities[gId] = act
      }
    }
  }

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile,
    interests: {
      selected: selectedInterests,
      other: otherInterest,
    },
    abilities: {
      selected: selectedAbilities,
      note: abilityNote,
    },
    situation,
    savedIdeaIds,
    savedPlan,
    activeIdeaId,
    projects,
    activePlan,
    simplifiedPlan,
    currentStep,
    projectPaused,
    hasStartedProject,
    completedProjectIds,
    reflections,
    preferences,
    conversations,
    activeConversationId,
    generatedActivities,
    chatMessages,
    feedback,
    lastSyncedAt:
      typeof obj.lastSyncedAt === "string" ? obj.lastSyncedAt : null,
  }
}

/**
 * Prepares the user's information into a structured recommendation profile
 * ready for future AI matching and personalised activity exploration.
 */
export function buildRecommendationProfile(
  data: StoredAppData,
): import("@/types").UserRecommendationProfile {
  const allInterests = [...data.interests.selected]
  if (data.interests.other && !allInterests.includes(data.interests.other)) {
    allInterests.push(data.interests.other)
  }

  // Derive suggested tags from interests & abilities
  const tags: string[] = []
  if (allInterests.some((i) => /making|repair|craft|tools/i.test(i))) {
    tags.push("hands-on", "making")
  }
  if (allInterests.some((i) => /farm|garden|plant|nature/i.test(i))) {
    tags.push("nature", "growing")
  }
  if (allInterests.some((i) => /cooking|food/i.test(i))) {
    tags.push("food", "daily-life")
  }
  if (allInterests.some((i) => /sport|movement|fitness/i.test(i))) {
    tags.push("active", "wellness")
  }
  if (tags.length === 0) {
    tags.push("beginner-friendly", "low-barrier")
  }

  // Find sample matched activity IDs based on available time & budget
  const sampleMatchedIdeaIds = ideas
    .filter((idea) => {
      if (
        /free/i.test(data.situation.budget) &&
        !/free/i.test(idea.cost) &&
        idea.costCategory !== "FREE_TO_START"
      ) {
        return false
      }
      return true
    })
    .map((i) => i.id)

  const recommendedCategory = tags[0] || "general"

  return {
    userId: data.profile.id,
    name: data.profile.name || "Explorer",
    language: data.profile.language || data.preferences.language,
    ageRange: data.profile.ageRange || "Not specified",
    interests: data.interests.selected,
    customInterests: data.interests.other ? [data.interests.other] : [],
    abilities: data.abilities.selected,
    customAbilities: data.abilities.note,
    situation: data.situation,
    tags,
    recommendedCategory,
    sampleMatchedIdeaIds:
      sampleMatchedIdeaIds.length > 0 ? sampleMatchedIdeaIds : [ideas[0].id],
    generatedAt: new Date().toISOString(),
  }
}

/**
 * Safely loads stored application data from localStorage.
 * Handles corrupt data, missing fields, or private mode gracefully.
 */
export function loadStoredData(): StoredAppData {
  if (typeof window === "undefined" || !window.localStorage) {
    return getSafeDefaultData()
  }

  try {
    const rawJson = window.localStorage.getItem(STORAGE_KEY)
    if (!rawJson) {
      const defaultState = getSafeDefaultData()
      // Check legacy welcome key
      const legacyEntered = window.localStorage.getItem("emd-entered")
      if (legacyEntered === "true") {
        defaultState.profile.hasCompletedWelcome = true
      }
      return defaultState
    }

    const parsed = JSON.parse(rawJson)
    return validateAndMigrateData(parsed)
  } catch (error) {
    console.warn(
      "[Explore, Make & Discover] Could not read local storage, using safe defaults:",
      error,
    )
    return getSafeDefaultData()
  }
}

/**
 * Safely saves application data to localStorage.
 * Respects user privacy setting (saveOnDevice).
 */
export function saveStoredData(data: StoredAppData): boolean {
  if (typeof window === "undefined" || !window.localStorage) {
    return false
  }

  // If user disabled saveOnDevice, clear storage instead of writing
  if (!data.preferences.privacy.saveOnDevice) {
    clearStoredData()
    return false
  }

  try {
    data.profile.updatedAt = new Date().toISOString()

    // Privacy & quota protection: strip heavy base64Data and data-URLs from persistent localStorage
    const sanitizedConversations: Record<string, import("@/types").ChatConversation> =
      {}
    if (data.conversations && typeof data.conversations === "object") {
      for (const [convId, conv] of Object.entries(data.conversations)) {
        sanitizedConversations[convId] = {
          ...conv,
          messages: conv.messages.map((m) => {
            if (m.attachment) {
              return {
                ...m,
                attachment: {
                  mimeType: m.attachment.mimeType,
                  fileName: m.attachment.fileName,
                  base64Data: "", // Stripped: never permanently stored in localStorage
                  previewUrl: undefined, // Stripped from persistent storage
                },
              }
            }
            return m
          }),
        }
      }
    }

    const payloadToStore = {
      ...data,
      conversations: sanitizedConversations,
    }

    const serialized = JSON.stringify(payloadToStore)
    window.localStorage.setItem(STORAGE_KEY, serialized)
    return true
  } catch (error) {
    console.warn(
      "[Explore, Make & Discover] Failed to save state to localStorage:",
      error,
    )
    return false
  }
}

/**
 * Clears stored application data from localStorage.
 */
export function clearStoredData(): void {
  if (typeof window === "undefined" || !window.localStorage) {
    return
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.localStorage.removeItem("emd-entered")
  } catch (error) {
    console.warn(
      "[Explore, Make & Discover] Failed to clear localStorage:",
      error,
    )
  }
}

/**
 * Exports stored data as a formatted JSON string (for backups or cloud sync).
 */
export function exportAppDataAsJson(data: StoredAppData): string {
  return JSON.stringify(data, null, 2)
}

/**
 * Imports application data from a JSON string with full validation.
 */
export function importAppDataFromJson(
  jsonString: string,
): StoredAppData | null {
  try {
    const parsed = JSON.parse(jsonString)
    return validateAndMigrateData(parsed)
  } catch {
    return null
  }
}
