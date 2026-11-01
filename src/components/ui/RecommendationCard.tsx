import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import type { MatchedActivity } from "@/types"
import { hasVerifiedVideos } from "@/services/videoService"

interface RecommendationCardProps {
  item: MatchedActivity
  showCategoryBadge?: boolean
}

export function RecommendationCard({ item }: RecommendationCardProps) {
  const navigate = useNavigate()
  const { savedIdeaIds, toggleSavedIdea, openIdea } = useAppState()
  const {
    idea,
    matchReason,
    isRuleBased,
    matchCategory,
    matchCategoryLabel,
    adaptationOption,
  } = item

  const isSaved = savedIdeaIds.includes(idea.id)

  const handleOpen = () => {
    openIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs transition-all duration-150 hover:border-[#CCD8CA] hover:shadow-sm">
      {/* Header & Save Action */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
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
            {hasVerifiedVideos(idea.id) && (
              <span className="rounded-full bg-[#EBF3ED] border border-[#CDE1D2] px-2 py-0.5 text-[10px] font-bold text-[#246B49] flex items-center gap-1">
                <span>🎬 Video Guide</span>
              </span>
            )}
          </div>
          <h3 className="mt-1.5 text-base font-bold text-[#142318] leading-snug">
            {idea.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => toggleSavedIdea(idea.id)}
          aria-label={
            isSaved ? `Remove ${idea.title} from saved` : `Save ${idea.title}`
          }
          className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
            isSaved
              ? "bg-[#E6F1E9] text-[#246B49]"
              : "bg-[#F3F6F2] text-[#69796C] hover:bg-[#EAEFE8]"
          }`}
        >
          <Icon name="bookmark" size={16} />
        </button>
      </div>

      {/* Short Description */}
      <p className="mt-1.5 text-xs leading-relaxed text-[#516356]">
        {idea.description}
      </p>

      {/* Grounded Rationale ("Why it fits") */}
      <div className="mt-2.5 rounded-xl bg-[#F6FAF5] p-2.5 text-xs leading-relaxed text-[#355740]">
        <div className="flex items-center gap-1.5 font-bold text-[#246B49]">
          <Icon name="spark" size={12} />
          <span>Why this fits you</span>
          {isRuleBased && (
            <span className="ml-auto text-[10px] font-medium text-[#657F6D]">
              Matched
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[#455E4E]">{matchReason}</p>
      </div>

      {/* Practical Optional Adaptation (For Partial Interest Matches) */}
      {adaptationOption && (
        <div className="mt-2.5 rounded-xl border border-dashed border-[#CCE1D2] bg-[#F9FCFA] p-2.5 text-xs">
          <div className="flex items-center justify-between text-[#246B49] font-bold">
            <span className="flex items-center gap-1">
              <Icon name="spark" size={12} />
              <span>Want to include {adaptationOption.missingInterest}?</span>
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

      {/* Practical Quick Info Grid */}
      <div className="mt-3 flex items-center justify-between border-t border-[#EDF2EB] pt-2.5 text-xs text-[#5D6F62]">
        <div className="flex items-center gap-1.5 font-medium">
          <Icon name="clock" size={14} />
          <span>{idea.time}</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          <Icon name="folder" size={14} />
          <span>
            {idea.needs ? `${idea.needs.length} materials` : "Home items"}
          </span>
        </div>
        <button
          type="button"
          onClick={handleOpen}
          className="inline-flex items-center gap-1 font-bold text-[#246B49] hover:underline"
        >
          <span>Explore</span>
          <Icon name="arrow" size={14} />
        </button>
      </div>
    </article>
  )
}
