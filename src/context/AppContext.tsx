import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
  type ReactNode,
} from "react"
import type {
  Idea,
  PlanStep,
  UserProfile,
  UserSituation,
  UserReflections,
  UserAccessibility,
  UserPrivacy,
  StoredAppData,
  UserProject,
  ChatMessage,
  ChatConversation,
  AssistantContext,
  GeneratedActivity,
} from "@/types"
import { ideas, planForIdea } from "@/data/ideas"
import {
  loadStoredData,
  saveStoredData,
  clearStoredData,
  getSafeDefaultData,
  buildRecommendationProfile,
} from "@/services/storage"
import { generateSimulatedResponse } from "@/services/assistant"
import { sendCompanionAIQuery } from "@/services/aiCompanion"

export function generatedActivityToIdea(ga: GeneratedActivity): Idea {
  return {
    id: ga.id,
    title: ga.title,
    eyebrow: ga.eyebrow || "Custom AI Activity",
    description: ga.description,
    fit: ga.whyItFits,
    time: ga.estimatedTime,
    cost: ga.costDescription,
    place: "At home / flexible",
    needs: ga.requiredMaterials,
    experiment: ga.steps[0] ? ga.steps[0].action : ga.description,
    caution:
      ga.safetyConsiderations ||
      "Take basic safety precautions and adult supervision when needed.",
    category: ga.category || "Making things",
    interests: [],
    skills: ga.prerequisiteSkills || [],
    learning: ga.learningOutcome,
    difficulty: ga.difficulty || "Beginner",
    internetRequired: false,
    materialsCategory: "Basic home items",
    costCategory: "USES_EXISTING_MATERIALS",
    requiredMaterials: ga.requiredMaterials,
    source: "ai_generated",
    generatedActivity: ga,
    plan: ga.steps.map((s) => ({
      title: s.title,
      action: s.action,
      materials: s.materials || "Household items",
      time: s.time || "10-15 min",
      alternative: s.alternative || "Adapt with available items",
    })),
  }
}

export interface AppState {
  // User Profile (ready for backend / accounts)
  profile: UserProfile
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>
  updateProfile: (updates: Partial<UserProfile>) => void
  completeOnboarding: () => void
  getRecommendationProfile: () => import("@/types").UserRecommendationProfile

  // Interests & Abilities
  selectedInterests: string[]
  setSelectedInterests: React.Dispatch<React.SetStateAction<string[]>>
  selectedAbilities: string[]
  setSelectedAbilities: React.Dispatch<React.SetStateAction<string[]>>
  otherInterest: string
  setOtherInterest: React.Dispatch<React.SetStateAction<string>>
  abilityNote: string
  setAbilityNote: React.Dispatch<React.SetStateAction<string>>

  // Situation
  situation: UserSituation
  updateSituation: (key: keyof UserSituation, value: string) => void
  toggleSituationResource: (resource: string) => void

  // Multi-Project Management
  projects: Record<string, UserProject>
  activeProjectId: string | null
  activeProject: UserProject | null
  startOrResumeProject: (idea: Idea, step?: number) => UserProject
  pauseProject: (ideaId: string) => void
  resumeProject: (ideaId: string) => void
  completeProject: (ideaId: string) => void
  deleteProject: (ideaId: string) => void
  archiveProject: (ideaId: string) => void
  updateProjectStep: (ideaId: string, step: number) => void
  updateProjectPlan: (
    ideaId: string,
    plan: PlanStep[],
    simplified: boolean,
  ) => void
  updateProjectReflection: (
    ideaId: string,
    reflections: UserReflections,
  ) => void
  getProject: (ideaId: string) => UserProject | null

  // Current active idea & plan (backwards compatible with all existing screens)
  selectedIdea: Idea
  setSelectedIdea: React.Dispatch<React.SetStateAction<Idea>>
  plan: PlanStep[]
  setPlan: React.Dispatch<React.SetStateAction<PlanStep[]>>
  simplified: boolean
  setSimplified: React.Dispatch<React.SetStateAction<boolean>>
  currentStep: number
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>

  // Project progress & state
  hasStartedProject: boolean
  setHasStartedProject: React.Dispatch<React.SetStateAction<boolean>>
  projectPaused: boolean
  setProjectPaused: React.Dispatch<React.SetStateAction<boolean>>
  completedProjectIds: string[]
  markProjectCompleted: (ideaId: string) => void

  // Reflections
  reflections: UserReflections
  updateReflection: (key: keyof UserReflections, value: string) => void

  // Generated Activities & All Ideas
  generatedActivities: Record<string, GeneratedActivity>
  saveGeneratedActivity: (ga: GeneratedActivity) => Idea
  allIdeas: Idea[]
  getIdea: (id: string) => Idea | undefined

  // Saved ideas & plans
  savedIdeaIds: string[]
  toggleSavedIdea: (id: string) => void
  savedPlan: boolean
  setSavedPlan: React.Dispatch<React.SetStateAction<boolean>>

