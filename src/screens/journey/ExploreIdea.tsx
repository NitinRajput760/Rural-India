import { useEffect, useState, useMemo } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { ActivityThumbnail } from "@/components/ui/VisualCard"
import { FieldLabel } from "@/components/ui/FieldLabel"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { InfoRow } from "@/components/ui/InfoRow"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import { VideoCard } from "@/components/video/VideoCard"
import { VideoLearningModal } from "@/components/video/VideoLearningModal"
import { getVideosForActivity } from "@/services/videoService"
import { getIdeaCircumstanceFit, getIdeaTags } from "@/services/adaptability"
import { useTranslation } from "@/services/i18n"
import type { ActivityVideo } from "@/types"

export function ExploreIdeaScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const { t, lang, localizeIdea } = useTranslation()
  const {
    selectedIdea,
    setSelectedIdea,
    startOrResumeProject,
    allIdeas,
    getIdea,
    situation,
    savedIdeaIds,
    toggleSavedIdea,
    sendAssistantMessage,
    openAssistant,
  } = useAppState()

  const rawIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea
  const currentIdea = localizeIdea(rawIdea)
  const [activeVideoModal, setActiveVideoModal] =
    useState<ActivityVideo | null>(null)

  const isSaved = savedIdeaIds.includes(currentIdea.id)
  const fit = useMemo(
    () => getIdeaCircumstanceFit(rawIdea, situation, lang),
    [rawIdea, situation, lang],
  )
  const { relatedInterests, practiseFocus } = useMemo(
    () => getIdeaTags(rawIdea, lang),
    [rawIdea, lang],
  )

  const activityVideos = useMemo(
    () => getVideosForActivity(currentIdea.id),
    [currentIdea.id],
  )

  const handleAskAboutVideo = (video: ActivityVideo) => {
    setActiveVideoModal(null)
    sendAssistantMessage(
      `I'm looking at the video demonstration "${video.title}" for ${currentIdea.title}. Can you explain how this works with my materials?`,
    )
    openAssistant()
  }

  const handleAdaptToSituation = () => {
    sendAssistantMessage(
      `Adapt "${currentIdea.title}" to my situation (Time: ${situation.time || "flexible"}, Budget: ${situation.budget || "low/free"}, Device: ${situation.devices || "smartphone"}, Internet: ${situation.internet || "limited"}). Suggest a realistic free or simpler starting version.`,
    )
    navigate("/companion", {
      state: { from: `/journey/4/${currentIdea.id}` },
    })
  }

  useEffect(() => {
    if (ideaId && ideaId !== selectedIdea.id) {
      const match = getIdea(ideaId)
      if (match) {
        setSelectedIdea(match)
      }
    }
  }, [ideaId, selectedIdea.id, setSelectedIdea, getIdea])

  const handleNextIdea = () => {
    const list = allIdeas.length > 0 ? allIdeas : ideas
    const currentIndex = list.findIndex((i) => i.id === currentIdea.id)
    const nextIdea = list[(currentIndex + 1) % list.length]
    setSelectedIdea(nextIdea)
    navigate(`/journey/4/${nextIdea.id}`)
  }

  return (
    <ScreenShell
      step={1}
      maxSteps={4}
      eyebrow={currentIdea.eyebrow}
      title={currentIdea.title}
      onBack={() => navigate(-1)}
    >
      <ActivityThumbnail
        idea={rawIdea}
        lang={lang}
        aspectClass="aspect-[16/9]"
        className="mt-3 rounded-2xl border border-[#DCE8DD] shadow-xs"
      />
      <div className="mt-3.5 rounded-2xl bg-[#EAF2E8] p-4 text-[#29563B]">
        <p className="text-sm leading-relaxed font-medium">
          {currentIdea.description}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {relatedInterests.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E5638]"
            >
              {t("card.interestPrefix")} {tag}
            </span>
          ))}
          <span className="rounded-full bg-[#FEF6E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#7A541C]">
            {practiseFocus}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <section>
          <FieldLabel>{t("idea.whyInterest")}</FieldLabel>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D53]">
            {currentIdea.fit}
          </p>
        </section>

        {/* Simpler Alternative Banner when user constraints apply */}
        {fit.simplerAlternative && (
          <section className="rounded-2xl border border-[#CFE0D3] bg-[#F4F9F5] p-3.5 text-xs text-[#24573A]">
            <p className="font-bold">{t("idea.simplerOptionTitle")}</p>
            <p className="mt-0.5 leading-relaxed">{fit.simplerAlternative}</p>
          </section>
        )}

        <section className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-3.5">
            <InfoRow icon="clock" label={t("idea.timeLabel")} />
            <p className="mt-1.5 text-sm font-bold text-[#142318]">
              {currentIdea.time}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-3.5">
            <InfoRow icon="wallet" label={t("idea.costLabel")} />
            <p className="mt-1.5 text-sm font-bold text-[#142318]">
              {fit.costLabel}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-3.5">
            <InfoRow icon="sliders" label={t("idea.deviceLabel")} />
            <p className="mt-1.5 text-sm font-bold text-[#142318]">
              {fit.deviceLabel}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-3.5">
            <InfoRow icon="globe" label={t("idea.internetLabel")} />
            <p className="mt-1.5 text-sm font-bold text-[#142318]">
              {fit.internetLabel}
            </p>
          </div>
        </section>

        <section>
          <FieldLabel>{t("idea.whatYouNeed")}</FieldLabel>
          <ul className="mt-2.5 space-y-2">
            {currentIdea.needs.map((need) => (
              <li
                key={need}
                className="flex items-center gap-2.5 text-xs font-medium text-[#4D5A51]"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E6F1E9] text-[#397655]">
                  <Icon name="check" size={12} />
                </span>
                {need}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[22px] border border-[#CFE0D3] bg-white p-4">
          <p className="text-xs font-bold tracking-[.12em] text-[#3B6A4C] uppercase">
            {t("idea.firstExperiment")}
          </p>
          <p className="mt-1.5 text-sm leading-6 font-medium text-[#17261C]">
            {currentIdea.experiment}
          </p>
        </section>

        <section className="rounded-2xl bg-[#F4EEE0] p-4">
          <p className="text-xs font-bold text-[#5E5136]">
            {t("idea.keepInMind")}
          </p>
          <p className="mt-1 text-xs leading-5 text-[#665E4C]">
            {currentIdea.caution}
          </p>
        </section>

        {activityVideos.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#246B49] uppercase">
                🎬 Watch demonstration ({activityVideos.length})
              </span>
              <span className="rounded-full bg-[#EBF3ED] px-2 py-0.5 text-[10px] font-bold text-[#246B49]">
                Verified Video
              </span>
            </div>
            <div className="space-y-3">
              {activityVideos.slice(0, 2).map((vid) => (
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
      </div>

      {/* Actions: Explore/Plan, Save for later, Adapt to situation */}
      <div className="mt-6 space-y-2.5">
        <PrimaryButton
          onClick={() => {
            startOrResumeProject(currentIdea)
            navigate(`/journey/5/${currentIdea.id}`)
          }}
        >
          {t("idea.seeSteps")} <Icon name="arrow" />
        </PrimaryButton>
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          <SecondaryButton onClick={() => toggleSavedIdea(currentIdea.id)}>
            {isSaved ? t("card.saved") : t("card.save")}
          </SecondaryButton>
          <SecondaryButton onClick={handleAdaptToSituation}>
            {t("idea.adaptSituation")}
          </SecondaryButton>
        </div>
        <button
          type="button"
          onClick={handleNextIdea}
          className="w-full py-2 text-center text-xs font-semibold text-[#455E4E] hover:text-[#246B49] cursor-pointer"
        >
          {t("idea.tryAnother")}
        </button>
      </div>

      <p className="mt-3 text-center text-[11px] text-[#55675A]">
        {t("idea.sampleDisclosure")}
      </p>

      <VideoLearningModal
        video={activeVideoModal}
        activityTitle={currentIdea.title}
        onClose={() => setActiveVideoModal(null)}
        onAskCompanion={handleAskAboutVideo}
      />
    </ScreenShell>
  )
}
