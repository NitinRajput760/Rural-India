export type MainDestination = "home" | "explore" | "projects" | "profile"

export type IconName = "arrow" | "back" | "check" | "clock" | "wallet" | "pin" | "spark" | "pause" | "help" | "home" | "search" | "chat" | "bookmark" | "user" | "folder" | "trash" | "sliders" | "globe" | "access" | "lock" | "send" | "camera"

export type CostCategory = "FREE_TO_START" | "USES_EXISTING_MATERIALS" | "ADDITIONAL_COST_REQUIRED" | "COST_NOT_VERIFIED"

export interface KnownCostDetails {
  min: number
  max: number
  currency: string
  notes?: string
}

export type Idea = {
  id: string
  title: string
  eyebrow: string
  description: string
  fit: string
  time: string
  cost: string
  place: string
  needs: string[]
  experiment: string
  caution: string
  category?: string
  interests?: string[]
  skills?: string[]
  learning?: string
  difficulty?: "Beginner" | "Intermediate" | "Not specified"
  internetRequired?: boolean
  materialsCategory?: "Basic home items" | "Paper & stationery" | "Some tools" | "None"
  // Budget accuracy & material representation
  costCategory?: CostCategory
  requiredMaterials?: string[]
  optionalMaterials?: string[]
  reusableMaterials?: string[]
  knownCost?: KnownCostDetails
  unknownCosts?: string[]
  source?: "catalogue" | "ai_generated"
  generatedActivity?: GeneratedActivity
  plan?: PlanStep[]
  steps?: PlanStep[]
  videos?: ActivityVideo[]
}

export interface ActivityVideo {
  id: string
  videoId: string
  title: string
  channelTitle: string
  thumbnailUrl: string
  embedUrl: string
  watchUrl: string
  source: "YouTube"
  language: string
  duration?: string
  stepIndex?: number
  relevanceReason: string
  safetyNote?: string
  verifiedAt?: string
}

export type MatchCategory = "ALL_INTERESTS" | "TWO_INTERESTS" | "ONE_INTEREST" | "RESOURCE_FIT"

export interface ActivityAdaptation {
  missingInterest: string
  suggestionTitle: string
  suggestionText: string
  requiredMaterials: string
  estimatedTime: string
}

export interface MatchedActivity {
  idea: Idea
  score: number
  matchReason: string
  matchedInterests: string[]
  matchedSkills: string[]
  combinedUserInterests?: string[]
  matchCategory?: MatchCategory
  matchCategoryLabel?: string
  adaptationOption?: ActivityAdaptation | null
  isRuleBased: boolean
}

export interface CategorizedRecommendations {
  recommendedForYou: MatchedActivity[]
  exploreInterests: MatchedActivity[]
  combineInterests: MatchedActivity[]
  trySomethingNew: MatchedActivity[]
}

export interface ActivityFilters {
  searchQuery: string
  time: string
  budget?: string
  tools: string
  category: string
  difficulty: string
}

export type PlanStep = {
  title: string
  action: string
  materials: string
  time: string
  alternative: string
  safetyWarning?: string
}

export interface UserProfile {
  id: string
  name: string
  age?: string
  ageRange: string
  language: string
  isAnonymous: boolean
  hasCompletedWelcome: boolean
  hasCompletedOnboarding: boolean
  onboardingStep: number
  createdAt: string
  updatedAt: string
}

export interface UserRecommendationProfile {
  userId: string
  name: string
  language: string
  ageRange: string
  interests: string[]
  customInterests: string[]
  abilities: string[]
  customAbilities: string
  situation: UserSituation
  tags: string[]
  recommendedCategory: string
  sampleMatchedIdeaIds: string[]
  generatedAt: string
}

export interface UserSituation {
  time: string
  budget: string
  devices?: string
  tools: string
  resources?: string[]
  internet: string
  place: string
  help: string
}

export interface UserReflections {
  enjoyed: string
  difficult: string
  learned: string
  next: string
}

export interface UserAccessibility {
  largerText: boolean
  reducedMotion: boolean
  simpleLanguage: boolean
}