  // Chat & Unified Companion
  conversations: Record<string, import("@/types").ChatConversation>
  activeConversationId: string | null
  activeConversation: import("@/types").ChatConversation | null
  isAssistantOpen: boolean
  setIsAssistantOpen: (open: boolean) => void
  openAssistant: () => void
  closeAssistant: () => void
  isAssistantThinking: boolean
  isCameraHelpOpen: boolean
  cameraHelpContext: import("@/types").ActivityHelpContext | null
  openCameraHelp: (ctx?: import("@/types").ActivityHelpContext) => void
  closeCameraHelp: () => void
  stagedAttachment: import("@/types").ImageAttachment | null
  setStagedAttachment: (att: import("@/types").ImageAttachment | null) => void
  stagedActivityContext: import("@/types").ActivityHelpContext | null
  setStagedActivityContext: (
    ctx: import("@/types").ActivityHelpContext | null,
  ) => void
  stagePhotoHelp: (
    attachment: import("@/types").ImageAttachment,
    activityContext?: import("@/types").ActivityHelpContext,
  ) => void
  startNewConversation: (title?: string) => string
  switchConversation: (id: string) => void
  deleteConversation: (id: string) => void
  sendAssistantMessage: (
    text: string,
    context?: import("@/types").AssistantContext,
    attachment?: import("@/types").ImageAttachment,
    activityContext?: import("@/types").ActivityHelpContext,
  ) => Promise<void>
  executeCompanionAction: (
    action: import("@/types").CompanionAppAction,
    messageId?: string,
  ) => Promise<boolean>
  cancelCompanionAction: (messageId: string) => void
  chatMessages: Array<{
    role: "user" | "assistant"
    text: string
  }>
  setChatMessages: React.Dispatch<React.SetStateAction<Array<{
    role: "user" | "assistant"
    text: string
  }>>>

  // Preferences & Accessibility
  language: string
  setLanguage: React.Dispatch<React.SetStateAction<string>>
  accessibility: UserAccessibility
  setAccessibility: React.Dispatch<React.SetStateAction<UserAccessibility>>
  privacy: UserPrivacy
  setPrivacy: React.Dispatch<React.SetStateAction<UserPrivacy>>

  // Feedback & Reset
  submitFeedback: (topic: string, message: string) => void
  resetAllData: () => void

  // Helpers
  toggleItem: (
    item: string,
    values: string[],
    setter: (value: string[]) => void,
  ) => void
  openIdea: (idea: Idea, resetStep?: boolean) => void
  sendChat: (prompt?: string, chatInput?: string) => void
}

const AppContext = createContext<AppState | null>(null)

export function useAppState() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppState must be used within AppProvider")
  }
  return context
}

