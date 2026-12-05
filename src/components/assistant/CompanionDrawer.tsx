import { useState, useRef, useEffect, useMemo } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import { ActivityThumbnail } from "@/components/ui/VisualCard"
import { ideas } from "@/data/ideas"
import { getContextualPrompts } from "@/services/assistant"
import { getIdeaCircumstanceFit } from "@/services/adaptability"
import { useTranslation } from "@/services/i18n"
import { CameraCaptureModal } from "@/components/camera/CameraCaptureModal"
import type { AssistantContext } from "@/types"

interface CompanionDrawerProps {
  isModal?: boolean
  onClose?: () => void
  onBack?: () => void
  contextPath?: string
}

export function CompanionDrawer({
  isModal = false,
  onClose,
  onBack,
  contextPath,
}: CompanionDrawerProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { t, lang, localizeIdea } = useTranslation()
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true,
  )

  useEffect(() => {
    const onOffline = () => setIsOnline(false)
    const onOnline = () => setIsOnline(true)
    window.addEventListener("offline", onOffline)
    window.addEventListener("online", onOnline)
    return () => {
      window.removeEventListener("offline", onOffline)
      window.removeEventListener("online", onOnline)
    }
  }, [])
  const {
    conversations,
    activeConversationId,
    activeConversation,
    startNewConversation,
    switchConversation,
    deleteConversation,
    sendAssistantMessage,
    isAssistantThinking,
    stagedAttachment,
    setStagedAttachment,
    stagedActivityContext,
    setStagedActivityContext,
    profile,
    selectedInterests,
    selectedAbilities,
    situation,
    savedIdeaIds,
    activeProjectId,
    projects,
    completedProjectIds,
    setSelectedIdea,
    startOrResumeProject,
    toggleSavedIdea,
    allIdeas,
    executeCompanionAction,
    cancelCompanionAction,
  } = useAppState()

  const [input, setInput] = useState("")
  const [showHistory, setShowHistory] = useState(false)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const effectivePath = contextPath || location.pathname

  // Current screen context
  const currentContext: AssistantContext = useMemo(
    () => ({
      currentScreen: effectivePath,
      userProfile: {
        name: profile.name,
        language: profile.language,
        interests: selectedInterests,
        abilities: selectedAbilities,
        situation,
      },
      savedIdeasCount: savedIdeaIds.length,
      activeProject: activeProjectId ? projects[activeProjectId] || null : null,
      completedProjectsCount: completedProjectIds.length,
    }),
    [
      effectivePath,
      profile.name,
      selectedInterests,
      selectedAbilities,
      situation,
      savedIdeaIds.length,
      activeProjectId,
      projects,
      completedProjectIds.length,
    ],
  )

  // Contextual suggested prompts
  const suggestedPrompts = useMemo(
    () => getContextualPrompts(currentContext),
    [currentContext],
  )

  const activeMessages = activeConversation?.messages || []
  const conversationList = Object.values(conversations).sort(
    (a, b) =>
      new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime(),
  )

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [activeMessages.length, isAssistantThinking])

  const handleSend = async (textToSend?: string) => {
    const rawText = (textToSend ?? input).trim()
    const text =
      rawText ||
      (stagedAttachment
        ? "Please inspect this photo of my activity step and tell me what you see, what might be wrong, and what to try next."
        : "")
    if (!text || isAssistantThinking) return

    if (!textToSend) {
      setInput("")
    }

    const currentAttachment = stagedAttachment
    const currentActContext = stagedActivityContext
    setStagedAttachment(null)
    setStagedActivityContext(null)

    await sendAssistantMessage(
      text,
      currentContext,
      currentAttachment || undefined,
      currentActContext || undefined,
    )
  }

  const handleOpenActivity = (ideaId: string) => {
    const pool = allIdeas.length > 0 ? allIdeas : ideas
    const match = pool.find((i) => i.id === ideaId)
    if (match) {
      setSelectedIdea(match)
      if (onClose) onClose()
      navigate(`/journey/4/${match.id}`)
    }
  }

  const handleAddOrContinueProject = (ideaId: string) => {
    const pool = allIdeas.length > 0 ? allIdeas : ideas
    const match = pool.find((i) => i.id === ideaId)
    if (!match) return
    const existing = projects[ideaId]
    startOrResumeProject(match)
    if (onClose) onClose()
    navigate(existing ? `/journey/6/${match.id}` : `/journey/5/${match.id}`)
  }

  const handleExecuteAction = async (
    action: import("@/types").CompanionAppAction,
    messageId: string,
  ) => {
    await executeCompanionAction(action, messageId)
    if (action.type === "NAVIGATE_TO_ACTIVITY" && action.payload?.ideaId) {
      if (onClose) onClose()
      navigate(`/journey/4/${action.payload.ideaId}`)
    } else if (action.type === "RESUME_PROJECT" && action.payload?.ideaId) {
      if (onClose) onClose()
      navigate(`/journey/6/${action.payload.ideaId}`)
    } else if (
      action.type === "NAVIGATE_TO_SCREEN" &&
      action.payload?.screenPath
    ) {
      if (onClose) onClose()
      navigate(action.payload.screenPath)
    }
  }

  const handleConfirmAction = async (
    action: import("@/types").CompanionAppAction,
    messageId: string,
  ) => {
    await executeCompanionAction(action, messageId)
  }

  const handleCancelAction = (messageId: string) => {
    cancelCompanionAction(messageId)
  }

  // Friendly human screen name
  const screenName = useMemo(() => {
    const p = effectivePath
    if (p.includes("/journey/5")) return "Make a Plan"
    if (p.includes("/journey/6")) return "Try It"
    if (p.includes("/journey/4")) return "Activity Details"
    if (p.includes("/journey/7")) return "Reflect"
    if (p.includes("/projects")) return "Projects"
    if (p.includes("/explore") || p.includes("/discover")) return "Explore"
    if (p.includes("/saved")) return "Saved Works"
    if (p.includes("/profile")) return "Profile"
    return "Home"
  }, [effectivePath])

  const activeProj = activeProjectId ? projects[activeProjectId] || null : null

  const starterActions: Array<{
    id: string
    title: string
    subtitle: string
    icon: import("@/types").IconName
    accent: string
    onClick: () => void
  }> = [
    {
      id: "discover-try",
      title: "Discover something I could try",
      subtitle: "Find a realistic, low-cost experiment to explore",
      icon: "spark",
      accent: "bg-[#E7F3EA] text-[#1F6442]",
      onClick: () =>
        handleSend(
          "Suggest an interesting, low-cost activity I could try today based on my available time and tools.",
        ),
    },
    {
      id: "combine-interests",
      title: "Connect two of my interests",
      subtitle: "Remix what you enjoy into a new experiment",
      icon: "sliders",
      accent: "bg-[#EDF4FA] text-[#1D5A91]",
      onClick: () =>
        handleSend(
          selectedInterests.length >= 2
            ? `Connect ${selectedInterests.slice(0, 2).join(" and ")} into a playful experiment that fits my situation.`
            : "Suggest a creative experiment that connects two different interests without assuming prior expertise.",
        ),
    },
    {
      id: "adapt-idea",
      title: "Help me adapt an idea",
      subtitle: "Adjust time, budget, device, or materials",
      icon: "wallet",
      accent: "bg-[#FEF5E6] text-[#8B5A19]",
      onClick: () =>
        handleSend(
          `Help me adapt an activity to my current setup (Time: ${situation.time || "flexible"}, Budget: ${situation.budget || "free/low"}, Device: ${situation.devices || "smartphone"}, Internet: ${situation.internet || "limited"}).`,
        ),
    },
    {
      id: "what-i-have",
      title: "What could I make with what I have?",
      subtitle: "Start from everyday items around you",
      icon: "folder",
      accent: "bg-[#EBF2EA] text-[#2B5D3E]",
      onClick: () =>
        handleSend(
          "What can I explore or make using everyday household items and zero budget?",
        ),
    },
    {
      id: "photo-make",
      title: "Explore something using a photo",
      subtitle: "Snap objects, tools or surroundings around you",
      icon: "camera",
      accent: "bg-[#F1ECFA] text-[#5B3B93]",
      onClick: () => setIsCameraModalOpen(true),
    },
    {
      id: "help-current",
      title: "Help me with my current project",
      subtitle: activeProj
        ? `Continue "${activeProj.title}" or think through a step`
        : `Get unstuck or decide what to try next (${screenName})`,
      icon: "help",
      accent: "bg-[#F3F6F2] text-[#355240]",
      onClick: () =>
        handleSend(
          activeProj
            ? `I am working on "${activeProj.title}" (Step ${activeProj.currentStep + 1} of ${activeProj.totalSteps}). Help me think through this step or try a simpler version.`
            : `I came from ${screenName}. What is a gentle first experiment I can try right now?`,
        ),
    },
  ]

  return (
    <div
      className={`flex flex-col bg-[#FBFAF5] ${
        isModal
          ? "absolute inset-x-0 bottom-0 z-50 w-full h-[88%] max-h-[88%] rounded-t-[28px] border-t border-[#D5DDD6] shadow-[0_-12px_40px_rgba(0,0,0,0.18)]"
          : "h-full w-full"
      }`}
      role={isModal ? "dialog" : undefined}
      aria-label="Exploration Companion"
    >
      {/* Drawer Drag handle for mobile modal */}
      {isModal && (
        <div className="flex justify-center pt-2.5 pb-1">
          <div className="h-1.5 w-12 rounded-full bg-[#D1D8D2]" />
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between border-b border-[#E7ECE4] bg-[#FAF7F0]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="-ml-1 flex size-10 shrink-0 items-center justify-center rounded-2xl text-[#2F4234] transition-colors hover:bg-[#EAEFE8] active:scale-95 cursor-pointer"
            >
              <Icon name="back" size={20} />
            </button>
          )}
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#246B49] text-white shadow-2xs">
            <Icon name="spark" size={17} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold text-[#142318]">
              {t("companion.title")}
            </h1>
            <p className="truncate text-[11px] font-medium text-[#55675A]">
              {t("companion.subtitle", { screen: screenName })}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowHistory((prev) => !prev)}
            aria-label="Toggle chat history"
            title="Chat history"
            className={`flex size-9 items-center justify-center rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              showHistory
                ? "border-[#246B49] bg-[#EBF3ED] text-[#246B49]"
                : "border-[#D7DFD8] bg-white text-[#556459] hover:bg-[#F2F6F3]"
            }`}
          >
            <Icon name="chat" size={16} />
          </button>

          <button
            type="button"
            onClick={() => {
              startNewConversation()
              setShowHistory(false)
            }}
            aria-label="Start new conversation"
            title="New conversation"
            className="flex size-9 items-center justify-center rounded-xl border border-[#D7DFD8] bg-white text-[#556459] hover:bg-[#F2F6F3] cursor-pointer"
          >
            <span className="text-base font-bold">+</span>
          </button>

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close companion"
              className="ml-1 flex size-9 items-center justify-center rounded-xl text-[#6B796F] hover:bg-[#EAEFEA] cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      {/* Conversation History Drawer */}
      {showHistory ? (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between pb-3">
            <h3 className="text-xs font-bold tracking-wider text-[#4E6254] uppercase">
              Conversation History ({conversationList.length})
            </h3>
            <button
              type="button"
              onClick={() => {
                startNewConversation()
                setShowHistory(false)
              }}
              className="text-xs font-bold text-[#246B49] underline"
            >
              + New Chat
            </button>
          </div>

          {conversationList.length === 0 ? (
            <p className="mt-6 text-center text-xs text-[#7A887E]">
              No past conversations yet. Ask a question below!
            </p>
          ) : (
            <div className="space-y-2">
              {conversationList.map((conv) => {
                const isActive = conv.id === activeConversationId
                return (
                  <div
                    key={conv.id}
                    className={`flex items-center justify-between rounded-2xl border p-3 text-left transition-colors ${
                      isActive
                        ? "border-[#246B49] bg-[#F1F6F2]"
                        : "border-[#DFE4E0] bg-white hover:bg-[#F9FAF8]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        switchConversation(conv.id)
                        setShowHistory(false)
                      }}
                      className="min-w-0 flex-1"
                    >
                      <p className="truncate text-sm font-semibold text-[#18261E]">
                        {conv.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#6D7B71]">
                        {conv.messages.length} messages •{" "}
                        {new Date(conv.lastUpdatedAt).toLocaleDateString()}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteConversation(conv.id)}
                      aria-label={`Delete conversation ${conv.title}`}
                      className="ml-2 flex size-8 items-center justify-center rounded-lg text-[#859489] hover:bg-[#EAEFEA] hover:text-[#B53B3B]"
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      ) : (
        /* Messages Thread */
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {activeMessages.length === 0 ? (
            /* Creative Exploration Partner Empty State */
            <div className="py-3">
              <div className="rounded-[24px] border border-[#DFEAE0] bg-gradient-to-br from-[#EAF4EB] to-[#FAF7F0] p-4 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#246B49] text-white shadow-xs">
                    <Icon name="spark" size={21} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#142318]">
                      {t("companion.heroTitle")}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#4B5F51]">
                      {t("companion.heroSub")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {starterActions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={action.onClick}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E1E9E0] bg-white p-3 text-left shadow-[0_2px_8px_rgba(20,40,25,0.02)] transition-all hover:border-[#BFD5C2] hover:bg-[#F7FBF7] active:scale-[.99] cursor-pointer"
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${action.accent}`}
                    >
                      <Icon name={action.icon} size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#17251C]">
                        {action.title}
                      </span>
                      <span className="block text-xs leading-snug text-[#5E7063]">
                        {action.subtitle}
                      </span>
                    </div>
                    <Icon name="arrow" size={15} />
                  </button>
                ))}
              </div>

              {suggestedPrompts.length > 0 && (
                <div className="mt-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#5A6D60] uppercase">
                    Quick sparks for {screenName}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {suggestedPrompts.slice(0, 3).map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSend(prompt)}
                        className="rounded-full border border-[#D4E0D6] bg-white px-3 py-1.5 text-xs font-medium text-[#2A543B] transition-colors hover:bg-[#EFF5F0] cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Message list */
            <div className="space-y-4">
              {activeMessages.map((msg) => {
                const isUser = msg.role === "user"
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] min-w-0 break-words rounded-[20px] px-4 py-3 text-sm leading-6 ${
                        isUser
                          ? "rounded-br-sm bg-[#246B49] text-white shadow-sm"
                          : "rounded-bl-sm border border-[#DFE4E0] bg-white text-[#213127] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                      }`}
                    >
                      {!isUser && (
                        <div className="mb-1.5 flex items-center gap-1.5">
                          {msg.source === "gemini" ? (
                            <span className="rounded-full bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-bold text-[#195CDD]">
                              Gemini AI
                            </span>
                          ) : (
                            <span className="rounded-full bg-[#F0F3EF] px-2 py-0.5 text-[10px] font-medium text-[#5A6D5E]">
                              Basic assistant
                            </span>
                          )}
                        </div>
                      )}

                      {/* User photo attachment preview */}
                      {isUser &&
                        msg.attachment &&
                        (msg.attachment.previewUrl ? (
                          <div className="mb-2.5 overflow-hidden rounded-2xl border border-white/20 bg-black/10 shadow-inner">
                            <img
                              src={msg.attachment.previewUrl}
                              alt="Captured activity step"
                              className="max-h-44 w-auto rounded-xl object-contain mx-auto"
                            />
                          </div>
                        ) : (
                          <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-white/20 bg-black/15 px-3 py-2 text-[11px] text-white/80">
                            <Icon name="camera" size={14} />
                            <span>
                              Photo attached in previous session (image data
                              cleared on reload for privacy)
                            </span>
                          </div>
                        ))}

                      {/* User activity context tag */}
                      {isUser && msg.activityContext && (
                        <div className="mb-2 flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1 text-[11px] font-medium text-white/90">
                          <Icon name="spark" size={12} />
                          <span className="truncate">
                            {msg.activityContext.activityTitle}
                            {msg.activityContext.stepIndex !== undefined
                              ? ` • Step ${msg.activityContext.stepIndex + 1}`
                              : ""}
                          </span>
                        </div>
                      )}

                      <p className="whitespace-pre-line">{msg.text}</p>

                      {/* Required Confirmation Card */}
                      {msg.action && msg.requiresConfirmation && (
                        <div>
                          {msg.confirmationStatus === "pending" && (
                            <div className="mt-3 rounded-2xl border border-[#E7DFD0] bg-[#FFFBF3] p-3 text-xs">
                              <div className="flex items-center gap-1.5 font-bold text-[#8A5E26]">
                                <Icon name="spark" size={14} /> Action
                                confirmation required
                              </div>
                              <p className="mt-1 text-[#655032]">
                                {msg.action.confirmationPrompt ||
                                  "Do you want to apply this modification?"}
                              </p>
                              <div className="mt-3 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleConfirmAction(msg.action!, msg.id)
                                  }
                                  className="rounded-xl bg-[#246B49] px-3.5 py-1.5 font-bold text-white shadow-sm hover:bg-[#1B563A]"
                                >
                                  Confirm & apply
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleCancelAction(msg.id)}
                                  className="rounded-xl border border-[#D5DDD6] bg-white px-3 py-1.5 font-medium text-[#5E6D62] hover:bg-[#F2F5F2]"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}

                          {msg.confirmationStatus === "confirmed" && (
                            <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-[#E8F2EC] px-3 py-1.5 text-xs font-bold text-[#236B48]">
                              <Icon name="check" size={14} /> Confirmed &
                              applied to project
                            </div>
                          )}

                          {msg.confirmationStatus === "cancelled" && (
                            <div className="mt-2.5 rounded-xl bg-[#F4F6F4] px-3 py-1.5 text-xs text-[#738276]">
                              ✕ Modification cancelled. Plan remains unchanged.
                            </div>
                          )}
                        </div>
                      )}

                      {/* Generated Activity Card */}
                      {msg.action &&
                        msg.action.type === "START_GENERATED_ACTIVITY" &&
                        msg.action.payload?.generatedActivity && (
                          <div className="mt-3.5 rounded-2xl border border-[#246B49]/20 bg-[#F4F9F5] p-3.5 text-xs text-[#1E3024] shadow-sm">
                            <div className="flex items-center gap-1.5 font-bold text-[#246B49]">
                              <span className="rounded-full bg-[#E0EFE5] px-2 py-0.5 text-[10px] font-bold text-[#246B49]">
                                ✨ Custom Learning Plan
                              </span>
                              <span className="text-[11px] text-[#5A7363]">
                                {msg.action.payload.generatedActivity.eyebrow}
                              </span>
                            </div>

                            <h4 className="mt-2 text-sm font-bold text-[#15291C]">
                              {msg.action.payload.generatedActivity.title}
                            </h4>

                            <p className="mt-1 text-[#3C5243] leading-relaxed">
                              {msg.action.payload.generatedActivity.description}
                            </p>

                            {/* Tags: Difficulty, Time */}
                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[10px]">
                              <span className="rounded-md bg-white border border-[#D5E4D8] px-2 py-0.5 font-semibold text-[#29563B]">
                                ⏱{" "}
                                {
                                  msg.action.payload.generatedActivity
                                    .estimatedTime
                                }
                              </span>
                              <span className="rounded-md bg-white border border-[#D5E4D8] px-2 py-0.5 font-semibold text-[#29563B]">
                                ⚡{" "}
                                {
                                  msg.action.payload.generatedActivity
                                    .difficulty
                                }
                              </span>
                            </div>

                            {/* Safety Callout */}
                            {msg.action.payload.generatedActivity
                              .safetyConsiderations && (
                              <div className="mt-2.5 rounded-xl border border-[#F2D79E] bg-[#FFF8EB] p-2.5 text-[11px] text-[#7A5016]">
                                <span className="font-bold">
                                  ⚠️ Safety check:{" "}
                                </span>
                                <span>
                                  {
                                    msg.action.payload.generatedActivity
                                      .safetyConsiderations
                                  }
                                </span>
                              </div>
                            )}

                            {/* Required Materials */}
                            {msg.action.payload.generatedActivity
                              .requiredMaterials.length > 0 && (
                              <div className="mt-2.5 text-[11px] text-[#42584A]">
                                <span className="font-bold text-[#234531]">
                                  Materials needed:{" "}
                                </span>
                                <span>
                                  {msg.action.payload.generatedActivity.requiredMaterials.join(
                                    ", ",
                                  )}
                                </span>
                              </div>
                            )}

                            {/* Steps Preview */}
                            {msg.action.payload.generatedActivity.steps.length >
                              0 && (
                              <div className="mt-3 border-t border-[#D9E6DC] pt-2.5">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-[#4E6756]">
                                  Activity Steps (
                                  {
                                    msg.action.payload.generatedActivity.steps
                                      .length
                                  }
                                  ):
                                </p>
                                <ol className="mt-1.5 space-y-1 text-[11px] text-[#2F4435]">
                                  {msg.action.payload.generatedActivity.steps.map(
                                    (st, sIdx) => (
                                      <li
                                        key={sIdx}
                                        className="flex items-start gap-1.5"
                                      >
                                        <span className="font-bold text-[#246B49]">
                                          {sIdx + 1}.
                                        </span>
                                        <span>
                                          <strong>{st.title}:</strong>{" "}
                                          {st.action}
                                        </span>
                                      </li>
                                    ),
                                  )}
                                </ol>
                              </div>
                            )}

                            {/* Action Button */}
                            <div className="mt-3.5">
                              {msg.action.isExecuted ? (
                                <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#246B49] py-2 text-xs font-bold text-white">
                                  <Icon name="check" size={14} /> Activity
                                  Started & Loaded
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleExecuteAction(msg.action!, msg.id)
                                  }
                                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#246B49] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1A5338]"
                                >
                                  <span>
                                    {msg.action.label ||
                                      "Start this custom activity"}
                                  </span>
                                  <Icon name="arrow" size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                      {/* Actionable Idea Card when Companion references a catalogue activity */}
                      {(() => {
                        const targetIdeaId =
                          msg.relatedIdeaId || msg.action?.payload?.ideaId
                        const pool = allIdeas.length > 0 ? allIdeas : ideas
                        const rawMatched = targetIdeaId
                          ? pool.find((i) => i.id === targetIdeaId)
                          : undefined
                        if (!rawMatched) return null
                        const matchedIdea = localizeIdea(rawMatched)
                        const isSaved = savedIdeaIds.includes(matchedIdea.id)
                        const existingProj = projects[matchedIdea.id]
                        const fit = getIdeaCircumstanceFit(
                          rawMatched,
                          situation,
                          lang,
                        )
                        return (
                          <div className="mt-3 overflow-hidden rounded-2xl border border-[#DCE8DD] bg-[#F6FAF6] text-xs">
                            <ActivityThumbnail
                              idea={rawMatched}
                              lang={lang}
                              aspectClass="aspect-[16/9]"
                              topRightSlot={
                                <button
                                  type="button"
                                  onClick={() => toggleSavedIdea(matchedIdea.id)}
                                  aria-label={
                                    isSaved
                                      ? `Remove ${matchedIdea.title} from saved`
                                      : `Save ${matchedIdea.title} for later`
                                  }
                                  className={`rounded-lg px-2 py-1 text-[10px] font-bold shadow-xs backdrop-blur-xs cursor-pointer ${
                                    isSaved
                                      ? "bg-[#246B49] text-white"
                                      : "bg-white/95 text-[#526658]"
                                  }`}
                                >
                                  {isSaved ? "Saved ✓" : "Save"}
                                </button>
                              }
                            />
                            <div className="p-3">
                              <div className="min-w-0">
                                <span className="text-[10px] font-bold tracking-wider text-[#2F6443] uppercase">
                                  {matchedIdea.eyebrow}
                                </span>
                                <p className="font-bold text-[#142318]">
                                  {matchedIdea.title}
                                </p>
                              </div>
                              <p className="mt-1 text-[11px] text-[#516356]">
                                ⏱ {matchedIdea.time} • {fit.costLabel}
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOpenActivity(matchedIdea.id)
                                  }
                                  className="flex-1 rounded-xl bg-[#246B49] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#1B5338] cursor-pointer"
                                >
                                  Explore this idea
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddOrContinueProject(matchedIdea.id)
                                  }
                                  className="rounded-xl border border-[#C6DEC9] bg-white px-2.5 py-2 text-[11px] font-bold text-[#205739] hover:bg-[#EBF4ED] cursor-pointer"
                                >
                                  {existingProj
                                    ? "Continue project"
                                    : "Add to project"}
                                </button>
                              </div>
                            </div>
                          </div>
                        )
                      })()}

                      {/* Direct Action Button (Non-activity navigation/plan actions) */}
                      {msg.action &&
                        !msg.requiresConfirmation &&
                        msg.action.type !== "START_GENERATED_ACTIVITY" &&
                        msg.action.type !== "NAVIGATE_TO_ACTIVITY" && (
                          <div className="mt-3 border-t border-[#EEF2EE] pt-2.5">
                            {msg.action.isExecuted ? (
                              <div className="flex items-center gap-1.5 rounded-xl bg-[#E8F2EC] px-3 py-1.5 text-xs font-semibold text-[#236B48]">
                                <Icon name="check" size={14} /> Action completed
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleExecuteAction(msg.action!, msg.id)
                                }
                                className="flex w-full items-center justify-between rounded-xl bg-[#246B49] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1E573B] cursor-pointer"
                              >
                                <span>{msg.action.label}</span>
                                <Icon name="arrow" size={14} />
                              </button>
                            )}
                          </div>
                        )}
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-[#7E8C82]">
                      <span>{isUser ? "You" : "Companion"}</span>
                      {!isUser && (
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold ${
                            msg.source === "gemini"
                              ? "bg-[#E6F3E9] text-[#226442]"
                              : "bg-[#EDEDEA] text-[#69756D]"
                          }`}
                        >
                          {msg.source === "gemini"
                            ? "Gemini AI"
                            : "Basic assistant"}
                        </span>
                      )}
                      <span>•</span>
                      <span>
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    {/* Follow-up suggestions */}
                    {!isUser &&
                      msg.suggestions &&
                      msg.suggestions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {msg.suggestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => handleSend(suggestion)}
                              className="rounded-full border border-[#D5DFD8] bg-white px-3 py-1 text-[11px] font-medium text-[#2E583F] hover:bg-[#EFF5F0]"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                )
              })}

              {/* Animated Thinking Bubble */}
              {isAssistantThinking && (
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1.5 rounded-[20px] rounded-bl-sm border border-[#DFE4E0] bg-white px-4 py-3 text-xs font-semibold text-[#536458]">
                    <div className="flex gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-[#246B49]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-[#246B49] [animation-delay:0.2s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-[#246B49] [animation-delay:0.4s]" />
                    </div>
                    <span className="ml-1 text-[11px]">
                      Companion is thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      )}

      {/* Input Form */}
      <footer className="border-t border-[#E8EDE9] bg-white p-3">
        {/* Staged Photo Attachment Card */}
        {stagedAttachment && (
          <div className="mb-2.5 rounded-2xl border border-[#CDE1D2] bg-[#F2F8F3] p-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <img
                  src={stagedAttachment.previewUrl}
                  alt="Attachment preview"
                  className="size-12 shrink-0 rounded-xl border border-[#B9D4BF] object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E5638]">
                    <Icon name="camera" size={14} />
                    <span>Photo attached</span>
                  </div>
                  {stagedActivityContext ? (
                    <p className="truncate text-[11px] text-[#55735E]">
                      {stagedActivityContext.activityTitle} • Step{" "}
                      {(stagedActivityContext.stepIndex ?? 0) + 1}
                    </p>
                  ) : (
                    <p className="truncate text-[11px] text-[#55735E]">
                      Ready to ask Companion
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStagedAttachment(null)
                  setStagedActivityContext(null)
                }}
                aria-label="Remove photo"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#526657] shadow-xs hover:bg-[#EAEFEA]"
              >
                ×
              </button>
            </div>

            {/* Quick Photo Prompt Chips */}
            <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#DDECE1] pt-2">
              {[
                "What could I make using this?",
                "Can this object help me explore a new skill?",
                "What can I experiment with using these materials?",
                "Can you suggest a simple project using what you see?",
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  disabled={isAssistantThinking}
                  className="rounded-full border border-[#BCD4C2] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#25633F] transition-colors hover:bg-[#E6F2E9]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setIsCameraModalOpen(true)}
            aria-label="Attach photo from camera or files"
            disabled={isAssistantThinking}
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-[#D5DED7] bg-[#FAFAF7] text-[#246B49] transition-colors hover:border-[#246B49] hover:bg-[#EEF4ED]"
          >
            <Icon name="camera" size={19} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              stagedAttachment
                ? "Add a question, or tap Send to inspect..."
                : t("companion.inputPlaceholder")
            }
            disabled={isAssistantThinking}
            className="flex-1 rounded-2xl border border-[#D5DED7] bg-[#FAFAF7] px-4 py-3 text-sm text-[#18261E] placeholder-[#819085] focus:border-[#246B49] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={
              (!input.trim() && !stagedAttachment) || isAssistantThinking
            }
            aria-label="Send message"
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#246B49] text-white shadow-sm transition-opacity disabled:opacity-40"
          >
            <Icon name="send" size={17} />
          </button>
        </form>
        {!isOnline ? (
          <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl bg-[#FFF6E5] px-3 py-1.5 text-[11px] font-medium text-[#6E4912]">
            <span>{t("companion.offlineNote")}</span>
            {activeMessages.some((m) => m.role === "user") && (
              <button
                type="button"
                onClick={() => {
                  const lastUserMsg = [...activeMessages]
                    .reverse()
                    .find((m) => m.role === "user")
                  if (lastUserMsg) handleSend(lastUserMsg.text)
                }}
                className="shrink-0 rounded-lg bg-white px-2 py-0.5 text-[10px] font-bold text-[#6E4912] border border-[#E5CFA3] cursor-pointer"
              >
                {t("companion.retry")}
              </button>
            )}
          </div>
        ) : (
          <p className="mt-1.5 text-center text-[10px] text-[#56685B]">
            AI Companion online • Offline basic helper when disconnected
          </p>
        )}

        {/* In-drawer Camera Capture Modal */}
        <CameraCaptureModal
          isOpen={isCameraModalOpen}
          onClose={() => setIsCameraModalOpen(false)}
          onConfirm={(attachment) => {
            setIsCameraModalOpen(false)
            setStagedAttachment(attachment)
          }}
          activityTitle={stagedActivityContext?.activityTitle}
          stepTitle={stagedActivityContext?.stepTitle}
        />
      </footer>
    </div>
  )
}