export interface UserPrivacy {
  saveOnDevice: boolean
  usageData: boolean
}

export interface UserPreferences {
  language: string
  accessibility: UserAccessibility
  privacy: UserPrivacy
}

export interface UserLearningPlan {
  steps: PlanStep[]
  simplified: boolean
  updatedAt: string
}

export type ProjectStatus = "not-started" | "in-progress" | "paused" | "completed"

export interface UserProject {
  ideaId: string
  title: string
  eyebrow?: string
  status: ProjectStatus
  currentStep: number
  totalSteps: number
  simplified: boolean
  customPlan: PlanStep[]
  // Dual-plan preservation: keep original and simplified versions separately
  originalPlan?: PlanStep[]
  simplifiedPlan?: PlanStep[]
  selectedPlanVersion?: "original" | "simplified"
  originalStep?: number
  simplifiedStep?: number
  reflections: UserReflections
  startedAt: string
  lastUpdatedAt: string
  completedAt?: string
}

export interface UserFeedback {
  id: string
  timestamp: string
  topic: string
  message: string
}

export type CompanionIntentType = "STEP_HELP" | "FIND_ACTIVITY" | "FIND_SHORT_ACTIVITY" | "FIND_LOW_COST_ACTIVITY" | "FIND_OFFLINE_ACTIVITY" | "COMBINE_INTERESTS" | "SIMPLIFY_ACTIVITY" | "ADAPT_PROJECT_PLAN" | "EXPLAIN_ACTIVITY" | "RESUME_PROJECT" | "FIND_SIMILAR_ACTIVITY" | "EXPLAIN_APP_FEATURE" | "AMBIGUOUS_REQUEST" | "UNKNOWN_REQUEST"

export interface ExtractedConstraints {
  time?: string
  budget?: string
  tools?: string
  internet?: "offline" | "online"
  interests?: string[]
  place?: string
  targetActivityId?: string
}

export interface GeneratedActivity {
  id: string
  title: string
  category?: string
  eyebrow: string
  description: string
  whyItFits: string
  learningOutcome: string
  difficulty: "Beginner" | "Intermediate"
  estimatedTime: string
  requiredMaterials: string[]
  costDescription: string
  availableAlternatives: string
  prerequisiteSkills: string[]
  safetyConsiderations: string
  steps: Array<{
    title: string
    action: string
    materials?: string
    time?: string
    alternative?: string
    safetyWarning?: string
  }>
  waysToContinueLearning: string[]
  videos?: ActivityVideo[]
  source: "ai_generated"
  createdAt: string
}

export type CompanionActionType = "NAVIGATE_TO_ACTIVITY" | "RESUME_PROJECT" | "SWITCH_SIMPLIFIED_PLAN" | "RESTORE_ORIGINAL_PLAN" | "APPLY_PLAN_ADAPTATION" | "NAVIGATE_TO_SCREEN" | "START_GENERATED_ACTIVITY" | "CLARIFY_INFO" | "NONE"

export interface CompanionActionPayload {
  ideaId?: string
  stepIndex?: number
  screenPath?: string
  simplify?: boolean
  adaptations?: Array<{ stepIndex: number; newAction: string }>
  clarificationTopic?: "budget" | "interests" | "time" | "general"
  generatedActivity?: GeneratedActivity
}

export interface CompanionAppAction {
  id: string
  label: string
  type: CompanionActionType
  payload?: CompanionActionPayload
  requiresConfirmation: boolean
  confirmationPrompt?: string
  isExecuted?: boolean
}

export type AIResponseKind = "CONVERSATIONAL_EXPLANATION" | "ACTIVITY_RECOMMENDATION" | "PROPOSED_APP_ACTION" | "CLARIFICATION_QUESTION" | "DYNAMIC_ACTIVITY_GENERATION"

export interface ImageAttachment {
  mimeType: "image/jpeg" | "image/png" | "image/webp"
  base64Data: string
  previewUrl?: string
  fileName?: string
}

