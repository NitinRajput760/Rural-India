import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { RecommendationCard } from "@/components/ui/RecommendationCard"
import { VisualCard } from "@/components/ui/VisualCard"
import { getCategorizedRecommendations } from "@/services/recommendations"
import { ideas } from "@/data/ideas"
import { useTranslation } from "@/services/i18n"

export function HomeScreen() {
  const navigate = useNavigate()
  const { t, lang, localizeIdea } = useTranslation()
  const {
    profile,
    selectedInterests,
    selectedAbilities,
    currentStep,
    plan,
    simplified,
    selectedIdea,
    hasStartedProject,
    activeProject,
    setSelectedIdea,
    getRecommendationProfile,
  } = useAppState()

  const curatedDiscovery = useMemo(() => {
    const featuredIds = [
      "sports-drill",
      "guitar-audio-recording",
      "robotics-coding-arm",
      "photo-storytelling-essay",
    ]
    return featuredIds
      .map((id) => ideas.find((i) => i.id === id))
      .filter((i): i is NonNullable<typeof i> => Boolean(i))
  }, [])

  const recoProfile = useMemo(
    () => getRecommendationProfile(),
    [getRecommendationProfile],
  )
  const { recommendedForYou, trySomethingNew } = useMemo(
    () => getCategorizedRecommendations(ideas, recoProfile),
    [recoProfile],
  )

  const hasProfileInfo =
    selectedInterests.length > 0 || selectedAbilities.length > 0

  // Avoid repeating the currently active project in Home suggestions
  const homeSuggestions = useMemo(() => {
    const activeId = hasStartedProject ? activeProject?.ideaId || selectedIdea.id : null
    const pool = [...recommendedForYou, ...trySomethingNew].filter(
      (rec) => rec.idea.id !== activeId,
    )
    return pool.slice(0, 2)
  }, [
    hasStartedProject,
    activeProject?.ideaId,
    selectedIdea.id,
    recommendedForYou,
    trySomethingNew,
  ])

  const isCompleted = activeProject?.status === "completed"
  const maxSteps = Math.max(
    1,
    activeProject ? activeProject.totalSteps : simplified ? 2 : plan.length,
  )
  const displayStep = activeProject ? activeProject.currentStep : currentStep

  const discoveryPaths = [
    {
      id: "capable",
      title: t("home.pathCapableTitle"),
      subtitle: t("home.pathCapableSub"),
      icon: "spark" as const,
      accent: "bg-[#E7F3EA] text-[#1F6442]",
      to: "/explore?mode=capable",
    },
    {
      id: "new",
      title: t("home.pathNewTitle"),
      subtitle: t("home.pathNewSub"),
      icon: "search" as const,
      accent: "bg-[#FEF5E6] text-[#8B5A19]",
      to: "/explore?mode=new",
    },
    {
      id: "combine",
      title: t("home.pathCombineTitle"),
      subtitle: t("home.pathCombineSub"),
      icon: "sliders" as const,
      accent: "bg-[#EDF4FA] text-[#1D5A91]",
      to: "/explore?mode=combine",
    },
  ]

  return (
    <MainShell title={t("home.title")} eyebrow={t("home.eyebrow")}>
      {/* 1. Friendly Welcome + 2. Prominent Entry into Explore */}
      <section className="relative overflow-hidden rounded-[24px] border border-[#DCE8DD] bg-gradient-to-br from-[#E9F3E8] to-[#F7F3E6] p-5 shadow-xs">
        <p className="text-[11px] font-bold tracking-wider text-[#2E5E40] uppercase">
          {profile.name
            ? t("home.welcomeUser", { name: profile.name })
            : t("home.welcomeGeneric")}
        </p>
        <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-[#142318]">
          {t("home.heroTitle")}
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/explore")}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#246B49] px-4 text-xs font-bold text-white shadow-xs transition hover:bg-[#1B5338] cursor-pointer"
          >
            <span>{t("home.exploreCta")}</span>
            <Icon name="arrow" size={15} />
          </button>

          {!hasProfileInfo && (
            <button
              type="button"
              onClick={() => navigate("/setup/about")}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-2xl border border-[#C9DBC9] bg-white/80 px-3.5 text-xs font-bold text-[#255C3D] transition hover:bg-white cursor-pointer"
            >
              <span>{t("home.personalize")}</span>
            </button>
          )}
        </div>
      </section>

      {/* 5. Simple Continue Exploring section for active projects */}
      {hasStartedProject && !isCompleted && (
        <section className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#18261D]">
              {t("home.continueExploring")}
            </h3>
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="text-xs font-bold text-[#246B49] hover:underline cursor-pointer"
            >
              {t("home.allProjects")}
            </button>
          </div>

          <article className="mt-2.5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#EDF5ED] px-2.5 py-0.5 text-[11px] font-bold text-[#246B49]">
                {t("home.inProgress")}
              </span>
              <span className="text-xs font-medium text-[#55685B]">
                {t("shell.stepOf", {
                  step: Math.min(displayStep + 1, maxSteps),
                  max: maxSteps,
                })}
              </span>
            </div>
            <h4 className="mt-1.5 text-base font-bold text-[#142318]">
              {localizeIdea(
                ideas.find((i) => i.id === activeProject?.ideaId) ||
                  selectedIdea,
              ).title || activeProject?.title}
            </h4>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#EAEFE8]">
              <div
                className="h-full rounded-full bg-[#246B49] transition-all duration-300"
                style={{
                  width: `${Math.round(((displayStep + 1) / maxSteps) * 100)}%`,
                }}
              />
            </div>
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/journey/6/${activeProject?.ideaId || selectedIdea.id}`,
                )
              }
              className="mt-3.5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-2xs transition hover:bg-[#1C5439] cursor-pointer"
            >
              <span>{t("home.continueStep")}</span>
              <Icon name="arrow" size={14} />
            </button>
          </article>
        </section>
      )}

      {/* 3. Three Discovery Paths */}
      <section className="mt-5">
        <h3 className="text-base font-bold text-[#18261D]">
          {t("home.threeWays")}
        </h3>
        <div className="mt-2.5 space-y-2.5">
          {discoveryPaths.map((path) => (
            <button
              key={path.id}
              type="button"
              onClick={() => navigate(path.to)}
              className="flex w-full items-center gap-3 rounded-2xl border border-[#E3ECE1] bg-white p-3.5 text-left shadow-2xs transition hover:border-[#C2D7C4] hover:bg-[#F9FCF9] cursor-pointer"
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${path.accent}`}
              >
                <Icon name={path.icon} size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#142318]">
                  {path.title}
                </span>
                <span className="block text-xs text-[#4D6153]">
                  {path.subtitle}
                </span>
              </div>
              <Icon name="arrow" size={15} />
            </button>
          ))}
        </div>
      </section>

      {/* 4. Visual Discovery Grid ("Explore & Create") */}
      {curatedDiscovery.length > 0 && (
        <section className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="min-w-0 break-words text-base font-bold text-[#18261D]">
              {t("home.exploreCreate")}
            </h3>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="shrink-0 text-xs font-bold text-[#246B49] hover:underline cursor-pointer"
            >
              {t("home.seeAll")}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
            {curatedDiscovery.map((rawIdea) => {
              const idea = localizeIdea(rawIdea)
              return (
                <VisualCard
                  key={idea.id}
                  idea={rawIdea}
                  lang={lang}
                  variant="discovery"
                  eyebrow={idea.eyebrow}
                  title={idea.title}
                  description={idea.description}
                  metaSlot={
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#55685B]">
                      <Icon name="clock" size={12} />
                      {idea.time}
                    </span>
                  }
                  onClick={() => {
                    setSelectedIdea(idea)
                    navigate(`/journey/4/${idea.id}`)
                  }}
                />
              )
            })}
          </div>
        </section>
      )}

      {/* 5. Small Selection of Relevant Suggestions */}
      {homeSuggestions.length > 0 && (
        <section className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#18261D]">
              {hasProfileInfo ? t("home.picksForYou") : t("home.easyIdeas")}
            </h3>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="text-xs font-bold text-[#246B49] hover:underline cursor-pointer"
            >
              {t("home.seeMore")}
            </button>
          </div>
          <div className="mt-2.5 space-y-3">
            {homeSuggestions.map((rec) => (
              <RecommendationCard key={rec.idea.id} item={rec} />
            ))}
          </div>
        </section>
      )}

      {/* 6. Subtle Entry Point to AI Companion */}
      <button
        type="button"
        onClick={() =>
          navigate("/companion", { state: { from: "/home" } })
        }
        className="mt-5 flex w-full items-center justify-between rounded-2xl border border-[#D4E2D6] bg-[#F3F8F4] px-4 py-3.5 text-left transition hover:bg-[#E9F3EB] cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#246B49] text-white">
            <Icon name="spark" size={16} />
          </span>
          <div>
            <span className="block text-xs font-bold text-[#16291D]">
              {t("home.companionPromptTitle")}
            </span>
            <span className="block text-[11px] text-[#4B6353]">
              {t("home.companionPromptSub")}
            </span>
          </div>
        </div>
        <Icon name="arrow" size={15} />
      </button>
    </MainShell>
  )
}
