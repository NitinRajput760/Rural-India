import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import { VisualCard } from "@/components/ui/VisualCard"
import { getIdeaCircumstanceFit, getIdeaTags } from "@/services/adaptability"
import { useTranslation } from "@/services/i18n"
import type { MatchedActivity } from "@/types"

interface RecommendationCardProps {
  item: MatchedActivity
  modeBadge?: string
}

export function RecommendationCard({
  item,
  modeBadge,
}: RecommendationCardProps) {
  const navigate = useNavigate()
  const { t, lang, localizeIdea } = useTranslation()
  const {
    savedIdeaIds,
    toggleSavedIdea,
    setSelectedIdea,
    situation,
    sendAssistantMessage,
  } = useAppState()
  const { idea: rawIdea, matchReason, adaptationOption } = item
  const idea = localizeIdea(rawIdea)

  const isSaved = savedIdeaIds.includes(idea.id)
  const fit = getIdeaCircumstanceFit(rawIdea, situation, lang)
  const { relatedInterests, practiseFocus } = getIdeaTags(rawIdea, lang)
  const displayReason =
    lang === "hi"
      ? item.matchedInterests.length > 0
        ? "आपकी पसंद से जुड़ा आसान प्रयोग — पहले से किसी अनुभव की ज़रूरत नहीं।"
        : "करके सीखने और अपनी क्षमता पहचानने के लिए एक बढ़िया शुरुआत।"
      : matchReason

  const handleOpen = () => {
    setSelectedIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  const handleAdaptWithCompanion = () => {
    setSelectedIdea(idea)
    sendAssistantMessage(
      `Adapt "${idea.title}" to my current situation (Time: ${situation.time || "flexible"}, Budget: ${situation.budget || "low/free"}, Device: ${situation.devices || "smartphone"}, Internet: ${situation.internet || "limited"}). Give me a realistic free or simpler starting version.`,
    )
    navigate("/companion", { state: { from: window.location.pathname } })
  }

  return (
    <VisualCard
      idea={rawIdea}
      lang={lang}
      variant="recommendation"
      eyebrow={idea.eyebrow}
      title={idea.title}
      description={idea.description}
      onClick={handleOpen}
      topLeftSlot={
        modeBadge ? (
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#1D5E9E] shadow-xs backdrop-blur-xs">
            {modeBadge}
          </span>
        ) : undefined
      }
      topRightSlot={
        <button
          type="button"
          onClick={() => toggleSavedIdea(idea.id)}
          aria-label={
            isSaved ? `Remove ${idea.title} from saved` : `Save ${idea.title}`
          }
          title={isSaved ? "Saved" : "Save for later"}
          className={`flex size-8 items-center justify-center rounded-xl shadow-xs backdrop-blur-xs transition-colors cursor-pointer ${
            isSaved
              ? "bg-[#246B49] text-white"
              : "bg-white/90 text-[#526557] hover:bg-white"
          }`}
        >
          <Icon name="bookmark" size={15} />
        </button>
      }
      bodySlot={
        <>
          {/* Why it might interest you + Separated Practise Focus */}
          <div className="rounded-xl bg-[#F6FAF5] p-2.5 text-xs leading-relaxed">
            <p className="font-medium text-[#355740]">{displayReason}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {relatedInterests.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2E5D40] border border-[#DCE8DD]"
                >
                  {t("card.interestPrefix")} {tag}
                </span>
              ))}
              <span className="rounded-full bg-[#FEF6E8] px-2 py-0.5 text-[10px] font-semibold text-[#7A541C] border border-[#EFE0C2]">
                {practiseFocus}
              </span>
            </div>
          </div>

          {/* Simpler Alternative when circumstances are constrained */}
          {fit.simplerAlternative && (
            <div className="mt-2 rounded-xl border border-[#DCE8DD] bg-[#FBFDFB] px-3 py-2 text-[11px] text-[#2D543D]">
              <span className="font-bold">{t("card.simplerStart")} </span>
              {fit.simplerAlternative}
            </div>
          )}

          {/* Optional Cross-Interest Adaptation */}
          {adaptationOption && (
            <div className="mt-2 rounded-xl border border-dashed border-[#CCE1D2] bg-[#F9FCFA] p-2.5 text-xs">
              <div className="flex items-center justify-between font-bold text-[#246B49]">
                <span>+ Add {adaptationOption.missingInterest}</span>
                <span className="text-[10px] font-normal text-[#5A7463]">
                  {adaptationOption.estimatedTime}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#4E6756]">
                {adaptationOption.suggestionTitle}:{" "}
                {adaptationOption.suggestionText}
              </p>
            </div>
          )}
        </>
      }
      metaSlot={
        <div className="flex flex-wrap items-center gap-2 border-t border-[#EDF2EB] pt-2.5 text-[11px] font-medium text-[#55685B]">
          <span className="inline-flex items-center gap-1">
            <Icon name="clock" size={13} />
            {idea.time}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Icon name="wallet" size={13} />
            {fit.costLabel}
          </span>
          <span>•</span>
          <span>{fit.internetLabel}</span>
        </div>
      }
      footerSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpen}
            className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#246B49] px-3 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1B5338] cursor-pointer"
          >
            <span>{t("card.exploreIdea")}</span>
            <Icon name="arrow" size={14} />
          </button>
          <button
            type="button"
            onClick={handleAdaptWithCompanion}
            className="flex min-h-11 items-center justify-center gap-1 rounded-xl border border-[#D4E2D6] bg-[#F7FAF7] px-3 text-xs font-bold text-[#246B49] transition hover:bg-[#EBF3EB] cursor-pointer"
            title={t("idea.adaptSituation")}
          >
            <Icon name="spark" size={13} />
            <span>{t("card.adapt")}</span>
          </button>
        </div>
      }
    />
  )
}
