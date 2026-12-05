import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { ChoiceButton } from "@/components/ui/ChoiceButton"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { InterestVisual } from "@/components/ui/InterestVisual"
import {
  broadInterestCategories,
  everydayAbilityExamples,
} from "@/data/ideas"
import { useTranslation } from "@/services/i18n"

export function AboutYouSetupScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const isEditingFromProfile =
    (location.state as { from?: string } | null)?.from === "/profile"
  const { t } = useTranslation()
  const {
    selectedInterests,
    setSelectedInterests,
    otherInterest,
    setOtherInterest,
    selectedAbilities,
    setSelectedAbilities,
    abilityNote,
    setAbilityNote,
    toggleItem,
    updateProfile,
    completeOnboarding,
    profile,
  } = useAppState()

  const [customInterestInput, setCustomInterestInput] = useState("")
  const [customAbilityInput, setCustomAbilityInput] = useState("")

  const handleAddCustomInterest = () => {
    const trimmed = customInterestInput.trim()
    if (!trimmed) return
    if (!selectedInterests.includes(trimmed)) {
      setSelectedInterests((current) => [...current, trimmed])
    }
    setCustomInterestInput("")
  }

  const handleAddCustomAbility = () => {
    const trimmed = customAbilityInput.trim()
    if (!trimmed) return
    if (!selectedAbilities.includes(trimmed)) {
      setSelectedAbilities((current) => [...current, trimmed])
    }
    setCustomAbilityInput("")
  }

  const handleContinue = () => {
    if (isEditingFromProfile) {
      navigate("/profile")
      return
    }
    updateProfile({ onboardingStep: Math.max(profile.onboardingStep || 1, 2) })
    navigate("/setup/circumstances")
  }

  const handleSkipToExplore = () => {
    if (isEditingFromProfile) {
      navigate("/profile")
      return
    }
    try {
      window.localStorage.setItem("emd-entered", "true")
    } catch {
      // Ignore storage errors
    }
    navigate("/explore")
  }

  const handleBack = () => {
    if (isEditingFromProfile || profile.hasCompletedOnboarding) {
      navigate("/profile")
    } else {
      navigate("/welcome")
    }
  }

  const customInterests = selectedInterests.filter(
    (item) => !broadInterestCategories.includes(item),
  )
  const customAbilities = selectedAbilities.filter(
    (item) => !everydayAbilityExamples.includes(item),
  )

  return (
    <ScreenShell
      step={1}
      maxSteps={2}
      eyebrow={t("onboard.aboutEyebrow")}
      title={t("onboard.aboutTitle")}
      onBack={handleBack}
    >
      <p className="mt-1.5 text-xs leading-relaxed text-[#516356]">
        {t("onboard.aboutSub")}
      </p>

      {/* SECTION 1: INTERESTS (What do you enjoy?) */}
      <section className="mt-4 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#142318]">
              {t("onboard.interestsTitle")}
            </h2>
            <p className="mt-0.5 text-[11px] text-[#55675A]">
              {t("onboard.interestsSub")}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#EBF3EB] px-2.5 py-0.5 text-[11px] font-bold text-[#246B49]">
            {t("onboard.selectedCount", { count: selectedInterests.length })}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {broadInterestCategories.map((interest) => {
            const isSelected = selectedInterests.includes(interest)
            return (
              <ChoiceButton
                key={interest}
                selected={isSelected}
                icon={<InterestVisual name={interest} selected={isSelected} />}
                onClick={() =>
                  toggleItem(interest, selectedInterests, setSelectedInterests)
                }
              >
                {interest}
              </ChoiceButton>
            )
          })}
        </div>

        {selectedInterests.includes("Other interests") && (
          <input
            value={otherInterest}
            onChange={(e) => setOtherInterest(e.target.value)}
            placeholder="Describe what else you enjoy..."
            aria-label="Other interest details"
            className="field mt-3 text-xs"
          />
        )}

        <div className="mt-3.5 border-t border-[#EDF2EB] pt-3">
          <label
            htmlFor="custom-interest-input"
            className="block text-[11px] font-bold text-[#445648]"
          >
            {t("onboard.addCustomInterest")}
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="custom-interest-input"
              value={customInterestInput}
              onChange={(e) => setCustomInterestInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCustomInterest()
                }
              }}
              placeholder="e.g. Pottery, Podcasts, Chess"
              className="field flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleAddCustomInterest}
              disabled={!customInterestInput.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-[#246B49] px-3.5 text-xs font-bold text-white transition hover:bg-[#1B5237] disabled:opacity-40 cursor-pointer"
            >
              {t("onboard.addBtn")}
            </button>
          </div>

          {customInterests.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {customInterests.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1E5] py-1 pl-3 pr-1.5 text-xs font-semibold text-[#205739]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedInterests((cur) =>
                        cur.filter((i) => i !== item),
                      )
                    }
                    aria-label={`Remove ${item}`}
                    className="flex size-4.5 items-center justify-center rounded-full bg-white/70 text-[#205739] hover:bg-white cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: EXISTING ABILITIES (Strictly separate from Interests) */}
      <section className="mt-4 rounded-2xl border border-[#DCE8DD] bg-[#FBFDFB] p-4 shadow-xs">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#142318]">
              {t("onboard.abilitiesTitle")}
            </h2>
            <p className="mt-0.5 text-[11px] text-[#55675A]">
              {t("onboard.abilitiesSub")}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#EBF3EB] px-2.5 py-0.5 text-[11px] font-bold text-[#246B49]">
            {t("onboard.selectedCount", { count: selectedAbilities.length })}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {everydayAbilityExamples.map((ability) => {
            const isSelected = selectedAbilities.includes(ability)
            return (
              <ChoiceButton
                key={ability}
                selected={isSelected}
                icon={<InterestVisual name={ability} selected={isSelected} />}
                onClick={() =>
                  toggleItem(ability, selectedAbilities, setSelectedAbilities)
                }
              >
                {ability}
              </ChoiceButton>
            )
          })}
        </div>

        <div className="mt-3.5 border-t border-[#EDF2EB] pt-3">
          <label
            htmlFor="custom-ability-input"
            className="block text-[11px] font-bold text-[#445648]"
          >
            {t("onboard.addCustomAbility")}
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="custom-ability-input"
              value={customAbilityInput}
              onChange={(e) => setCustomAbilityInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCustomAbility()
                }
              }}
              placeholder="e.g. Stitching, Bicycle repair"
              className="field flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleAddCustomAbility}
              disabled={!customAbilityInput.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-[#246B49] px-3.5 text-xs font-bold text-white transition hover:bg-[#1B5237] disabled:opacity-40 cursor-pointer"
            >
              {t("onboard.addBtn")}
            </button>
          </div>

          {customAbilities.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {customAbilities.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1E5] py-1 pl-3 pr-1.5 text-xs font-semibold text-[#205739]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedAbilities((cur) =>
                        cur.filter((a) => a !== item),
                      )
                    }
                    aria-label={`Remove ${item}`}
                    className="flex size-4.5 items-center justify-center rounded-full bg-white/70 text-[#205739] hover:bg-white cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          {abilityNote && (
            <input
              value={abilityNote}
              onChange={(e) => setAbilityNote(e.target.value)}
              placeholder="Extra note about what you can do..."
              aria-label="Ability note"
              className="field mt-2.5 text-xs"
            />
          )}
        </div>
      </section>

      <div className="mt-5 space-y-2">
        <PrimaryButton onClick={handleContinue}>
          {isEditingFromProfile
            ? t("onboard.saveChanges")
            : t("onboard.nextResources")}{" "}
          <Icon name="arrow" size={17} />
        </PrimaryButton>
        {!isEditingFromProfile && (
          <SecondaryButton onClick={handleSkipToExplore}>
            {t("onboard.skipToExplore")}
          </SecondaryButton>
        )}
      </div>
    </ScreenShell>
  )
}
