import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { OptionGroup } from "@/components/ui/OptionGroup"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"

const quickReactions = [
  "🔥 Loved building it",
  "💡 Surprising result",
  "🛠️ Made my own changes",
  "⏳ Took longer than expected",
  "🤝 Tried with family/friends",
]

export function ReflectScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const { t, localizeIdea } = useTranslation()
  const {
    reflections,
    updateReflection,
    updateProjectReflection,
    getProject,
    selectedIdea,
    openIdea,
    getIdea,
  } = useAppState()

  const rawIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea
  const currentIdea = localizeIdea(rawIdea)
  const existingProject = getProject(currentIdea.id)
  const activeReflections = existingProject?.reflections || reflections

  const handleFieldChange = (
    key: keyof typeof reflections,
    value: string,
  ) => {
    updateReflection(key, value)
    if (existingProject) {
      updateProjectReflection(currentIdea.id, {
        ...activeReflections,
        [key]: value,
      })
    }
  }

  const handleToggleReaction = (reaction: string) => {
    const currentEnjoyed = activeReflections.enjoyed || ""
    if (currentEnjoyed.includes(reaction)) {
      const updated = currentEnjoyed
        .split(", ")
        .filter((r) => r !== reaction)
        .join(", ")
      handleFieldChange("enjoyed", updated)
    } else {
      const updated = currentEnjoyed
        ? `${currentEnjoyed}, ${reaction}`
        : reaction
      handleFieldChange("enjoyed", updated)
    }
  }

  useEffect(() => {
    if (ideaId && ideaId !== selectedIdea.id) {
      const match = getIdea(ideaId)
      if (match) {
        openIdea(match, false)
      }
    }
  }, [ideaId, selectedIdea.id, openIdea, getIdea])

  const handleNextAction = () => {
    if (activeReflections.next === "Try something else") {
      navigate("/explore")
    } else if (activeReflections.next === "Change the activity") {
      navigate(`/journey/4/${currentIdea.id}`)
    } else if (activeReflections.next === "Continue this activity") {
      navigate(`/journey/5/${currentIdea.id}`)
    } else {
      navigate("/projects")
    }
  }

  return (
    <ScreenShell
      step={4}
      maxSteps={4}
      eyebrow={t("reflect.eyebrow")}
      title={t("reflect.title")}
      onBack={() => navigate(`/journey/6/${currentIdea.id}`)}
    >
      <p className="mt-3 leading-6 text-[#5D685F]">{t("reflect.subtitle")}</p>

      {/* Quick Reaction Chips */}
      <section className="mt-6 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <h3 className="text-sm font-bold text-[#18261D]">
          {t("reflect.impressions")}
        </h3>
        <p className="mt-0.5 text-xs text-[#55675A]">
          {t("reflect.impressionsSub")}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {quickReactions.map((reaction) => {
            const isSelected = (activeReflections.enjoyed || "").includes(
              reaction,
            )
            return (
              <button
                type="button"
                key={reaction}
                onClick={() => handleToggleReaction(reaction)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#246B49] text-white shadow-xs"
                    : "border border-[#DCE4DA] bg-[#F7FAF7] text-[#345B41] hover:bg-[#EBF3EB]"
                }`}
              >
                {reaction}
              </button>
            )
          })}
        </div>
      </section>

      <div className="mt-6 space-y-4">
        <h3 className="text-sm font-bold text-[#18261D]">
          {t("reflect.ownWords")}
        </h3>
        {[
          [
            "enjoyed",
            t("reflect.enjoyedQ"),
            "e.g. assembling the parts, seeing it work...",
          ],
          [
            "learned",
            t("reflect.learnedQ"),
            "e.g. how water pressure slows the drip, steady rhythm...",
          ],
          [
            "difficult",
            t("reflect.difficultQ"),
            "e.g. cutting straight, finding a container...",
          ],
        ].map(([key, label, placeholder]) => (
          <label key={key} className="block">
            <span className="text-xs font-bold text-[#445648]">{label}</span>
            <textarea
              rows={2}
              value={activeReflections[key as keyof typeof activeReflections]}
              onChange={(event) =>
                handleFieldChange(
                  key as keyof typeof reflections,
                  event.target.value,
                )
              }
              placeholder={placeholder}
              className="field mt-1.5 resize-none text-xs"
            />
          </label>
        ))}

        <OptionGroup
          label={t("reflect.whatNextQ")}
          options={[
            "Continue this activity",
            "Change the activity",
            "Try something else",
            "Pause for now",
          ]}
          value={activeReflections.next}
          onChange={(value) => handleFieldChange("next", value)}
        />
      </div>

      <section className="mt-6 rounded-2xl bg-[#E8F1E7] p-4">
        <p className="text-[11px] font-bold tracking-wider text-[#3B6A4C] uppercase">
          {t("reflect.summaryTitle")}
        </p>
        <h2 className="mt-1.5 text-base font-bold text-[#142318]">
          {currentIdea.title}
        </h2>
        <dl className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
          <div>
            <dt className="font-bold text-[#1E2D23]">
              {t("reflect.enjoyedQ")}
            </dt>
            <dd className="mt-0.5 text-[#526057]">
              {activeReflections.enjoyed || "—"}
            </dd>
          </div>
          {activeReflections.learned && (
            <div>
              <dt className="font-bold text-[#1E2D23]">
                {t("reflect.learnedQ")}
              </dt>
              <dd className="mt-0.5 text-[#526057]">
                {activeReflections.learned}
              </dd>
            </div>
          )}
          <div>
            <dt className="font-bold text-[#1E2D23]">
              {t("reflect.difficultQ")}
            </dt>
            <dd className="mt-0.5 text-[#526057]">
              {activeReflections.difficult || "—"}
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleNextAction}>
          {t("reflect.nextAction")} <Icon name="arrow" />
        </PrimaryButton>
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          <SecondaryButton onClick={() => navigate("/explore")}>
            {t("reflect.exploreMore")}
          </SecondaryButton>
          <SecondaryButton onClick={() => navigate("/home")}>
            {t("reflect.returnHome")}
          </SecondaryButton>
        </div>
      </div>
    </ScreenShell>
  )
}
