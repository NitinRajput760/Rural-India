import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { RecommendationCard } from "@/components/ui/RecommendationCard"
import { getCategorizedRecommendations } from "@/services/recommendations"
import { ideas } from "@/data/ideas"
import { VideoCard } from "@/components/video/VideoCard"
import { VideoLearningModal } from "@/components/video/VideoLearningModal"
import {
  getVideosForActivity,
  hasVerifiedVideos,
} from "@/services/videoService"
import type { Idea, ActivityVideo } from "@/types"

export function HomeScreen() {
  const navigate = useNavigate()
  const {
    profile,
    savedIdeaIds,
    projectPaused,
    currentStep,
    plan,
    simplified,
    selectedIdea,
    openIdea,
    hasStartedProject,
    activeProject,
    getRecommendationProfile,
    situation,
    sendAssistantMessage,
    openAssistant,
  } = useAppState()

  const [activeVideoModal, setActiveVideoModal] =
    useState<ActivityVideo | null>(null)

  const recoProfile = getRecommendationProfile()
  const { recommendedForYou } = getCategorizedRecommendations(
    ideas,
    recoProfile,
  )
  const topRecommendations = recommendedForYou.slice(0, 2)

  const savedIdeas = ideas.filter((idea) => savedIdeaIds.includes(idea.id))

  const handleOpenIdea = (idea: Idea) => {
    openIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  const isCompleted = activeProject?.status === "completed"
  const isPaused = activeProject?.status === "paused" || projectPaused
  const maxSteps = Math.max(
    1,
    activeProject ? activeProject.totalSteps : simplified ? 2 : plan.length,
  )
  const displayStep = activeProject ? activeProject.currentStep : currentStep

  return (
    <MainShell title="Home" eyebrow="Explore, Make & Discover">
      {/* Warm Greeting Card */}
      <section className="relative overflow-hidden rounded-2xl border border-[#DEE7DD] bg-gradient-to-br from-[#E9F3E8] to-[#F7F3E6] p-4.5 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-lg bg-[#246B49] text-white">
            <Icon name="spark" size={13} />
          </span>
          <p className="text-[11px] font-bold tracking-wider text-[#356B48] uppercase">
            {profile.name ? `Welcome, ${profile.name}` : "Welcome"}
          </p>
        </div>

        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#142318] leading-snug">
          Explore practical projects at home.
        </h2>
      </section>

      {/* Active Project / Continue Where You Left Off */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#18261D]">
            Current project
          </h3>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="text-xs font-bold text-[#246B49] hover:underline"
          >
            My Projects
          </button>
        </div>

        {hasStartedProject ? (
          <article className="mt-2.5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isCompleted
                    ? "bg-[#DDEBDD] text-[#246B49]"
                    : isPaused
                      ? "bg-[#F7EFE1] text-[#7A643E]"
                      : "bg-[#EDF5ED] text-[#246B49]"
                }`}
              >
                {isCompleted
                  ? "Completed"
                  : isPaused
                    ? "Paused"
                    : "In progress"}
              </span>
              <span className="text-xs font-medium text-[#687B6E]">
                {isCompleted
                  ? "All steps tried"
                  : `Step ${Math.min(displayStep + 1, maxSteps)} of ${maxSteps}`}
              </span>
            </div>

            <h4 className="mt-2 text-base font-bold text-[#142318] leading-snug">
              {selectedIdea.title}
            </h4>

            {/* Progress bar */}
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EAEFE8]">
              <div
                className="h-full rounded-full bg-[#246B49] transition-all duration-300"
                style={{
                  width: `${
                    isCompleted ? 100 : ((displayStep + 1) / maxSteps) * 100
                  }%`,
                }}
              />
            </div>

            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    isCompleted
                      ? `/journey/7/${selectedIdea.id}`
                      : `/journey/6/${selectedIdea.id}`,
                  )
                }
                className="flex-1 flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-xs transition hover:bg-[#1C5439]"
              >
                <span>
                  {isCompleted ? "Revisit reflection" : "Resume project"}
                </span>
                <Icon name="arrow" size={15} />
              </button>

              {hasVerifiedVideos(selectedIdea.id) && (
                <button
                  type="button"
                  onClick={() => {
                    const vids = getVideosForActivity(selectedIdea.id)
                    if (vids.length > 0) setActiveVideoModal(vids[0])
                  }}
                  className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#CDE1D2] bg-[#F4F9F5] px-3.5 text-xs font-bold text-[#236844] hover:bg-[#E7F3EA]"
                  title="Watch Video Demonstration"
                >
                  <span>🎬 Watch</span>
                </button>
              )}
            </div>
          </article>
        ) : (
          <article className="mt-2.5 rounded-2xl border border-dashed border-[#D2DDD0] bg-white/70 p-4 text-center">
            <div className="mx-auto flex size-10 items-center justify-center rounded-xl bg-[#EAF2E8] text-[#246B49]">
              <Icon name="spark" size={18} />
            </div>
            <p className="mt-2 text-sm font-bold text-[#1E2D22]">
              No active project
            </p>
            <p className="mt-0.5 text-xs text-[#5D7063]">
              Pick an activity to start making.
            </p>
            <button
              type="button"
              onClick={() => navigate("/discover")}
              className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[#246B49] px-3.5 text-xs font-bold text-white transition hover:bg-[#1C5439]"
            >
              <span>Explore activities</span>
              <Icon name="arrow" size={14} />
            </button>
          </article>
        )}
      </section>

      {/* Recommended For You Section */}
      {topRecommendations.length > 0 && (
        <section className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#18261D]">
              Picks for you
            </h3>
            <button
              type="button"
              onClick={() => navigate("/discover")}
              className="text-xs font-bold text-[#246B49] hover:underline"
            >
              See all
            </button>
          </div>
          <div className="mt-2.5 space-y-3">
            {topRecommendations.map((rec) => (
              <RecommendationCard key={rec.idea.id} item={rec} />
            ))}
          </div>
        </section>
      )}

      {/* Explore Combinations Feature */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#18261D]">
            Explore combinations
          </h3>
          <button
            type="button"
            onClick={() => navigate("/discover")}
            className="text-xs font-bold text-[#246B49] hover:underline"
          >
            Browse
          </button>
        </div>
        <button
          type="button"
          onClick={() => handleOpenIdea(ideas[1])}
          className="mt-2.5 block w-full rounded-2xl border border-[#E3ECE1] bg-white p-4 text-left shadow-xs transition hover:border-[#CCD9CB]"
        >
          <span className="rounded-full bg-[#F5EFE4] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#6D4C1E] uppercase">
            {ideas[1].eyebrow}
          </span>
          <h4 className="mt-1.5 text-base font-bold text-[#142318]">
            {ideas[1].title}
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[#516356]">
            {ideas[1].description}
          </p>
          <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#246B49]">
            <span>Open idea</span>
            <Icon name="arrow" size={14} />
          </span>
        </button>
      </section>

      {/* Featured Video Demonstrations */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <h3 className="text-base font-bold text-[#18261D]">Video Guides</h3>
            <span className="rounded-full bg-[#EBF3ED] px-2 py-0.5 text-[10px] font-bold text-[#246B49]">
              Live
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate("/discover")}
            className="text-xs font-bold text-[#246B49] hover:underline"
          >
            Discover all
          </button>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-3">
          {getVideosForActivity("bottle-drip-irrigation")
            .slice(0, 1)
            .map((v) => (
              <VideoCard
                key={v.id}
                video={v}
                situation={situation}
                onWatch={(vid) => setActiveVideoModal(vid)}
                onAskCompanion={(vid) => {
                  sendAssistantMessage(
                    `I'm watching the demonstration "${vid.title}". Can you give me quick tips on doing this at home?`,
                  )
                  openAssistant()
                }}
              />
            ))}
        </div>
      </section>

      {/* Conversational Assistant Banner */}
      <button
        type="button"
        onClick={() => navigate("/ai")}
        className="mt-5 flex w-full items-center gap-3.5 rounded-2xl bg-[#1E5238] p-4 text-left text-white shadow-sm transition hover:bg-[#18442E] active:scale-[.99]"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/14">
          <Icon name="spark" size={18} />
        </span>
        <div className="flex-1 min-w-0">
          <span className="block text-sm font-bold">Companion Chat</span>
          <span className="mt-0.5 block text-xs text-white/75">
            Ask questions or explore ideas with what you have.
          </span>
        </div>
        <Icon name="arrow" size={16} />
      </button>

      {/* Recent & Saved Ideas */}
      <section className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#18261D]">Saved ideas</h3>
          <button
            type="button"
            onClick={() => navigate("/saved")}
            className="text-xs font-bold text-[#246B49] hover:underline"
          >
            View all
          </button>
        </div>
        {savedIdeas.length > 0 ? (
          <div className="mt-2.5 space-y-2">
            {savedIdeas.slice(0, 2).map((idea) => (
              <button
                type="button"
                key={idea.id}
                onClick={() => handleOpenIdea(idea)}
                className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#E3ECE1] bg-white px-3.5 text-left transition hover:border-[#CCD9CB]"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#EBF2EA] text-[#246B49]">
                  <Icon name="bookmark" size={15} />
                </span>
                <span className="flex-1 truncate text-xs font-bold text-[#1C2C20]">
                  {idea.title}
                </span>
                <Icon name="arrow" size={14} />
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-2 rounded-xl border border-[#E4ECE2] bg-white/70 p-3 text-xs text-[#6B7D70]">
            Bookmark activities while browsing to find them quickly here.
          </p>
        )}
      </section>

      {/* Restart Journey Link */}
      <button
        type="button"
        onClick={() => navigate("/journey/1")}
        className="mt-5 min-h-10 w-full rounded-xl border border-[#D5E1D3] bg-white px-4 text-xs font-bold text-[#2E583C] transition hover:bg-[#F3F8F2]"
      >
        Reset onboarding profile
      </button>

      {/* Video Learning Modal */}
      <VideoLearningModal
        video={activeVideoModal}
        activityTitle={activeVideoModal?.title || "Demonstration"}
        onClose={() => setActiveVideoModal(null)}
        onAskCompanion={(vid) => {
          setActiveVideoModal(null)
          sendAssistantMessage(
            `I'm watching the demonstration "${vid.title}". Can you give me quick tips on doing this at home?`,
          )
          openAssistant()
        }}
      />
    </MainShell>
  )
}
