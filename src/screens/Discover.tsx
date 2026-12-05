import { useState, useMemo, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { RecommendationCard } from "@/components/ui/RecommendationCard"
import {
  ideas,
  broadInterestCategories,
  getDisplayInterestName,
} from "@/data/ideas"
import { useTranslation } from "@/services/i18n"
import {
  getCategorizedRecommendations,
  filterActivities,
  scoreAndMatchActivity,
} from "@/services/recommendations"
import type { ActivityFilters, MatchedActivity } from "@/types"

type DiscoveryMode = "capable" | "new" | "combine"

const inspirationExamples = [
  {
    pair: "Guitar + Coding",
    idea: "Digital guitar tuner or chord practice tracker",
    why: "Turns musical ear-training into a small, playable software experiment.",
  },
  {
    pair: "Drawing + Storytelling",
    idea: "Illustrated mini story or comic cards",
    why: "Blends visual sketching with narrative pacing using paper and pen.",
  },
  {
    pair: "Basketball + Video editing",
    idea: "Short sports highlight reel or form breakdown",
    why: "Uses movement awareness and simple phone editing to study technique.",
  },
  {
    pair: "Singing + AI tools",
    idea: "Voice warmup & rhythm experiment",
    why: "Explores pitch, phrasing, and creative audio feedback together.",
  },
]

export function DiscoverScreen() {
  const navigate = useNavigate()
  const { t, lang } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const {
    getRecommendationProfile,
    allIdeas,
    selectedInterests,
    selectedAbilities,
    sendAssistantMessage,
  } = useAppState()

  const profile = useMemo(
    () => getRecommendationProfile(),
    [getRecommendationProfile],
  )
  const activeIdeaList = allIdeas && allIdeas.length > 0 ? allIdeas : ideas

  const initialMode = (searchParams.get("mode") as DiscoveryMode) || "capable"
  const [mode, setMode] = useState<DiscoveryMode>(
    ["capable", "new", "combine"].includes(initialMode)
      ? initialMode
      : "capable",
  )

  useEffect(() => {
    const paramMode = searchParams.get("mode") as DiscoveryMode | null
    if (paramMode && ["capable", "new", "combine"].includes(paramMode)) {
      setMode(paramMode)
    }
  }, [searchParams])

  const handleModeChange = (nextMode: DiscoveryMode) => {
    setMode(nextMode)
    setSearchParams({ mode: nextMode }, { replace: true })
  }

  // Search & adaptable filters
  const [searchQuery, setSearchQuery] = useState("")
  const [quickFilter, setQuickFilter] = useState<
    "all" | "free" | "short" | "offline" | "beginner"
  >("all")

  // Optional ad-hoc two-interest mixer for Combine mode
  const [mixA, setMixA] = useState<string>(selectedInterests[0] || "")
  const [mixB, setMixB] = useState<string>(selectedInterests[1] || "")

  const categorized = useMemo(
    () => getCategorizedRecommendations(activeIdeaList, profile),
    [activeIdeaList, profile],
  )

  const allScored = useMemo(
    () =>
      activeIdeaList
        .map((idea) => scoreAndMatchActivity(idea, profile))
        .sort((a, b) => b.score - a.score),
    [activeIdeaList, profile],
  )

  // Filtered view when user types a search or picks a quick constraint filter
  const hasSearchOrFilter =
    searchQuery.trim() !== "" || quickFilter !== "all"

  const filteredResults = useMemo(() => {
    const criteria: ActivityFilters = {
      searchQuery,
      time: quickFilter === "short" ? "15–30 min" : "All",
      tools: "All",
      category: "All",
      difficulty: quickFilter === "beginner" ? "Beginner" : "All",
    }
    let list = filterActivities(activeIdeaList, criteria)

    if (quickFilter === "free") {
      list = list.filter(
        (i) =>
          i.costCategory === "FREE_TO_START" ||
          i.costCategory === "USES_EXISTING_MATERIALS" ||
          /free/i.test(i.cost),
      )
    } else if (quickFilter === "offline") {
      list = list.filter((i) => !i.internetRequired)
    }

    return list.map((idea) => scoreAndMatchActivity(idea, profile))
  }, [activeIdeaList, searchQuery, quickFilter, profile])

  // Mode 1: Discover what you're capable of (interests + everyday abilities -> growth experiments)
  const capableList: MatchedActivity[] = useMemo(() => {
    const base = [
      ...categorized.recommendedForYou,
      ...categorized.exploreInterests,
    ]
    const seen = new Set(base.map((i) => i.idea.id))
    for (const item of allScored) {
      if (base.length >= 6) break
      if (!seen.has(item.idea.id)) {
        base.push(item)
        seen.add(item.idea.id)
      }
    }
    return base.map((item) => ({
      ...item,
      matchReason:
        selectedAbilities.length > 0
          ? `Builds gently on what you enjoy or can already do (${selectedAbilities[0]}) — no expert skill needed.`
          : `A practical way to notice what you're naturally good at through doing.`,
    }))
  }, [categorized, allScored, selectedAbilities])

  // Mode 2: Explore something new (beginner-friendly, unfamiliar areas)
  const exploreNewList: MatchedActivity[] = useMemo(() => {
    const starters = allScored.filter(
      (item) =>
        item.idea.difficulty === "Beginner" || !item.idea.internetRequired,
    )
    const combined = [...categorized.trySomethingNew, ...starters]
    const seen = new Set<string>()
    const deduped: MatchedActivity[] = []
    for (const item of combined) {
      if (seen.has(item.idea.id)) continue
      seen.add(item.idea.id)
      deduped.push({
        ...item,
        matchReason: `Fresh territory: try ${item.idea.eyebrow.toLowerCase()} with zero prior experience.`,
      })
      if (deduped.length >= 6) break
    }
    return deduped
  }, [allScored, categorized.trySomethingNew])

  // Mode 3: Combine your interests (uses mixA + mixB if chosen, or user's profile)
  const combineList: MatchedActivity[] = useMemo(() => {
    const customPair = [mixA, mixB].filter(Boolean)
    const effectiveProfile =
      customPair.length >= 1
        ? { ...profile, interests: customPair }
        : profile

    const scoredForMix = activeIdeaList
      .map((idea) => scoreAndMatchActivity(idea, effectiveProfile))
      .filter(
        (item) =>
          item.idea.eyebrow.includes("+") ||
          item.matchedInterests.length >= 2 ||
          item.adaptationOption,
      )
      .sort((a, b) => b.score - a.score)

    return scoredForMix.slice(0, 6)
  }, [activeIdeaList, profile, mixA, mixB])

  const handleBrainstormCombination = (pairLabel: string) => {
    sendAssistantMessage(
      `Help me brainstorm a creative, low-cost experiment combining ${pairLabel} that fits my current time, device, and materials.`,
    )
    navigate("/companion", { state: { from: "/explore?mode=combine" } })
  }

  return (
    <MainShell title={t("explore.title")} eyebrow={t("explore.eyebrow")}>
      {/* Search Bar */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#56685B]">
          <Icon name="search" size={17} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t("explore.searchPlaceholder")}
          aria-label={t("explore.searchPlaceholder")}
          className="w-full rounded-2xl border border-[#D9E3D8] bg-white py-3 pr-9 pl-10 text-sm text-[#142318] placeholder-[#606E63] shadow-2xs transition-colors focus:border-[#246B49] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-bold text-[#56685B] hover:text-[#18261D]"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Quick Circumstance Filter Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { id: "all", label: t("explore.filterAll") },
          { id: "free", label: t("explore.filterFree") },
          { id: "short", label: t("explore.filterShort") },
          { id: "offline", label: t("explore.filterOffline") },
          { id: "beginner", label: t("explore.filterBeginner") },
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setQuickFilter(chip.id as typeof quickFilter)}
            className={`min-h-9 shrink-0 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer ${
              quickFilter === chip.id
                ? "bg-[#246B49] text-white shadow-2xs"
                : "border border-[#DCE4DA] bg-white text-[#415346] hover:bg-[#F2F6F1]"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* 3 Discovery Modes Switcher */}
      {!hasSearchOrFilter && (
        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#EAEFE8] p-1">
          {[
            { id: "capable" as const, label: t("explore.tabCapable") },
            { id: "new" as const, label: t("explore.tabNew") },
            { id: "combine" as const, label: t("explore.tabCombine") },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleModeChange(tab.id)}
              className={`min-h-10 rounded-xl px-1.5 text-xs font-bold transition-all cursor-pointer ${
                mode === tab.id
                  ? "bg-white text-[#1A4B30] shadow-xs"
                  : "text-[#4D6153] hover:text-[#182B1E]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Content Area */}
      <div className="mt-4">
        {hasSearchOrFilter ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-[#EDF4ED] px-3.5 py-2 text-xs text-[#245D3B]">
              <span className="font-semibold">
                {t("explore.matchingIdeas", { count: filteredResults.length })}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setQuickFilter("all")
                }}
                className="font-bold underline cursor-pointer"
              >
                {t("explore.reset")}
              </button>
            </div>
            {filteredResults.length > 0 ? (
              filteredResults
                .slice(0, 12)
                .map((item) => (
                  <RecommendationCard key={item.idea.id} item={item} />
                ))
            ) : (
              <div className="rounded-2xl border border-dashed border-[#D2DDD0] bg-white p-6 text-center">
                <p className="text-sm font-bold text-[#142318]">
                  No exact match in the catalogue
                </p>
                <p className="mt-1 text-xs text-[#596D5E]">
                  Ask Companion to invent a custom free experiment for &ldquo;
                  {searchQuery || quickFilter}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleBrainstormCombination(searchQuery || "something new")
                  }
                  className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white cursor-pointer"
                >
                  <Icon name="spark" size={14} />
                  <span>Ask Companion</span>
                </button>
              </div>
            )}
          </div>
        ) : mode === "capable" ? (
          <section className="space-y-3">
            <div className="rounded-2xl border border-[#DCE8DD] bg-[#F2F8F3] p-3.5">
              <h2 className="text-sm font-bold text-[#1A4B30]">
                {t("explore.capableHeading")}
              </h2>
              <p className="mt-0.5 text-xs text-[#3C5B48]">
                {t("explore.capableSub")}
              </p>
            </div>
            {capableList.map((item) => (
              <RecommendationCard
                key={item.idea.id}
                item={item}
                modeBadge={t("explore.badgeCapable")}
              />
            ))}
          </section>
        ) : mode === "new" ? (
          <section className="space-y-3">
            <div className="rounded-2xl border border-[#EFE0C2] bg-[#FDF8EE] p-3.5">
              <h2 className="text-sm font-bold text-[#6E4B16]">
                {t("explore.newHeading")}
              </h2>
              <p className="mt-0.5 text-xs text-[#735A32]">
                {t("explore.newSub")}
              </p>
            </div>
            {exploreNewList.map((item) => (
              <RecommendationCard
                key={item.idea.id}
                item={item}
                modeBadge={t("explore.badgeNew")}
              />
            ))}
          </section>
        ) : (
          <section className="space-y-4">
            {/* Combine Mixer Card */}
            <div className="rounded-2xl border border-[#CFE0EE] bg-[#F3F8FC] p-4">
              <h2 className="text-sm font-bold text-[#184870]">
                {t("explore.combineHeading")}
              </h2>
              <p className="mt-0.5 text-xs text-[#355A7A]">
                {t("explore.combineSub")}
              </p>

              <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                <select
                  aria-label="First interest to combine"
                  value={mixA}
                  onChange={(e) => setMixA(e.target.value)}
                  className="field bg-white text-xs font-semibold"
                >
                  <option value="">First interest...</option>
                  {broadInterestCategories
                    .filter((cat) => cat !== "Other interests")
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {getDisplayInterestName(cat, lang)}
                      </option>
                    ))}
                </select>
                <select
                  aria-label="Second interest to combine"
                  value={mixB}
                  onChange={(e) => setMixB(e.target.value)}
                  className="field bg-white text-xs font-semibold"
                >
                  <option value="">Second interest...</option>
                  {broadInterestCategories
                    .filter((cat) => cat !== "Other interests")
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {getDisplayInterestName(cat, lang)}
                      </option>
                    ))}
                </select>
              </div>

              {(mixA || mixB) && (
                <button
                  type="button"
                  onClick={() =>
                    handleBrainstormCombination(
                      [mixA, mixB].filter(Boolean).join(" + "),
                    )
                  }
                  className="mt-2.5 flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#1D5A91] px-3 text-xs font-bold text-white transition hover:bg-[#174875] cursor-pointer"
                >
                  <Icon name="spark" size={14} />
                  <span>
                    Brainstorm {[mixA, mixB].filter(Boolean).join(" + ")} with
                    Companion
                  </span>
                </button>
              )}
            </div>

            {/* Inspiration Examples */}
            <div>
              <p className="mb-2 text-[11px] font-bold tracking-wider text-[#586A5D] uppercase">
                {t("explore.exampleCombinations")}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {inspirationExamples.map((ex) => (
                  <button
                    key={ex.pair}
                    type="button"
                    onClick={() => handleBrainstormCombination(ex.pair)}
                    className="rounded-2xl border border-[#E2EAE1] bg-white p-3.5 text-left shadow-2xs transition hover:border-[#BFD5C2] cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#EDF4FA] px-2.5 py-0.5 text-[10px] font-bold text-[#1D5A91]">
                        {ex.pair}
                      </span>
                      <span className="text-[11px] font-bold text-[#246B49]">
                        Remix →
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-[#142318]">
                      {ex.idea}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#586A5D]">
                      {ex.why}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Catalogue Combination Matches */}
            <div className="space-y-3">
              <p className="text-[11px] font-bold tracking-wider text-[#586A5D] uppercase">
                {t("explore.combinationExperiments")}
              </p>
              {combineList.map((item) => (
                <RecommendationCard
                  key={item.idea.id}
                  item={item}
                  modeBadge={t("explore.badgeCombine")}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </MainShell>
  )
}