export interface ActivityHelpContext {
  ideaId: string
  activityTitle: string
  stepIndex?: number
  stepTitle?: string
  stepAction?: string
  stepMaterials?: string
}

export interface CompanionAIRequest {
  query: string
  languagePreference: "en" | "hi" | "pa"
  script: "devanagari" | "gurmukhi" | "latin"
  situation: {
    time: string
    budget: string
    devices?: string
    tools: string
    resources?: string[]
    internet: string
    place: string
  }
  selectedInterests: string[]
  selectedAbilities: string[]
  currentScreen: string
  activeProject?: {
    ideaId: string
    title: string
    currentStep: number
    totalSteps: number
    simplified: boolean
  } | null
  catalogueSummary: Array<{
    id: string
    title: string
    category: string
    costCategory: CostCategory
    cost: string
    time: string
    needs: string[]
  }>
  imageAttachment?: {
    mimeType: string
    base64Data: string
  }
  activityContext?: ActivityHelpContext
}

export interface CompanionAIResponse {
  kind: AIResponseKind
  directAnswer: string
  whyItFits?: string
  whatIsNeeded?: string
  timeAndCost?: string
  proposedAction?: {
    type: CompanionActionType
    label: string
    ideaId?: string
    stepIndex?: number
    screenPath?: string
    requiresConfirmation: boolean
    confirmationPrompt?: string
    generatedActivity?: GeneratedActivity
  }
  generatedActivity?: GeneratedActivity
  suggestedFollowUps?: string[]
}

export interface InterpretedIntentResult {
  intent: CompanionIntentType
  relevantUserContext: {
    currentScreen: string
    hasActiveProject: boolean
    activeProjectTitle?: string
    userInterests: string[]
    userAbilities: string[]
  }
  extractedConstraints: ExtractedConstraints
  matchedActivities: Idea[]
  suggestedAction?: CompanionAppAction
  requiresConfirmation: boolean
  missingInformation?: string
  isAmbiguous?: boolean
  ambiguityReason?: string
  response: {
    directAnswer: string
    whyItFits?: string
    whatIsNeeded?: string
    timeAndCost?: string
    nextActionPrompt?: string
  }
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  text: string
  timestamp: string
  source?: "gemini" | "basic"
  suggestions?: string[]
  relatedIdeaId?: string
  isSimulated?: boolean
  action?: CompanionAppAction
  requiresConfirmation?: boolean
  isConfirmed?: boolean
  confirmationStatus?: "pending" | "confirmed" | "cancelled"
  attachment?: ImageAttachment
  activityContext?: ActivityHelpContext
}

export interface ChatConversation {
  id: string
  title: string
  createdAt: string
  lastUpdatedAt: string
  messages: ChatMessage[]
}

export interface AssistantContext {
  currentScreen: string
  userProfile?: {
    name?: string
    language?: string
    interests: string[]
    abilities: string[]
    situation: UserSituation
  }
  savedIdeasCount: number
  activeProject?: {
    ideaId: string
    title: string
    currentStep: number
    totalSteps: number
    status: ProjectStatus
  } | null
  completedProjectsCount: number
  currentActivityId?: string
  currentStepIndex?: number
  activityHelpContext?: ActivityHelpContext
}

export interface StoredAppData {
  schemaVersion: number
  profile: UserProfile
  interests: {
    selected: string[]
    other: string
  }
  abilities: {
    selected: string[]
    note: string
  }
  situation: UserSituation
  savedIdeaIds: string[]
  savedPlan: boolean
  activeIdeaId: string | null
  projects: Record<string, UserProject>
  activePlan: PlanStep[]
  simplifiedPlan: boolean
  currentStep: number
  projectPaused: boolean
  hasStartedProject: boolean
  completedProjectIds: string[]
  reflections: UserReflections
  preferences: UserPreferences
  conversations: Record<string, ChatConversation>
  activeConversationId: string | null
  generatedActivities?: Record<string, GeneratedActivity>
  chatMessages: Array<{
    role: "user" | "assistant"
    text: string
  }>
  feedback: UserFeedback[]
  lastSyncedAt: string | null
}
