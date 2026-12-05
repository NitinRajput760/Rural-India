import { useState, useEffect, useMemo } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import { CameraCaptureModal } from "@/components/camera/CameraCaptureModal"
import { VideoCard } from "@/components/video/VideoCard"
import { VideoLearningModal } from "@/components/video/VideoLearningModal"
import { getVideosForActivity } from "@/services/videoService"
import { useTranslation } from "@/services/i18n"
import type {
  ImageAttachment,
  ActivityHelpContext,
  ActivityVideo,
} from "@/types"

export function TryItScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const {
    simplified,
    plan,
    currentStep,
    selectedIdea,
    situation,
    projectPaused,
    markProjectCompleted,
    updateProjectStep,
    pauseProject,
    resumeProject,
    startOrResumeProject,
    openAssistant,
    sendAssistantMessage,
    stagePhotoHelp,
    getIdea,
  } = useAppState()

  const currentIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea
  const [tryMessage, setTryMessage] = useState("")
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false)
  const [activeVideoModal, setActiveVideoModal] =
    useState<ActivityVideo | null>(null)

  useEffect(() => {
    if (ideaId) {
      const match = getIdea(ideaId)
      if (match && match.id !== selectedIdea.id) {
        startOrResumeProject(match)
      }
    }
  }, [ideaId, selectedIdea.id, startOrResumeProject, getIdea])

  const fallbackStep = {
    title: "Prepare your space",
    action: "Review your plan and make sure you have what you need.",
    materials: "Basic items",
    time: "5-10 min",
    alternative: "Take your time or ask for help.",
  }

  const activePlan = simplified ? plan.slice(0, 2) : plan
  const totalSteps = Math.max(1, activePlan.length)
  const stepIndex = Math.min(currentStep, totalSteps - 1)
  const activeStep = activePlan[stepIndex] || fallbackStep
  const isLastStep = currentStep >= totalSteps - 1

  const progressPercent = Math.min(
    100,
    Math.round((Math.min(currentStep + 1, totalSteps) / totalSteps) * 100),
  )

  const handleBack = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1
      updateProjectStep(currentIdea.id, prevStep)
      setTryMessage("")
    } else {
      navigate(`/journey/5/${currentIdea.id}`)
    }
  }

  const handleTogglePause = () => {
    const nextPaused = !projectPaused
    if (nextPaused) {
      pauseProject(currentIdea.id)
    } else {
      resumeProject(currentIdea.id)
    }
    setTryMessage(
      nextPaused
        ? "Paused. Your place is saved here, so you can return when ready."
        : "Resumed! You can continue working on this step.",
    )
  }

  const handleCameraCaptureConfirm = (image: ImageAttachment) => {
    setIsCameraModalOpen(false)

    const activityHelpContext: ActivityHelpContext = {
      ideaId: currentIdea.id,
      activityTitle: currentIdea.title,
      stepIndex: stepIndex,
      stepTitle: activeStep.title,
      stepAction: activeStep.action,
      stepMaterials: activeStep.materials,
    }

    stagePhotoHelp(image, activityHelpContext)
  }

  const stepVideos = useMemo(
    () => getVideosForActivity(currentIdea.id, stepIndex),
    [currentIdea.id, stepIndex],
  )

  const handleAskAboutVideo = (video: ActivityVideo) => {
    setActiveVideoModal(null)
    const activityHelpContext: ActivityHelpContext = {
      ideaId: currentIdea.id,
      activityTitle: currentIdea.title,
      stepIndex: stepIndex,
      stepTitle: activeStep.title,
      stepAction: activeStep.action,
      stepMaterials: activeStep.materials,
    }
    sendAssistantMessage(
      `I'm watching the demonstration "${video.title}" for Step ${stepIndex + 1}: ${activeStep.title}. Can you explain how this works with my materials?`,
      undefined,
      undefined,
      activityHelpContext,
    )
    openAssistant()
  }

  return (
    <ScreenShell
      step={3}
      maxSteps={4}
      eyebrow={t("try.eyebrow")}
      title={t("try.title")}
      onBack={handleBack}
    >
      <div className="mt-5 flex items-center justify-between text-sm text-[#667068]">
        <span>
          {t("shell.stepOf", {
            step: Math.min(currentStep + 1, totalSteps),
            max: totalSteps,
          })}
        </span>
        <span>{t("try.pace")}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E1E6DF]">
        <div
          className="h-full rounded-full bg-[#4B8A62] transition-all"
          style={{
            width: `${progressPercent}%`,
          }}
        />
      </div>
      <article className="mt-6 rounded-[26px] border border-[#DCE3DB] bg-white p-6 shadow-[0_8px_28px_rgba(42,62,48,.07)]">
        <span className="text-xs font-bold tracking-[.13em] text-[#4B785E] uppercase">
          {t("try.currentStep")}
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-[-.025em]">
          {activeStep.title}
        </h2>
        <p className="mt-3 leading-7 text-[#526057]">{activeStep.action}</p>

        {activeStep.safetyWarning && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F59E0B]/30 bg-[#FFFBEB] p-3 text-xs leading-5 text-[#92400E]">
            <span className="text-sm leading-none shrink-0" aria-hidden="true">
              ⚠️
            </span>
            <div>
              <span className="font-bold">{t("try.safetyNote")} </span>
              {activeStep.safetyWarning}
            </div>
          </div>
        )}

        <div className="mt-5 space-y-2 rounded-2xl bg-[#F5F7F2] p-4 text-sm">
          <p>
            <span className="font-bold">{t("try.mayNeed")} </span>
            {activeStep.materials}
          </p>
          <p>
            <span className="font-bold">{t("try.exampleTime")} </span>
            {activeStep.time}
          </p>
        </div>
      </article>

      {/* 2. WATCH — Verified Video Demonstration */}
      {stepVideos.length > 0 && (
        <section className="mt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#246B49] uppercase">
              🎬 Watch demonstration
            </span>
            <span className="rounded-full bg-[#EBF3ED] px-2 py-0.5 text-[10px] font-bold text-[#246B49]">
              Verified Video
            </span>
          </div>

          <div className="space-y-3">
            {stepVideos.map((vid) => (
              <VideoCard
                key={vid.id}
                video={vid}
                situation={situation}
                onWatch={(v) => setActiveVideoModal(v)}
                onAskCompanion={handleAskAboutVideo}
              />
            ))}
          </div>
        </section>
      )}

      <div className="mt-6">
        <PrimaryButton
          onClick={() => {
            setTryMessage("")
            if (isLastStep) {
              markProjectCompleted(currentIdea.id)
              navigate(`/journey/7/${currentIdea.id}`)
            } else {
              updateProjectStep(currentIdea.id, currentStep + 1)
            }
          }}
        >
          <Icon name="check" />
          {isLastStep ? t("try.triedStep") : t("try.markComplete")}
        </PrimaryButton>
      </div>
      <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setIsCameraModalOpen(true)}
          className="min-[360px]:col-span-2 flex items-center justify-center gap-2 rounded-xl border border-[#246B49] bg-[#F1F7F3] px-4 py-3 text-sm font-bold text-[#1C593C] shadow-xs transition hover:bg-[#E3EFE6] active:scale-[0.99] cursor-pointer"
        >
          <Icon name="camera" size={18} />
          <span>{t("try.askPhoto")}</span>
        </button>
        <button
          type="button"
          onClick={handleTogglePause}
          className="support-button"
        >
          <Icon name="pause" size={18} />
          {projectPaused ? t("projects.resume") : t("projects.pause")}
        </button>
        <button
          type="button"
          onClick={() =>
            setTryMessage(
              "Try asking someone you trust to look at this step with you. You can also return to the plan and edit it.",
            )
          }
          className="support-button"
        >
          <Icon name="help" size={18} /> {t("try.askHelp")}
        </button>
        <button
          type="button"
          onClick={() =>
            setTryMessage(`Alternative: ${activeStep.alternative}`)
          }
          className="support-button col-span-2"
        >
          {t("try.alternative")}
        </button>
      </div>
      {tryMessage && (
        <div
          role="status"
          className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-[#D5E2D7] bg-[#EDF5EE] p-3.5 text-xs leading-5 text-[#365242]"
        >
          <span>{tryMessage}</span>
          <button
            type="button"
            onClick={() => setTryMessage("")}
            className="text-xs font-bold text-[#4B785E] hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}
      <p className="mt-5 text-center text-xs text-[#55675A]">
        {t("try.footerHint")}
      </p>

      {/* Camera Capture Modal */}
      <CameraCaptureModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onConfirm={handleCameraCaptureConfirm}
        activityTitle={currentIdea.title}
        stepTitle={activeStep.title}
      />

      {/* Video Learning Modal */}
      <VideoLearningModal
        video={activeVideoModal}
        activityTitle={currentIdea.title}
        stepIndex={stepIndex}
        onClose={() => setActiveVideoModal(null)}
        onAskCompanion={handleAskAboutVideo}
      />
    </ScreenShell>
  )
}