export function AppProvider({ children }: { children: ReactNode }) {
  // Load initial sanitized state from localStorage once on boot
  const [initialData] = useState<StoredAppData>(() => loadStoredData())

  // State instances initialized with persistent storage values
  const [profile, setProfile] = useState<UserProfile>(initialData.profile)
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    initialData.interests.selected,
  )
  const [selectedAbilities, setSelectedAbilities] = useState<string[]>(
    initialData.abilities.selected,
  )
  const [otherInterest, setOtherInterest] = useState<string>(
    initialData.interests.other,
  )
  const [abilityNote, setAbilityNote] = useState<string>(
    initialData.abilities.note,
  )
  const [situation, setSituation] = useState<UserSituation>(
    initialData.situation,
  )

  // Multi-project map
  const [projects, setProjects] = useState<Record<string, UserProject>>(
    initialData.projects,
  )
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initialData.activeIdeaId,
  )

  // Initial active idea resolution
  const initialIdea =
    (initialData.activeIdeaId &&
      ideas.find((i) => i.id === initialData.activeIdeaId)) ||
    ideas[0]

  const activeProjectFromInitial = initialData.activeIdeaId
    ? initialData.projects[initialData.activeIdeaId] || null
    : null

  const [selectedIdea, setSelectedIdea] = useState<Idea>(initialIdea)
  const [plan, setPlan] = useState<PlanStep[]>(
    activeProjectFromInitial
      ? activeProjectFromInitial.customPlan
      : initialData.activePlan.length > 0
        ? initialData.activePlan
        : planForIdea(initialIdea.id),
  )
  const [simplified, setSimplified] = useState<boolean>(
    activeProjectFromInitial
      ? activeProjectFromInitial.simplified
      : initialData.simplifiedPlan,
  )
  const [currentStep, setCurrentStep] = useState<number>(
    activeProjectFromInitial
      ? activeProjectFromInitial.currentStep
      : initialData.currentStep,
  )
  const [projectPaused, setProjectPaused] = useState<boolean>(
    activeProjectFromInitial
      ? activeProjectFromInitial.status === "paused"
      : initialData.projectPaused,
  )
  const [hasStartedProject, setHasStartedProject] = useState<boolean>(
    initialData.hasStartedProject,
  )
  const [completedProjectIds, setCompletedProjectIds] = useState<string[]>(
    initialData.completedProjectIds,
  )

  const [reflections, setReflections] = useState<UserReflections>(
    activeProjectFromInitial
      ? activeProjectFromInitial.reflections
      : initialData.reflections,
  )
  const [savedIdeaIds, setSavedIdeaIds] = useState<string[]>(
    initialData.savedIdeaIds,
  )
  const [savedPlan, setSavedPlan] = useState<boolean>(initialData.savedPlan)
  const [conversations, setConversations] =
    useState<Record<string, import("@/types").ChatConversation>>(
      initialData.conversations || {},
    )
  const [activeConversationId, setActiveConversationId] =
    useState<string | null>(initialData.activeConversationId || null)
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false)
  const [isAssistantThinking, setIsAssistantThinking] = useState<boolean>(false)
  const [stagedAttachment, setStagedAttachment] =
    useState<import("@/types").ImageAttachment | null>(null)
  const [stagedActivityContext, setStagedActivityContext] =
    useState<import("@/types").ActivityHelpContext | null>(null)
  const [executedActionIds, setExecutedActionIds] = useState<string[]>([])
  const [chatMessages, setChatMessages] = useState<{
    role: "user" | "assistant"
    text: string
  }[]>(initialData.chatMessages)

  const [generatedActivities, setGeneratedActivities] =
    useState<Record<string, GeneratedActivity>>(
      initialData.generatedActivities || {},
    )

  const allIdeas = useMemo(() => {
    const custom = Object.values(generatedActivities).map(
      generatedActivityToIdea,
    )
    return [...ideas, ...custom]
  }, [generatedActivities])

  const getIdea = useCallback(
    (id: string): Idea | undefined => {
      if (!id) return undefined
      return allIdeas.find((i) => i.id === id)
    },
    [allIdeas],
  )

  const saveGeneratedActivity = useCallback((ga: GeneratedActivity): Idea => {
    setGeneratedActivities((prev) => ({
      ...prev,
      [ga.id]: ga,
    }))
    return generatedActivityToIdea(ga)
  }, [])

  const [language, setLanguage] = useState<string>(
    initialData.preferences.language,
  )
  const [accessibility, setAccessibility] = useState<UserAccessibility>(
    initialData.preferences.accessibility,
  )
  const [privacy, setPrivacy] = useState<UserPrivacy>(
    initialData.preferences.privacy,
  )

  // Track whether initial mount has occurred before writing to localStorage
  const isMountedRef = useRef(false)

  // Automatically sync state changes to localStorage
  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true
      return
    }

    const payload: StoredAppData = {
      schemaVersion: 2,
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
      activeIdeaId: hasStartedProject ? activeProjectId : null,
      projects,
      activePlan: plan,
      simplifiedPlan: simplified,
      currentStep,
      projectPaused,
      hasStartedProject,
      completedProjectIds,
      reflections,
      preferences: {
        language,
        accessibility,
        privacy,
      },
      conversations,
      activeConversationId,
      generatedActivities,
      chatMessages,
      feedback: [],
      lastSyncedAt: null,
    }

    saveStoredData(payload)
  }, [
    profile,
    selectedInterests,
    selectedAbilities,
    otherInterest,
    abilityNote,
    situation,
    savedIdeaIds,
    savedPlan,
    activeProjectId,
    projects,
    plan,
    simplified,
    currentStep,
    projectPaused,
    hasStartedProject,
    completedProjectIds,
    reflections,
    language,
    accessibility,
    privacy,
    conversations,
    activeConversationId,
    generatedActivities,
    chatMessages,
  ])

  // Apply accessibility classes to document root dynamically
  useEffect(() => {
    if (typeof document === "undefined") return
    const root = document.documentElement
    if (accessibility.largerText) {
      root.classList.add("accessibility-larger-text")
    } else {
      root.classList.remove("accessibility-larger-text")
    }

    if (accessibility.reducedMotion) {
      root.classList.add("accessibility-reduced-motion")
    } else {
      root.classList.remove("accessibility-reduced-motion")
    }
  }, [accessibility.largerText, accessibility.reducedMotion])

  // Get project by ID
  const getProject = useCallback(
    (ideaId: string): UserProject | null => {
      return projects[ideaId] || null
    },
    [projects],
  )

  // Start or resume a project safely without losing another project
  const startOrResumeProject = useCallback(
    (idea: Idea, targetStep?: number): UserProject => {
      const now = new Date().toISOString()
      const existing = projects[idea.id]

      let project: UserProject

      if (existing) {
        const resumeStep =
          typeof targetStep === "number" ? targetStep : existing.currentStep
        project = {
          ...existing,
          currentStep: resumeStep,
          status: existing.status === "completed" ? "completed" : "in-progress",
          lastUpdatedAt: now,
        }
      } else {
        const defaultPlan =
          idea.plan && idea.plan.length > 0 ? idea.plan : planForIdea(idea.id)
        project = {
          ideaId: idea.id,
          title: idea.title,
          eyebrow: idea.eyebrow,
          status: "in-progress",
          currentStep: typeof targetStep === "number" ? targetStep : 0,
          totalSteps: defaultPlan.length,
          simplified: false,
          customPlan: defaultPlan,
          originalPlan: defaultPlan,
          simplifiedPlan: defaultPlan.slice(0, 2),
          selectedPlanVersion: "original",
          originalStep: typeof targetStep === "number" ? targetStep : 0,
          simplifiedStep: 0,
          reflections: {
            enjoyed: "",
            difficult: "",
            learned: "",
            next: "Continue this activity",
          },
          startedAt: now,
          lastUpdatedAt: now,
        }
      }

      setProjects((current) => ({
        ...current,
        [idea.id]: project,
      }))
      setActiveProjectId(idea.id)
      setSelectedIdea(idea)
      setPlan(project.customPlan)
      setSimplified(project.simplified)
      setCurrentStep(project.currentStep)
      setProjectPaused(project.status === "paused")
      setReflections(project.reflections)
      setHasStartedProject(true)

      return project
    },
    [projects],
  )

  // Pause a project
  const pauseProject = useCallback((ideaId: string) => {
    const now = new Date().toISOString()
    setProjects((current) => {
      const existing = current[ideaId]
      if (!existing || existing.status === "completed") return current
      return {
        ...current,
        [ideaId]: {
          ...existing,
          status: "paused",
          lastUpdatedAt: now,
        },
      }
    })
    setProjectPaused(true)
  }, [])

  // Resume a project
  const resumeProject = useCallback(
    (ideaId: string) => {
      const idea = ideas.find((i) => i.id === ideaId)
      if (idea) {
        startOrResumeProject(idea)
      }
    },
    [startOrResumeProject],
  )

  // Complete a project
  const completeProject = useCallback((ideaId: string) => {
    const now = new Date().toISOString()
    setProjects((current) => {
      const existing = current[ideaId]
      if (!existing) return current
      return {
        ...current,
        [ideaId]: {
          ...existing,
          status: "completed",
          completedAt: now,
          lastUpdatedAt: now,
        },
      }
    })
    setCompletedProjectIds((current) =>
      current.includes(ideaId) ? current : [...current, ideaId],
    )
  }, [])

  const deleteProject = useCallback(
    (ideaId: string) => {
      setProjects((current) => {
        const updated = { ...current }
        delete updated[ideaId]
        return updated
      })
      setCompletedProjectIds((current) => current.filter((id) => id !== ideaId))
      setActiveProjectId((current) => (current === ideaId ? null : current))
      if (activeProjectId === ideaId) {
        setHasStartedProject(false)
      }
    },
    [activeProjectId],
  )

  const archiveProject = useCallback(
    (ideaId: string) => {
      const now = new Date().toISOString()
      setProjects((current) => {
        const existing = current[ideaId]
        if (!existing) return current
        return {
          ...current,
          [ideaId]: {
            ...existing,
            status: "paused" as const,
            lastUpdatedAt: now,
          },
        }
      })
      if (activeProjectId === ideaId) {
        setActiveProjectId(null)
        setHasStartedProject(false)
      }
    },
    [activeProjectId],
  )

  // Update step progress for a specific project
  const updateProjectStep = useCallback((ideaId: string, step: number) => {
    const now = new Date().toISOString()
    setProjects((current) => {
      const existing = current[ideaId]
      if (!existing) return current
      const maxSteps = existing.simplified ? 2 : existing.customPlan.length
      const clampedStep = Math.max(0, Math.min(step, maxSteps - 1))
      const isSimplified =
        existing.simplified || existing.selectedPlanVersion === "simplified"
      return {
        ...current,
        [ideaId]: {
          ...existing,
          currentStep: clampedStep,
          originalStep: isSimplified ? existing.originalStep : clampedStep,
          simplifiedStep: isSimplified ? clampedStep : existing.simplifiedStep,
          lastUpdatedAt: now,
        },
      }
    })
    setCurrentStep(step)
  }, [])

  // Update customized plan for a specific project with dual plan preservation
  const updateProjectPlan = useCallback(
    (ideaId: string, newPlan: PlanStep[], isSimplified: boolean) => {
      const now = new Date().toISOString()
      let updatedActivePlan = newPlan

      setProjects((current) => {
        const existing = current[ideaId]
        if (!existing) return current

        const wasSimplified =
          existing.simplified || existing.selectedPlanVersion === "simplified"
        const isSwitchingVersion = wasSimplified !== isSimplified

        let nextOriginalPlan =
          existing.originalPlan && existing.originalPlan.length > 0
            ? existing.originalPlan
            : wasSimplified
              ? planForIdea(ideaId)
              : existing.customPlan

        let nextSimplifiedPlan =
          existing.simplifiedPlan && existing.simplifiedPlan.length > 0
            ? existing.simplifiedPlan
            : wasSimplified
              ? existing.customPlan
              : nextOriginalPlan.slice(0, 2)

        let nextOriginalStep =
          existing.originalStep ?? (wasSimplified ? 0 : existing.currentStep)
        let nextSimplifiedStep =
          existing.simplifiedStep ?? (wasSimplified ? existing.currentStep : 0)

        let activePlan: PlanStep[]
        let activeStep: number

        if (isSwitchingVersion) {
          if (isSimplified) {
            // Switching to Simplified: preserve current original plan & step
            nextOriginalPlan = existing.customPlan
            nextOriginalStep = existing.currentStep
            activePlan = nextSimplifiedPlan
            activeStep = Math.min(nextSimplifiedStep, activePlan.length - 1)
          } else {
            // Restoring to Original: preserve current simplified plan & step
            nextSimplifiedPlan = existing.customPlan
            nextSimplifiedStep = existing.currentStep
            activePlan = nextOriginalPlan
            activeStep = Math.min(nextOriginalStep, activePlan.length - 1)
          }
        } else {
          // Editing steps within current version
          if (isSimplified) {
            nextSimplifiedPlan = newPlan
            activePlan = newPlan
            activeStep = Math.min(existing.currentStep, newPlan.length - 1)
          } else {
            nextOriginalPlan = newPlan
            activePlan = newPlan
            activeStep = Math.min(existing.currentStep, newPlan.length - 1)
          }
        }

        updatedActivePlan = activePlan
        const totalSteps = activePlan.length
        const clampedStep = Math.max(0, Math.min(activeStep, totalSteps - 1))

        return {
          ...current,
          [ideaId]: {
            ...existing,
            customPlan: activePlan,
            originalPlan: nextOriginalPlan,
            simplifiedPlan: nextSimplifiedPlan,
            selectedPlanVersion: isSimplified ? "simplified" : "original",
            simplified: isSimplified,
            originalStep: nextOriginalStep,
            simplifiedStep: nextSimplifiedStep,
            totalSteps,
            currentStep: clampedStep,
            lastUpdatedAt: now,
          },
        }
      })

      setPlan(updatedActivePlan)
      setSimplified(isSimplified)
    },
    [],
  )

  // Update reflection for a specific project
  const updateProjectReflection = useCallback(
    (ideaId: string, newReflections: UserReflections) => {
      const now = new Date().toISOString()
      setProjects((current) => {
        const existing = current[ideaId]
        if (!existing) return current
        return {
          ...current,
          [ideaId]: {
            ...existing,
            reflections: newReflections,
            lastUpdatedAt: now,
          },
        }
      })
      setReflections(newReflections)
    },
    [],
  )

  // openIdea wrapper preserving exact backwards compatibility
  const openIdea = useCallback(
    (idea: Idea, resetStep = false) => {
      const existing = projects[idea.id]
      if (existing) {
        startOrResumeProject(idea, resetStep ? 0 : existing.currentStep)
      } else {
        startOrResumeProject(idea, 0)
      }
    },
    [projects, startOrResumeProject],
  )

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile((current) => ({
      ...current,
      ...updates,
      updatedAt: new Date().toISOString(),
    }))
    if (updates.language) {
      setLanguage(updates.language)
    }
  }, [])

  const completeOnboarding = useCallback(() => {
    setProfile((current) => ({
      ...current,
      hasCompletedWelcome: true,
      hasCompletedOnboarding: true,
      onboardingStep: 4,
      updatedAt: new Date().toISOString(),
    }))
    try {
      window.localStorage.setItem("emd-entered", "true")
    } catch {}
  }, [])

  const getRecommendationProfile = useCallback(() => {
    return buildRecommendationProfile({
      schemaVersion: 2,
      profile,
      interests: { selected: selectedInterests, other: otherInterest },
      abilities: { selected: selectedAbilities, note: abilityNote },
      situation,
      savedIdeaIds,
      savedPlan,
      activeIdeaId: activeProjectId,
      projects,
      activePlan: plan,
      simplifiedPlan: simplified,
      currentStep,
      projectPaused,
      hasStartedProject,
      completedProjectIds,
      reflections,
      preferences: { language, accessibility, privacy },
      conversations,
      activeConversationId,
      chatMessages,
      feedback: [],
      lastSyncedAt: null,
    })
  }, [
    profile,
    selectedInterests,
    otherInterest,
    selectedAbilities,
    abilityNote,
    situation,
    savedIdeaIds,
    savedPlan,
    activeProjectId,
    projects,
    plan,
    simplified,
    currentStep,
    projectPaused,
    hasStartedProject,
    completedProjectIds,
    reflections,
    language,
    accessibility,
    privacy,
    conversations,
    activeConversationId,
    chatMessages,
  ])

  const toggleItem = useCallback(
    (item: string, values: string[], setter: (value: string[]) => void) => {
      setter(
        values.includes(item)
          ? values.filter((value) => value !== item)
          : [...values, item],
      )
    },
    [],
  )

  const toggleSavedIdea = useCallback((id: string) => {
    setSavedIdeaIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }, [])

  const updateSituation = useCallback(
    (key: keyof UserSituation, value: string) => {
      setSituation((current) => ({ ...current, [key]: value }))
    },
    [],
  )

  const toggleSituationResource = useCallback((resource: string) => {
    setSituation((current) => {
      const prev = current.resources || []
      const nextResources = prev.includes(resource)
        ? prev.filter((item) => item !== resource)
        : [...prev, resource]

      // Keep legacy `tools` summary synced for existing recommendation engine compatibility
      let derivedTools = current.tools
      if (nextResources.includes("Tools and equipment")) {
        derivedTools = "Some tools"
      } else if (nextResources.includes("Creative materials")) {
        derivedTools = "Paper & stationery"
      } else if (nextResources.includes("Basic household materials")) {
        derivedTools = "Basic home items"
      } else if (nextResources.length === 0) {
        derivedTools = ""
      }

      return {
        ...current,
        resources: nextResources,
        tools: derivedTools,
      }
    })
  }, [])

  const updateReflection = useCallback(
    (key: keyof UserReflections, value: string) => {
      setReflections((current) => {
        const next = { ...current, [key]: value }
        if (activeProjectId) {
          updateProjectReflection(activeProjectId, next)
        }
        return next
      })
    },
    [activeProjectId, updateProjectReflection],
  )

  const resetAllData = useCallback(() => {
    clearStoredData()
    const defaults = getSafeDefaultData()
    setProfile(defaults.profile)
    setSelectedInterests(defaults.interests.selected)
    setSelectedAbilities(defaults.abilities.selected)
    setOtherInterest(defaults.interests.other)
    setAbilityNote(defaults.abilities.note)
    setSituation(defaults.situation)
    setProjects({})
    setActiveProjectId(null)
    setSelectedIdea(ideas[0])
    setPlan(planForIdea(ideas[0].id))
    setSimplified(false)
    setCurrentStep(0)
    setProjectPaused(false)
    setHasStartedProject(false)
    setCompletedProjectIds([])
    setReflections(defaults.reflections)
    setSavedIdeaIds([])
    setSavedPlan(false)
    setConversations({})
    setActiveConversationId(null)
    setChatMessages([])
    setLanguage(defaults.preferences.language)
    setAccessibility(defaults.preferences.accessibility)
    setPrivacy(defaults.preferences.privacy)
  }, [])

  // Start a new conversation thread
  const startNewConversation = useCallback((title?: string) => {
    const id = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    const now = new Date().toISOString()
    const newConv: ChatConversation = {
      id,
      title: title || "New exploration",
      createdAt: now,
      lastUpdatedAt: now,
      messages: [],
    }
    setConversations((current) => ({
      ...current,
      [id]: newConv,
    }))
    setActiveConversationId(id)
    return id
  }, [])

  // Switch to an existing conversation
  const switchConversation = useCallback((id: string) => {
    setActiveConversationId(id)
  }, [])

  // Delete a conversation
  const deleteConversation = useCallback((id: string) => {
    setConversations((current) => {
      const copy = { ...current }
      delete copy[id]
      return copy
    })
    setActiveConversationId((currentActive) => {
      if (currentActive === id) {
        return null
      }
      return currentActive
    })
  }, [])

  // Send an assistant message with simulated reasoning and context
  const sendAssistantMessage = useCallback(
    async (
      text: string,
      context?: AssistantContext,
      attachment?: import("@/types").ImageAttachment,
      activityContext?: import("@/types").ActivityHelpContext,
    ) => {
      const cleanText = text.trim()
      if (!cleanText && !attachment) return

      let targetConvId = activeConversationId
      if (!targetConvId || !conversations[targetConvId]) {
        targetConvId = startNewConversation(
          cleanText.length > 25
            ? `${cleanText.slice(0, 25)}...`
            : cleanText || "Visual help",
        )
      }

      const now = new Date().toISOString()
      const userMsg: ChatMessage = {
        id: `msg_u_${Date.now()}`,
        role: "user",
        text: cleanText,
        timestamp: now,
        attachment,
        activityContext,
      }

      // Add user message to conversation immediately
      setConversations((current) => {
        const existing = current[targetConvId!]
        if (!existing) return current
        const isFirst = existing.messages.length === 0
        return {
          ...current,
          [targetConvId!]: {
            ...existing,
            title:
              isFirst && existing.title === "New exploration"
                ? cleanText.length > 25
                  ? `${cleanText.slice(0, 25)}...`
                  : cleanText || "Visual help"
                : existing.title,
            lastUpdatedAt: now,
            messages: [...existing.messages, userMsg],
          },
        }
      })

      // Sync to legacy chatMessages
      setChatMessages((prev) => [...prev, { role: "user", text: cleanText }])

      // Trigger thinking state
      setIsAssistantThinking(true)

      // Context resolution
      const effectiveContext: AssistantContext = context || {
        currentScreen: window.location.pathname,
        userProfile: {
          name: profile.name,
          language: profile.language,
          interests: selectedInterests,
          abilities: selectedAbilities,
          situation,
        },
        savedIdeasCount: savedIdeaIds.length,
        activeProject: activeProjectId
          ? projects[activeProjectId] || null
          : null,
        completedProjectsCount: completedProjectIds.length,
      }

      if (activityContext) {
        effectiveContext.activityHelpContext = activityContext
        effectiveContext.currentActivityId = activityContext.ideaId
        effectiveContext.currentStepIndex = activityContext.stepIndex
      } else if (effectiveContext.activeProject || selectedIdea) {
        const activeProj = effectiveContext.activeProject
        const fullProj = activeProj ? projects[activeProj.ideaId] : null
        const curIdea = activeProj
          ? ideas.find((i) => i.id === activeProj.ideaId) || selectedIdea
          : selectedIdea
        const stepIdx = activeProj ? activeProj.currentStep : currentStep
        const activePlan = fullProj?.customPlan?.length
          ? fullProj.customPlan
          : plan.length
            ? plan
            : curIdea?.steps || []
        const curPlanStep = activePlan[stepIdx] || activePlan[0]

        if (curIdea && curPlanStep) {
          effectiveContext.activityHelpContext = {
            ideaId: curIdea.id,
            activityTitle: curIdea.title,
            stepIndex: stepIdx,
            stepTitle: curPlanStep.title,
            stepAction: curPlanStep.action,
            stepMaterials: curPlanStep.materials,
          }
          effectiveContext.currentActivityId = curIdea.id
          effectiveContext.currentStepIndex = stepIdx
        }
      }

      let assistantMsg: ChatMessage

      try {
        const aiResult = await sendCompanionAIQuery(
          cleanText,
          effectiveContext,
          projects,
          {
            timeoutMs: attachment ? 8000 : 4000,
            imageAttachment: attachment
              ? {
                  mimeType: attachment.mimeType,
                  base64Data: attachment.base64Data,
                }
              : undefined,
            activityContext: activityContext
              ? {
                  ideaId: activityContext.ideaId,
                  activityTitle: activityContext.activityTitle,
                  stepIndex: activityContext.stepIndex,
                  stepTitle: activityContext.stepTitle,
                  stepAction: activityContext.stepAction,
                  stepMaterials: activityContext.stepMaterials,
                }
              : undefined,
          },
        )

        if (aiResult.success) {
          // Format text response from Gemini
          const lines: string[] = [aiResult.response.directAnswer]
          if (aiResult.response.whyItFits) {
            lines.push(`Why it fits: ${aiResult.response.whyItFits}`)
          }
          if (aiResult.response.whatIsNeeded) {
            lines.push(`What is needed: ${aiResult.response.whatIsNeeded}`)
          }
          if (aiResult.response.timeAndCost) {
            lines.push(`Time & Cost: ${aiResult.response.timeAndCost}`)
          }

          const formattedText = lines.join("\n\n")

          assistantMsg = {
            id: `msg_a_${Date.now()}`,
            role: "assistant",
            text: formattedText,
            timestamp: new Date().toISOString(),
            source: "gemini",
            suggestions: aiResult.response.suggestedFollowUps,
            action: aiResult.action,
            requiresConfirmation: aiResult.action?.requiresConfirmation,
            confirmationStatus: aiResult.action?.requiresConfirmation
              ? "pending"
              : undefined,
          }
        } else {
          // Transparent rule-based fallback with basic attribution
          const simulated = generateSimulatedResponse(
            cleanText,
            effectiveContext,
            projects,
            Boolean(attachment),
          )

          assistantMsg = {
            id: `msg_a_${Date.now()}`,
            role: "assistant",
            text: simulated.text,
            timestamp: new Date().toISOString(),
            source: "basic",
            suggestions: simulated.suggestions,
            relatedIdeaId: simulated.relatedIdeaId,
            isSimulated: true,
            action: simulated.action,
            requiresConfirmation: simulated.requiresConfirmation,
            confirmationStatus: simulated.requiresConfirmation
              ? "pending"
              : undefined,
          }
        }
      } catch {
        // Safe catch-all fallback to rule-based companion
        const simulated = generateSimulatedResponse(
          cleanText,
          effectiveContext,
          projects,
          Boolean(attachment),
        )

        assistantMsg = {
          id: `msg_a_${Date.now()}`,
          role: "assistant",
          text: simulated.text,
          timestamp: new Date().toISOString(),
          source: "basic",
          suggestions: simulated.suggestions,
          relatedIdeaId: simulated.relatedIdeaId,
          isSimulated: true,
          action: simulated.action,
          requiresConfirmation: simulated.requiresConfirmation,
          confirmationStatus: simulated.requiresConfirmation
            ? "pending"
            : undefined,
        }
      }

      setConversations((current) => {
        const existing = current[targetConvId!]
        if (!existing) return current
        return {
          ...current,
          [targetConvId!]: {
            ...existing,
            lastUpdatedAt: new Date().toISOString(),
            messages: [...existing.messages, assistantMsg],
          },
        }
      })

      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", text: assistantMsg.text },
      ])

      setIsAssistantThinking(false)
    },
    [
      activeConversationId,
      conversations,
      startNewConversation,
      profile.name,
      profile.language,
      selectedInterests,
      selectedAbilities,
      situation,
      savedIdeaIds.length,
      activeProjectId,
      projects,
      completedProjectIds.length,
    ],
  )

  const sendChat = useCallback(
    (prompt?: string, chatInput?: string) => {
      const text = (prompt ?? chatInput ?? "").trim()
      if (!text) return
      sendAssistantMessage(text)
    },
    [sendAssistantMessage],
  )

  const executeCompanionAction = useCallback(
    async (
      action: import("@/types").CompanionAppAction,
      messageId?: string,
    ) => {
      // Prevent duplicate executions of the same action
      if (action.id && executedActionIds.includes(action.id)) {
        return false
      }
      if (action.id) {
        setExecutedActionIds((prev) => [...prev, action.id])
      }

      // 1. Mark message as confirmed & action as executed
      if (messageId && activeConversationId) {
        setConversations((current) => {
          const conv = current[activeConversationId]
          if (!conv) return current
          return {
            ...current,
            [activeConversationId]: {
              ...conv,
              messages: conv.messages.map((m) =>
                m.id === messageId
                  ? {
                      ...m,
                      isConfirmed: true,
                      confirmationStatus: "confirmed",
                      action: m.action
                        ? { ...m.action, isExecuted: true }
                        : undefined,
                    }
                  : m,
              ),
            },
          }
        })
      }

      // 2. Perform action based on type
      switch (action.type) {
        case "SWITCH_SIMPLIFIED_PLAN": {
          const targetId =
            action.payload?.ideaId || activeProjectId || ideas[0].id
          const targetProject = projects[targetId]
          const simplified =
            targetProject?.simplifiedPlan ||
            (targetProject?.customPlan
              ? targetProject.customPlan.slice(0, 2)
              : planForIdea(targetId).slice(0, 2))
          updateProjectPlan(targetId, simplified, true)
          return true
        }

        case "RESTORE_ORIGINAL_PLAN": {
          const targetId =
            action.payload?.ideaId || activeProjectId || ideas[0].id
          const targetProject = projects[targetId]
          const original = targetProject?.originalPlan || planForIdea(targetId)
          updateProjectPlan(targetId, original, false)
          return true
        }

        case "RESUME_PROJECT": {
          const ideaId = action.payload?.ideaId
          if (ideaId) {
            resumeProject(ideaId)
          }
          return true
        }

        case "NAVIGATE_TO_ACTIVITY": {
          const ideaId = action.payload?.ideaId
          const match = allIdeas.find((i) => i.id === ideaId)
          if (match) {
            setSelectedIdea(match)
          }
          return true
        }

        case "START_GENERATED_ACTIVITY": {
          const gen = action.payload?.generatedActivity
          if (gen) {
            const convertedIdea = saveGeneratedActivity(gen)
            startOrResumeProject(convertedIdea)
            setIsAssistantOpen(false)
            if (typeof window !== "undefined") {
              window.history.pushState(
                null,
                "",
                `/journey/4/${convertedIdea.id}`,
              )
              window.dispatchEvent(new PopStateEvent("popstate"))
            }
          }
          return true
        }

        case "NAVIGATE_TO_SCREEN":
        case "CLARIFY_INFO":
        default:
          return true
      }
    },
    [
      activeConversationId,
      activeProjectId,
      executedActionIds,
      projects,
      plan,
      updateProjectPlan,
      resumeProject,
      openIdea,
      allIdeas,
      saveGeneratedActivity,
      startOrResumeProject,
      setIsAssistantOpen,
    ],
  )

  const cancelCompanionAction = useCallback(
    (messageId: string) => {
      if (!activeConversationId) return
      setConversations((current) => {
        const conv = current[activeConversationId]
        if (!conv) return current
        return {
          ...current,
          [activeConversationId]: {
            ...conv,
            messages: conv.messages.map((m) =>
              m.id === messageId
                ? { ...m, confirmationStatus: "cancelled" }
                : m,
            ),
          },
        }
      })
    },
    [activeConversationId],
  )

  const activeConversation = activeConversationId
    ? conversations[activeConversationId] || null
    : null

  const [isCameraHelpOpen, setIsCameraHelpOpen] = useState(false)
  const [cameraHelpContext, setCameraHelpContext] =
    useState<import("@/types").ActivityHelpContext | null>(null)

  const openAssistant = useCallback(() => setIsAssistantOpen(true), [])
  const closeAssistant = useCallback(() => {
    setIsAssistantOpen(false)
  }, [])

  const openCameraHelp = useCallback(
    (ctx?: import("@/types").ActivityHelpContext) => {
      setCameraHelpContext(ctx || null)
      setIsCameraHelpOpen(true)
    },
    [],
  )

  const closeCameraHelp = useCallback(() => {
    setIsCameraHelpOpen(false)
    setCameraHelpContext(null)
  }, [])

  const stagePhotoHelp = useCallback(
    (
      attachment: import("@/types").ImageAttachment,
      activityContext?: import("@/types").ActivityHelpContext,
    ) => {
      setStagedAttachment(attachment)
      setStagedActivityContext(activityContext || null)
      setIsCameraHelpOpen(false)
      setIsAssistantOpen(true)
    },
    [],
  )

  const activeProject = activeProjectId
    ? projects[activeProjectId] || null
    : null

  const value: AppState = {
    profile,
    setProfile,
    updateProfile,
    completeOnboarding,
    getRecommendationProfile,
    selectedInterests,
    setSelectedInterests,
    selectedAbilities,
    setSelectedAbilities,
    otherInterest,
    setOtherInterest,
    abilityNote,
    setAbilityNote,
    situation,
    updateSituation,
    toggleSituationResource,
    projects,
    activeProjectId,
    activeProject,
    startOrResumeProject,
    pauseProject,
    resumeProject,
    completeProject,
    deleteProject,
    archiveProject,
    updateProjectStep,
    updateProjectPlan,
    updateProjectReflection,
    getProject,
    selectedIdea,
    setSelectedIdea,
    plan,
    setPlan,
    simplified,
    setSimplified,
    currentStep,
    setCurrentStep,
    hasStartedProject,
    setHasStartedProject,
    projectPaused,
    setProjectPaused,
    completedProjectIds,
    markProjectCompleted: completeProject,
    reflections,
    updateReflection,
    savedIdeaIds,
    toggleSavedIdea,
    savedPlan,
    setSavedPlan,
    generatedActivities,
    saveGeneratedActivity,
    allIdeas,
    getIdea,
    // Companion & Multi-Conversation
    conversations,
    activeConversationId,
    activeConversation,
    isAssistantOpen,
    setIsAssistantOpen,
    openAssistant,
    closeAssistant,
    isAssistantThinking,
    isCameraHelpOpen,
    cameraHelpContext,
    openCameraHelp,
    closeCameraHelp,
    stagedAttachment,
    setStagedAttachment,
    stagedActivityContext,
    setStagedActivityContext,
    stagePhotoHelp,
    startNewConversation,
    switchConversation,
    deleteConversation,
    sendAssistantMessage,
    executeCompanionAction,
    cancelCompanionAction,
    chatMessages,
    setChatMessages,
    language,
    setLanguage,
    accessibility,
    setAccessibility,
    privacy,
    setPrivacy,
    submitFeedback: (topic, message) =>
      console.info("[Feedback]", { topic, message }),
    resetAllData,
    toggleItem,
    openIdea,
    sendChat,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
