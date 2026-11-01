import { useEffect, useState, useMemo } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { FieldLabel } from "@/components/ui/FieldLabel"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { InfoRow } from "@/components/ui/InfoRow"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import { VideoCard } from "@/components/video/VideoCard"
import { VideoLearningModal } from "@/components/video/VideoLearningModal"
import { getVideosForActivity } from "@/services/videoService"
import type { ActivityVideo } from "@/types"

export function ExploreIdeaScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const {
    selectedIdea,
    openIdea,
    allIdeas,
    getIdea,
    situation,
    sendAssistantMessage,
    openAssistant,
  } = useAppState()

  const currentIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea
  const [activeVideoModal, setActiveVideoModal] =
    useState<ActivityVideo | null>(null)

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

  useEffect(() => {
    if (ideaId && ideaId !== selectedIdea.id) {
      const match = getIdea(ideaId)
      if (match) {
        openIdea(match)
      }
    }
  }, [ideaId, selectedIdea.id, openIdea, getIdea])

  const handleNextIdea = () => {
    const list = allIdeas.length > 0 ? allIdeas : ideas
    const currentIndex = list.findIndex((i) => i.id === currentIdea.id)
    const nextIdea = list[(currentIndex + 1) % list.length]
    openIdea(nextIdea)
    navigate(`/journey/4/${nextIdea.id}`)
  }

  return (
    <ScreenShell
      step={4}
      eyebrow={currentIdea.eyebrow}
      title={currentIdea.title}
      onBack={() => navigate("/journey/3")}
    >
      <div className="mt-4 rounded-2xl bg-[#EAF2E8] p-4 text-[#29563B]">
        <p className="text-sm leading-relaxed font-medium">
          {currentIdea.description}
        </p>
      </div>

      <div className="mt-5 space-y-5">
        <section>
          <FieldLabel>Why it fits you</FieldLabel>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5D685F]">
            {currentIdea.fit}
          </p>
        </section>
        <section>
          <FieldLabel>What you need</FieldLabel>
          <ul className="mt-3 space-y-2">
            {currentIdea.needs.map((need) => (
              <li key={need} className="flex items-center gap-3 text-[#4D5A51]">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E6F1E9] text-[#397655]">
                  <Icon name="check" size={14} />
                </span>
                {need}
              </li>
            ))}
          </ul>
        </section>
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-4">
            <InfoRow icon="clock" label="Estimated time" />
            <p className="mt-2 text-sm font-bold text-[#142318]">
              {currentIdea.time}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E0E3DC] bg-white p-4">
            <InfoRow icon="folder" label="Materials" />
            <p className="mt-2 text-sm font-bold text-[#142318]">
              {currentIdea.needs
                ? `${currentIdea.needs.length} item${
                    currentIdea.needs.length === 1 ? "" : "s"
                  }`
                : "Home items"}
            </p>
          </div>
        </section>
        {currentIdea.reusableMaterials &&
          currentIdea.reusableMaterials.length > 0 && (
            <section className="rounded-2xl border border-[#E0E3DC] bg-white p-4 text-xs leading-5">
              <p className="font-bold text-[#2A3B30]">Household Items Reused</p>
              <p className="mt-1 text-[#556358]">
                {currentIdea.reusableMaterials.join(", ")}
              </p>
            </section>
          )}
        <section className="rounded-[22px] border border-[#CFE0D3] bg-white p-5">
          <p className="text-xs font-bold tracking-[.12em] text-[#4B785E] uppercase">
            First experiment
          </p>
          <p className="mt-2 leading-6 font-medium">{currentIdea.experiment}</p>
        </section>
        <section className="rounded-2xl bg-[#F4EEE0] p-4">
          <p className="font-bold text-[#5E5136]">Keep in mind</p>
          <p className="mt-1 text-sm leading-5 text-[#665E4C]">
            {currentIdea.caution}
          </p>
        </section>

        {activityVideos.length > 0 ? (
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
        ) : (
          <section className="rounded-2xl border border-[#D5E4D8] bg-[#F7FAF7] p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-xl bg-[#E2EFE4] text-base text-[#205739]">
                💡
              </span>
              <div>
                <h4 className="text-xs font-bold text-[#1C3624]">
                  Visual Step Guide
                </h4>
                <p className="text-[11px] text-[#556D5B]">
                  Self-paced practical guide using household materials
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                sendAssistantMessage(
                  `I'm exploring "${currentIdea.title}". Can you give me a simple visual step-by-step guide on how to get started?`,
                )
                openAssistant()
              }}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#C6DEC9] bg-white py-2 text-xs font-bold text-[#205739] transition hover:bg-[#EDF5EE]"
            >
              <Icon name="spark" size={14} /> Ask Companion how to do this
            </button>
          </section>
        )}
      </div>
      <div className="mt-8 space-y-3">
        <PrimaryButton onClick={() => navigate(`/journey/5/${currentIdea.id}`)}>
          See the steps <Icon name="arrow" />
        </PrimaryButton>
        <SecondaryButton onClick={handleNextIdea}>
          Try another idea
        </SecondaryButton>
      </div>

      {/* Video Learning Modal */}
      <VideoLearningModal
        video={activeVideoModal}
        activityTitle={currentIdea.title}
        onClose={() => setActiveVideoModal(null)}
        onAskCompanion={handleAskAboutVideo}
      />
    </ScreenShell>
  )
}
