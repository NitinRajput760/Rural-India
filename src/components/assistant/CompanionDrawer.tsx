import { useState, useRef, useEffect, useMemo } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import { getContextualPrompts } from "@/services/assistant"
import { CameraCaptureModal } from "@/components/camera/CameraCaptureModal"
import type { AssistantContext } from "@/types"

interface CompanionDrawerProps {
  isModal?: boolean
  onClose?: () => void
}

export function CompanionDrawer({
  isModal = true,
  onClose,
}: CompanionDrawerProps) {
  const navigate = useNavigate()
  const location = useLocation()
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
    openIdea,
    executeCompanionAction,
    cancelCompanionAction,
  } = useAppState()

  const [input, setInput] = useState("")
  const [showHistory, setShowHistory] = useState(false)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Current screen context
  const currentContext: AssistantContext = useMemo(
    () => ({
      currentScreen: location.pathname,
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
      location.pathname,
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
    const match = ideas.find((i) => i.id === ideaId)
    if (match) {
      openIdea(match)
      if (onClose) onClose()
      navigate(`/journey/4/${match.id}`)
    }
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
    const p = location.pathname
    if (p.includes("/journey/5")) return "Make a Plan"
    if (p.includes("/journey/6")) return "Try It"
    if (p.includes("/journey/4")) return "Activity Details"
    if (p.includes("/projects")) return "My Projects"
    if (p.includes("/discover")) return "Discover"
    if (p.includes("/saved")) return "Saved Works"
    if (p.includes("/profile")) return "Profile"
    return "Home"
  }, [location.pathname])

  return (
    <div
      className={`flex flex-col bg-[#FBFAF5] ${
        isModal
          ? "absolute inset-x-0 bottom-0 z-50 w-full h-[88%] max-h-[88%] rounded-t-[28px] border-t border-[#D5DDD6] shadow-[0_-12px_40px_rgba(0,0,0,0.18)]"
          : "h-full w-full"
      }`}
      role="dialog"
      aria-label="Discovery Companion"
    >
      {/* Drawer Drag handle for mobile */}
      {isModal && (
        <div className="flex justify-center pt-2.5 pb-1">
          <div className="h-1.5 w-12 rounded-full bg-[#D1D8D2]" />
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between border-b border-[#E8EDE9] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#246B49] text-white">
            <Icon name="spark" size={17} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#17231C]">Companion</h2>
              <span className="rounded-full bg-[#EBF3ED] px-2 py-0.5 text-[10px] font-semibold text-[#296D4B]">
                Rule-based
              </span>
            </div>
            <p className="text-[11px] text-[#69786E]">
              Assisting on: {screenName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowHistory((prev) => !prev)}
            aria-label="Toggle chat history"
            title="Chat history"
            className={`flex size-9 items-center justify-center rounded-xl border text-xs font-semibold transition-colors ${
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
            className="flex size-9 items-center justify-center rounded-xl border border-[#D7DFD8] bg-white text-[#556459] hover:bg-[#F2F6F3]"
          >
            <span className="text-base font-bold">+</span>
          </button>

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close companion"
              className="ml-1 flex size-9 items-center justify-center rounded-xl text-[#6B796F] hover:bg-[#EAEFEA]"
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
            /* Friendly Empty State */
            <div className="py-6 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E6F0E8] text-[#246B49]">
                <Icon name="spark" size={26} />
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#17231C]">
                How can I help your journey?
              </h3>
              <p className="mx-auto mt-1 max-w-[280px] text-xs leading-5 text-[#5D6B61]">
                Ask for suggestions, simplify steps, or explore ideas that match
                what you have at home.
              </p>

              <div className="mt-6 text-left">
                <p className="text-[11px] font-bold tracking-wider text-[#576A5D] uppercase">
                  Suggested questions:
                </p>
                <div className="mt-2.5 space-y-2">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="flex min-h-11 w-full items-center justify-between rounded-2xl border border-[#D9DFDA] bg-white px-3.5 py-2.5 text-left text-xs font-semibold text-[#2C4A38] shadow-[0_2px_6px_rgba(0,0,0,0.02)] transition-colors hover:bg-[#F4F8F5]"
                    >
                      <span>{prompt}</span>
                      <Icon name="arrow" size={14} />
                    </button>
                  ))}
                </div>
              </div>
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
                      className={`max-w-[85%] rounded-[20px] px-4 py-3 text-sm leading-6 ${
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

                      {/* Direct Action Button (Standard actions) */}
                      {msg.action &&
                        !msg.requiresConfirmation &&
                        msg.action.type !== "START_GENERATED_ACTIVITY" && (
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
                                className="flex w-full items-center justify-between rounded-xl bg-[#246B49] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1E573B]"
                              >
                                <span>{msg.action.label}</span>
                                <Icon name="arrow" size={14} />
                              </button>
                            )}
                          </div>
                        )}

                      {/* Fallback embedded activity link if action not already present */}
                      {!msg.action && msg.relatedIdeaId && (
                        <div className="mt-3 border-t border-[#EEF2EE] pt-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenActivity(msg.relatedIdeaId!)
                            }
                            className="flex w-full items-center justify-between rounded-xl bg-[#E8F2EB] px-3 py-2 text-xs font-bold text-[#1E5638] transition-colors hover:bg-[#D7EBDD]"
                          >
                            <span>Open recommended activity</span>
                            <Icon name="arrow" size={14} />
                          </button>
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

            {/* Quick Question Chips */}
            <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#DDECE1] pt-2">
              {[
                "What am I doing wrong?",
                "Why is this not working?",
                "What should I do next?",
                "Can I do this without this material?",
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
                : "Ask companion anything..."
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
        <p className="mt-1.5 text-center text-[10px] text-[#7A887E]">
          Connected to Gemini AI • Grounded in verified catalogue
        </p>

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
