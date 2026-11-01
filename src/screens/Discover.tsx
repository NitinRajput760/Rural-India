import { useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { RecommendationCard } from "@/components/ui/RecommendationCard"
import { ideas } from "@/data/ideas"
import { hasVerifiedVideos } from "@/services/videoService"
import {
  getCategorizedRecommendations,
  filterActivities,
  scoreAndMatchActivity,
} from "@/services/recommendations"
import type { ActivityFilters } from "@/types"

export function DiscoverScreen() {
  const navigate = useNavigate()
  const {
    getRecommendationProfile,
    allIdeas,
    openAssistant,
    sendAssistantMessage,
  } = useAppState()
  const profile = useMemo(
    () => getRecommendationProfile(),
    [getRecommendationProfile],
  )

  const activeIdeaList = allIdeas && allIdeas.length > 0 ? allIdeas : ideas

  // Filters state
  const [activeTab, setActiveTab] = useState<"personalized" | "all">(
    "personalized",
  )
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedTime, setSelectedTime] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [filterVideosOnly, setFilterVideosOnly] = useState(false)

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedTime !== "All" ||
    selectedDifficulty !== "All" ||
    filterVideosOnly

  const clearAllFilters = () => {
    setSearchQuery("")
    setSelectedCategory("All")
    setSelectedTime("All")
    setSelectedDifficulty("All")
    setFilterVideosOnly(false)
  }

  // 4 Categorized recommendations for personalized view
  const categorized = useMemo(
    () => getCategorizedRecommendations(activeIdeaList, profile),
    [activeIdeaList, profile],
  )

  // Filtered catalogue for browse / search view
  const filterCriteria: ActivityFilters = useMemo(
    () => ({
      searchQuery,
      time: selectedTime,
      tools: "All",
      category: selectedCategory,
      difficulty: selectedDifficulty,
    }),
    [searchQuery, selectedTime, selectedCategory, selectedDifficulty],
  )

  const filteredIdeas = useMemo(() => {
    let list = filterActivities(activeIdeaList, filterCriteria)
    if (filterVideosOnly) {
      list = list.filter((item) => hasVerifiedVideos(item.id))
    }
    return list
  }, [activeIdeaList, filterCriteria, filterVideosOnly])

  const handleAskCustomSkill = (promptText: string) => {
    sendAssistantMessage(promptText)
    openAssistant()
  }

  const hasUserInterests =
    profile.interests.length > 0 || profile.customInterests.length > 0

  return (
    <MainShell title="Discover" eyebrow="Find practical ideas">
      {/* Search Bar */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B7D70]">
          <Icon name="search" size={17} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search skills, projects, or tools..."
          className="w-full rounded-2xl border border-[#D9E3D8] bg-white py-3 pr-9 pl-10 text-sm text-[#142318] placeholder-[#7E9083] shadow-xs transition-colors focus:border-[#246B49] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-bold text-[#6B7D70] hover:text-[#18261D]"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Structured Mobile Filter Controls (Clean separate rows, aligned labels, no overflow) */}
      <div className="mt-3.5 space-y-2.5">
        {/* Row 1: Time Filter */}
        <div className="flex items-center gap-2">
          <span className="w-11 shrink-0 text-xs font-bold text-[#4B5E50]">
            Time:
          </span>
          <div className="flex flex-1 flex-wrap items-center gap-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {["All", "15–30 min", "Under 1 hr", "2+ hrs"].map((timeOption) => (
              <button
                key={timeOption}
                type="button"
                onClick={() => setSelectedTime(timeOption)}
                className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
                  selectedTime === timeOption
                    ? "bg-[#246B49] text-white shadow-xs"
                    : "border border-[#DCE4DA] bg-white text-[#4A5D4F] hover:bg-[#F2F6F1]"
                }`}
              >
                {timeOption}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Level & Video Guide Toggle */}
        <div className="flex items-center gap-2">
          <span className="w-11 shrink-0 text-xs font-bold text-[#4B5E50]">
            Level:
          </span>
          <div className="flex flex-1 flex-wrap items-center gap-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {["All", "Beginner", "Intermediate"].map((diffOption) => (
              <button
                key={diffOption}
                type="button"
                onClick={() => setSelectedDifficulty(diffOption)}
                className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
                  selectedDifficulty === diffOption
                    ? "bg-[#246B49] text-white shadow-xs"
                    : "border border-[#DCE4DA] bg-white text-[#4A5D4F] hover:bg-[#F2F6F1]"
                }`}
              >
                {diffOption}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setFilterVideosOnly((prev) => !prev)}
              className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors flex items-center gap-1 ${
                filterVideosOnly
                  ? "bg-[#246B49] text-white shadow-xs"
                  : "border border-[#DCE4DA] bg-white text-[#4A5D4F] hover:bg-[#F2F6F1]"
              }`}
            >
              <span>🎬 Video Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Clear Bar */}
      {hasActiveFilters && (
        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#EDF4ED] px-3.5 py-2 text-xs text-[#245D3B]">
          <span className="font-medium">
            Showing {filteredIdeas.length} of {ideas.length} activities
          </span>
          <button
            type="button"
            onClick={clearAllFilters}
            className="font-bold underline hover:text-[#18462B]"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Empty interests hint */}
      {!hasUserInterests && (
        <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#E9DFCB] bg-[#FDFBF7] p-3 text-xs text-[#6F4E18]">
          <span className="leading-snug">
            Add your interests in Profile to see personalized recommendations.
          </span>
          <button
            type="button"
            onClick={() => navigate("/journey/1")}
            className="ml-2 shrink-0 font-bold underline"
          >
            Add
          </button>
        </div>
      )}

      {/* View Switcher: Personalized vs All Catalogue */}
      {!hasActiveFilters && (
        <div className="mt-4 grid grid-cols-2 rounded-2xl bg-[#EBEFEA] p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("personalized")}
            className={`rounded-xl py-2.5 transition-colors ${
              activeTab === "personalized"
                ? "bg-white text-[#1A4B30] shadow-xs"
                : "text-[#586C5E] hover:text-[#182B1E]"
            }`}
          >
            For your profile
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-xl py-2.5 transition-colors ${
              activeTab === "all"
                ? "bg-white text-[#1A4B30] shadow-xs"
                : "text-[#586C5E] hover:text-[#182B1E]"
            }`}
          >
            Browse all ({ideas.length})
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <div className="mt-5">
        {hasActiveFilters || activeTab === "all" ? (
          /* Filtered or All View */
          <div>
            {filteredIdeas.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-7 text-center">
                <div className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-[#F0F5EE] text-[#4F6855]">
                  <Icon name="search" size={20} />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#142318]">
                  No matching activities found
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#596D5E]">
                  Try adjusting your search keywords or difficulty level.
                </p>

                {searchQuery.trim() && (
                  <div className="mt-4 rounded-2xl border border-[#CDE1D2] bg-[#F4F9F5] p-4 text-left">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#246B49]">
                      <Icon name="spark" size={14} /> Explore "{searchQuery}"
                      with Companion
                    </div>
                    <p className="mt-1 text-xs text-[#445A4B]">
                      The AI Companion can generate a safe, step-by-step custom
                      learning plan for this interest using home materials.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleAskCustomSkill(
                          `I want to learn ${searchQuery}, with safe household materials. Can you create a step-by-step activity for me?`,
                        )
                      }
                      className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#246B49] px-4 py-2 text-xs font-bold text-white hover:bg-[#1A5338]"
                    >
                      <span>Create custom activity</span>
                      <Icon name="arrow" size={13} />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-3.5 rounded-xl border border-[#D5E0D7] bg-white px-4 py-2 text-xs font-bold text-[#3B4E41] shadow-xs hover:bg-[#F4F6F4]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredIdeas.map((idea) => {
                  const matched = scoreAndMatchActivity(idea, profile)
                  return <RecommendationCard key={idea.id} item={matched} />
                })}
              </div>
            )}
          </div>
        ) : (
          /* Categorized View */
          <div className="space-y-6">
            {/* Custom Skill Exploration Banner */}
            <div className="rounded-2xl border border-[#CCE2D2] bg-gradient-to-br from-[#F3F9F5] to-[#E8F4EC] p-4 text-[#1C3224] shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#246B49]">
                  <Icon name="spark" size={14} /> Open-Ended Skill Exploration
                </span>
                <span className="rounded-full bg-[#D4EBD9] px-2 py-0.5 text-[10px] font-bold text-[#1B5738]">
                  Gemini AI
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-[#152B1E]">
                Have a skill outside the catalogue?
              </h3>
              <p className="mt-0.5 text-xs text-[#435B4A]">
                Ask the companion to build a safe, structured step-by-step
                activity for any interest.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Basic electronics repair",
                  "Combine volleyball & guitar",
                  "Drawing without store supplies",
                ].map((promptChip) => (
                  <button
                    key={promptChip}
                    type="button"
                    onClick={() =>
                      handleAskCustomSkill(
                        `I want to explore ${promptChip}. Can you design a beginner step-by-step activity using home materials?`,
                      )
                    }
                    className="rounded-xl border border-[#C5DDCB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#25573B] transition-colors hover:bg-[#E4F1E7]"
                  >
                    + {promptChip}
                  </button>
                ))}
              </div>
            </div>

            {/* 1. Recommended For You */}
            {categorized.recommendedForYou.length > 0 && (
              <section>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2F6443] uppercase">
                  <Icon name="spark" size={13} /> Recommended for you
                </div>
                <div className="space-y-3">
                  {categorized.recommendedForYou.map((item) => (
                    <RecommendationCard key={item.idea.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* 2. Explore Your Interests */}
            {categorized.exploreInterests.length > 0 && (
              <section>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2F6443] uppercase">
                  <Icon name="spark" size={13} /> Explore your interests
                </div>
                <div className="space-y-3">
                  {categorized.exploreInterests.map((item) => (
                    <RecommendationCard key={item.idea.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* 3. Combine Your Interests */}
            {categorized.combineInterests.length > 0 && (
              <section>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2F6443] uppercase">
                  <Icon name="spark" size={13} /> Combine your interests
                </div>
                <div className="space-y-3">
                  {categorized.combineInterests.map((item) => (
                    <RecommendationCard key={item.idea.id} item={item} />
                  ))}
                </div>
              </section>
            )}

            {/* 4. Try Something New */}
            {categorized.trySomethingNew.length > 0 && (
              <section>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2F6443] uppercase">
                  <Icon name="spark" size={13} /> Try something new
                </div>
                <div className="space-y-3">
                  {categorized.trySomethingNew.map((item) => (
                    <RecommendationCard key={item.idea.id} item={item} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-[#768779]">
        All activities are designed for practical learning with home materials.
      </p>
    </MainShell>
  )
}
