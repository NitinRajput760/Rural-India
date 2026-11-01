import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { InfoRow } from "@/components/ui/InfoRow"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import { scoreAndMatchActivity } from "@/services/recommendations"
import type { Idea } from "@/types"

export function DiscoverCombinationsScreen() {
  const navigate = useNavigate()
  const { openIdea, selectedIdea, getRecommendationProfile } = useAppState()

  const profile = useMemo(
    () => getRecommendationProfile(),
    [getRecommendationProfile],
  )

  // Get top 3 matched activities grounded in user profile
  const matchedActivities = useMemo(() => {
    const scored = ideas.map((idea) => scoreAndMatchActivity(idea, profile))
    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, 3)
  }, [profile])

  const handleOpenIdea = (idea: Idea) => {
    openIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  const handleNextAlternative = () => {
    const currentIndex = ideas.findIndex((i) => i.id === selectedIdea.id)
    const nextIdea = ideas[(currentIndex + 1) % ideas.length]
    openIdea(nextIdea)
    navigate(`/journey/4/${nextIdea.id}`)
  }

  return (
    <ScreenShell
      step={4}
      maxSteps={4}
      eyebrow="Discoveries for you"
      title="What could you try?"
      onBack={() => navigate("/onboarding/review")}
    >
      <p className="mt-2 text-sm leading-relaxed text-[#516356]">
        Matches based on your interests, abilities, and resources.
      </p>

      <div className="mt-6 space-y-4">
        {matchedActivities.map(
          (
            {
              idea,
              matchReason,
              matchCategory,
              matchCategoryLabel,
              adaptationOption,
            },
            index,
          ) => (
            <article
              key={idea.id}
              className="overflow-hidden rounded-[24px] border border-[#E3ECE1] bg-white p-5 shadow-[0_3px_14px_rgba(25,45,30,0.03)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#EBF2EA] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#2F6443] uppercase">
                    {idea.eyebrow}
                  </span>
                  {matchCategoryLabel && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                        matchCategory === "ALL_INTERESTS"
                          ? "bg-[#E6F5EC] border-[#B2E2C2] text-[#1E6738]"
                          : matchCategory === "TWO_INTERESTS"
                            ? "bg-[#EFF6FD] border-[#C3DDF7] text-[#1D5E9E]"
                            : "bg-[#F4F6F3] border-[#DEE5DC] text-[#55695A]"
                      }`}
                    >
                      {matchCategoryLabel}
                    </span>
                  )}
                </div>
                {index === 0 && (
                  <span className="rounded-full bg-[#FEF6E6] px-2.5 py-0.5 text-[10px] font-bold text-[#7E571F]">
                    Top match
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-lg font-bold text-[#142318] leading-snug">
                {idea.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#516356]">
                {idea.description}
              </p>

              <div className="mt-3 rounded-2xl bg-[#F6FAF5] p-3 text-xs leading-relaxed text-[#355740]">
                <span className="font-bold text-[#246B49]">
                  Why it fits you:{" "}
                </span>
                {matchReason || idea.fit}
              </div>

              {/* Practical Optional Adaptation (For Partial Matches) */}
              {adaptationOption && (
                <div className="mt-3 rounded-2xl border border-dashed border-[#CCE1D2] bg-[#F9FCFA] p-3 text-xs">
                  <div className="flex items-center justify-between text-[#246B49] font-bold">
                    <span className="flex items-center gap-1">
                      <Icon name="spark" size={12} />
                      <span>
                        Want to include {adaptationOption.missingInterest}?
                      </span>
                    </span>
                    <span className="text-[10px] font-normal text-[#5A7463]">
                      {adaptationOption.estimatedTime}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-[#1B3524]">
                    {adaptationOption.suggestionTitle}
                  </p>
                  <p className="mt-0.5 text-[#4E6756] leading-relaxed">
                    {adaptationOption.suggestionText}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] text-[#698471]">
                    <Icon name="folder" size={11} />
                    <span>Uses: {adaptationOption.requiredMaterials}</span>
                  </div>
                </div>
              )}

              <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs text-[#5D6F62]">
                <InfoRow icon="clock" label={idea.time} />
                <InfoRow
                  icon="folder"
                  label={
                    idea.needs ? `${idea.needs.length} materials` : "Home items"
                  }
                />
                <div className="col-span-2">
                  <InfoRow icon="pin" label={idea.place} />
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenIdea(idea)}
                className="mt-4 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-xs transition hover:bg-[#1B5237]"
              >
                <span>Explore this idea</span>
                <Icon name="arrow" size={15} />
              </button>
            </article>
          ),
        )}
      </div>

      <div className="mt-6 space-y-2.5">
        <SecondaryButton onClick={handleNextAlternative}>
          See another alternative
        </SecondaryButton>
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="min-h-11 w-full text-center text-xs font-bold text-[#2F6443] hover:underline"
        >
          Go to Home
        </button>
      </div>
    </ScreenShell>
  )
}
