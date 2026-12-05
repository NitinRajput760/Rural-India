import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { ChoiceButton } from "@/components/ui/ChoiceButton"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { InterestVisual } from "@/components/ui/InterestVisual"
import {
  broadInterestCategories,
  getDisplayInterestName,
} from "@/data/ideas"

export function InterestsSetupScreen() {
  const navigate = useNavigate()
  const {
    selectedInterests,
    setSelectedInterests,
    otherInterest,
    setOtherInterest,
    toggleItem,
    updateProfile,
    profile,
  } = useAppState()

  const [customInput, setCustomInput] = useState("")

  const handleAddCustom = () => {
    const trimmed = customInput.trim()
    if (!trimmed) return
    if (!selectedInterests.includes(trimmed)) {
      setSelectedInterests((current) => [...current, trimmed])
    }
    setCustomInput("")
  }

  const handleRemoveInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.filter((item) => item !== interest),
    )
  }

  const handleContinue = () => {
    updateProfile({ onboardingStep: Math.max(profile.onboardingStep || 1, 2) })
    navigate("/setup/abilities")
  }

  const handleSkip = () => {
    navigate("/setup/abilities")
  }

  const handleBack = () => {
    if (profile.hasCompletedOnboarding) {
      navigate("/profile")
    } else {
      navigate("/onboarding/basics")
    }
  }

  const customInterests = selectedInterests.filter(
    (item) => !broadInterestCategories.includes(item),
  )

  return (
    <ScreenShell
      step={1}
      maxSteps={3}
      eyebrow="1 of 3 • Interests"
      title="What do you enjoy?"
      onBack={handleBack}
    >
      <p className="mt-2 text-xs leading-relaxed text-[#516356]">
        Pick anything you like or feel curious about. No prior skill needed.
      </p>

      <section className="mt-4 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-[#356B48] uppercase">
            Choose all that fit
          </span>
          <span className="rounded-full bg-[#EBF3EB] px-2.5 py-0.5 text-[11px] font-bold text-[#246B49]">
            {selectedInterests.length} selected
          </span>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {broadInterestCategories
            .filter((interest) => interest !== "Other interests")
            .map((interest) => {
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
                  {getDisplayInterestName(interest)}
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

        {/* Custom interest input */}
        <div className="mt-4 border-t border-[#EDF2EB] pt-3">
          <label
            htmlFor="custom-interest-input"
            className="block text-xs font-bold text-[#445648]"
          >
            Add your own interest
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="custom-interest-input"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCustom()
                }
              }}
              placeholder="e.g. Pottery, Podcasts, Chess"
              className="field flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleAddCustom}
              disabled={!customInput.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white transition hover:bg-[#1B5237] disabled:opacity-40 cursor-pointer"
            >
              + Add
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
                    onClick={() => handleRemoveInterest(item)}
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

      <div className="mt-5 space-y-2">
        <PrimaryButton onClick={handleContinue}>
          Next: What I can do <Icon name="arrow" size={17} />
        </PrimaryButton>
        <div className="grid grid-cols-2 gap-2">
          <SecondaryButton onClick={handleSkip}>Skip step</SecondaryButton>
          <SecondaryButton onClick={() => navigate("/explore")}>
            Explore now
          </SecondaryButton>
        </div>
      </div>
    </ScreenShell>
  )
}
