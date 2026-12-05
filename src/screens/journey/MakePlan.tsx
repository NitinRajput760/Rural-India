import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"

export function MakePlanScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const { t, localizeIdea } = useTranslation()
  const {
    plan,
    simplified,
    setSavedPlan,
    selectedIdea,
    openIdea,
    updateProjectPlan,
    getIdea,
  } = useAppState()

  const rawIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea
  const currentIdea = localizeIdea(rawIdea)
  const [editingStep, setEditingStep] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (ideaId && ideaId !== selectedIdea.id) {
      const match = getIdea(ideaId)
      if (match) {
        openIdea(match, false)
      }
    }
  }, [ideaId, selectedIdea.id, openIdea, getIdea])

  const visiblePlan = simplified ? plan.slice(0, 2) : plan

  const handleToggleSimplified = () => {
    const nextSimplified = !simplified
    if (nextSimplified && editingStep !== null && editingStep >= 2) {
      setEditingStep(null)
    }
    updateProjectPlan(currentIdea.id, plan, nextSimplified)
  }

  const handleStepChange = (index: number, newAction: string) => {
    const updatedPlan = plan.map((item, itemIndex) =>
      itemIndex === index ? { ...item, action: newAction } : item,
    )
    updateProjectPlan(currentIdea.id, updatedPlan, simplified)
  }

  const handleSavePlan = () => {
    setSaved(true)
    setSavedPlan(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <ScreenShell
      step={2}
      maxSteps={4}
      eyebrow={t("plan.eyebrow")}
      title={`${t("plan.title")}: ${currentIdea.title}`}
      onBack={() => navigate(`/journey/4/${currentIdea.id}`)}
    >
      <p className="mt-3 leading-6 text-[#5D685F]">{t("plan.subtitle")}</p>
      <div className="mt-7 space-y-4">
        {visiblePlan.map((step, index) => (
          <article
            key={index}
            className="rounded-[22px] border border-[#DFE3DC] bg-white p-5"
          >
            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#246B49] text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="pt-1 text-lg font-bold">{step.title}</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStep(editingStep === index ? null : index)
                    }
                    className="min-h-10 shrink-0 px-2 text-sm font-semibold text-[#397655]"
                  >
                    {editingStep === index ? t("plan.done") : t("plan.edit")}
                  </button>
                </div>
                {editingStep === index ? (
                  <textarea
                    value={step.action}
                    rows={4}
                    aria-label={`Edit step ${index + 1}`}
                    onChange={(event) =>
                      handleStepChange(index, event.target.value)
                    }
                    className="field mt-2 resize-none"
                  />
                ) : (
                  <p className="mt-2 text-[15px] leading-6 text-[#566158]">
                    {step.action}
                  </p>
                )}
              </div>
            </div>
            <dl className="mt-4 space-y-2 border-t border-[#ECEDE8] pt-4 text-sm">
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 font-semibold text-[#303D34]">
                  {t("plan.materials")}
                </dt>
                <dd className="text-[#667068]">{step.materials}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 font-semibold text-[#303D34]">
                  {t("plan.time")}
                </dt>
                <dd className="text-[#667068]">{step.time}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 shrink-0 font-semibold text-[#303D34]">
                  {t("plan.ifMissing")}
                </dt>
                <dd className="text-[#667068]">{step.alternative}</dd>
              </div>
              {step.safetyWarning && (
                <div className="flex gap-2 rounded-xl border border-[#F59E0B]/30 bg-[#FFFBEB] p-2 text-xs text-[#92400E]">
                  <dt className="w-20 shrink-0 font-bold text-[#B45309]">
                    ⚠️ {t("plan.safety")}
                  </dt>
                  <dd className="leading-relaxed">{step.safetyWarning}</dd>
                </div>
              )}
            </dl>
          </article>
        ))}
      </div>
      <button
        type="button"
        onClick={handleToggleSimplified}
        className="mt-4 min-h-13 w-full rounded-2xl border border-dashed border-[#89A291] bg-[#F5F8F4] px-4 font-semibold text-[#356447] cursor-pointer"
      >
        {simplified ? t("plan.showFull") : t("plan.simplify")}
      </button>
      {simplified && (
        <p className="mt-2 text-center text-sm text-[#667068]">
          {t("plan.simplifiedNote")}
        </p>
      )}
      <div className="mt-8 space-y-3">
        <SecondaryButton onClick={handleSavePlan}>
          {saved ? t("plan.planSaved") : t("plan.savePlan")}
        </SecondaryButton>
        <PrimaryButton onClick={() => navigate(`/journey/6/${currentIdea.id}`)}>
          {t("plan.startTrying")} <Icon name="arrow" />
        </PrimaryButton>
      </div>
    </ScreenShell>
  )
}
