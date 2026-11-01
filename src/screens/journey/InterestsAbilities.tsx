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
  interests as baseInterests,
  abilities as baseAbilities,
  getDisplayInterestName,
  getDisplayAbilityName,
} from "@/data/ideas"

const interestCategories: Record<string, string[]> = {
  All: baseInterests,
  Making: ["Repairing things", "Making things", "Drawing", "Technology"],
  Growing: ["Farming & gardening", "Helping others"],
  "Daily Life": ["Cooking", "Singing & music", "Helping others"],
  Active: ["Sports", "Repairing things"],
}

const everydayAbilities = [
  ...baseAbilities,
  "Cooking or preparing tea",
  "Caring for plants or animals",
  "Fixing broken household items",
]

export function InterestsAbilitiesScreen() {
  const navigate = useNavigate()
  const {
    selectedInterests,
    setSelectedInterests,
    selectedAbilities,
    setSelectedAbilities,
    otherInterest,
    setOtherInterest,
    abilityNote,
    setAbilityNote,
    toggleItem,
    updateProfile,
    profile,
  } = useAppState()

  const [category, setCategory] = useState<string>("All")
  const [customInterestInput, setCustomInterestInput] = useState("")

  const visibleInterests = interestCategories[category] || baseInterests

  const handleAddCustomInterest = () => {
    const trimmed = customInterestInput.trim()
    if (!trimmed) return
    if (!selectedInterests.includes(trimmed)) {
      setSelectedInterests((current) => [...current, trimmed])
    }
    setCustomInterestInput("")
  }

  const handleRemoveInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.filter((item) => item !== interest),
    )
  }

  const handleContinue = () => {
    updateProfile({ onboardingStep: 3 })
    navigate("/journey/2")
  }

  const handleSkip = () => {
    updateProfile({ onboardingStep: 3 })
    navigate("/journey/2")
  }

  const handleBack = () => {
    if (!profile.hasCompletedOnboarding) {
      navigate("/onboarding/basics")
    } else {
      navigate("/home")
    }
  }

  return (
    <ScreenShell
      step={2}
      maxSteps={4}
      eyebrow="Step 2 of 4"
      title="Interests & skills"
      onBack={handleBack}
    >
      <p className="mt-2 text-sm leading-relaxed text-[#516356]">
        Choose what you enjoy. Select all that fit.
      </p>

      {/* Interests Selection Section */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#18261D]">
            Interests
          </h2>
          <span className="text-[11px] font-semibold text-[#4F7A5F]">
            {selectedInterests.length} selected
          </span>
        </div>

        {/* Quick category filter pills */}
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1 text-xs font-semibold scrollbar-none">
          {Object.keys(interestCategories).map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`min-h-8 shrink-0 rounded-xl px-3 transition-colors ${
                category === cat
                  ? "bg-[#246B49] text-white shadow-xs"
                  : "bg-[#EEF3ED] text-[#4F6254] hover:bg-[#E3EDE2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Visual Interest Cards */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {visibleInterests.map((interest) => {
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

        {/* Custom Interest Input */}
        <div className="mt-3.5 border-t border-[#EDF2EB] pt-3">
          <label
            htmlFor="custom-interest"
            className="block text-xs font-bold text-[#445648]"
          >
            Add custom interest
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="custom-interest"
              value={customInterestInput}
              onChange={(e) => setCustomInterestInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCustomInterest()
                }
              }}
              placeholder="e.g. Woodcarving, Rangoli, Cricket"
              className="field flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleAddCustomInterest}
              disabled={!customInterestInput.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white transition hover:bg-[#1B5237] disabled:opacity-40"
            >
              + Add
            </button>
          </div>
        </div>

        {/* Selected custom chips */}
        {selectedInterests.filter((i) => !baseInterests.includes(i)).length >
          0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {selectedInterests
              .filter((i) => !baseInterests.includes(i))
              .map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1E5] py-1 pl-3 pr-1.5 text-xs font-semibold text-[#205739]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(item)}
                    aria-label={`Remove ${item}`}
                    className="flex size-4.5 items-center justify-center rounded-full bg-white/70 text-[#205739] hover:bg-white"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}

        {selectedInterests.includes("Other") && (
          <input
            value={otherInterest}
            onChange={(event) => setOtherInterest(event.target.value)}
            placeholder="Describe your other interests..."
            aria-label="Other interest"
            className="field mt-3 text-xs"
          />
        )}
      </section>

      {/* Everyday Abilities Section */}
      <section className="mt-4 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#18261D]">
            Everyday skills
          </h2>
          <span className="text-[11px] font-semibold text-[#4F7A5F]">
            {selectedAbilities.length} selected
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[#6F8073]">
          Household or practical skills you have tried.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {everydayAbilities.map((ability) => (
            <ChoiceButton
              key={ability}
              selected={selectedAbilities.includes(ability)}
              onClick={() =>
                toggleItem(ability, selectedAbilities, setSelectedAbilities)
              }
            >
              {getDisplayAbilityName(ability)}
            </ChoiceButton>
          ))}
        </div>

        <textarea
          value={abilityNote}
          onChange={(event) => setAbilityNote(event.target.value)}
          placeholder="Anything else? (e.g. bicycle repair, stitching...)"
          aria-label="Other ability"
          rows={2}
          className="field mt-3 resize-none text-xs"
        />
      </section>

      {/* Navigation Buttons */}
      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleContinue}>
          Continue <Icon name="arrow" size={17} />
        </PrimaryButton>
        <SecondaryButton onClick={handleSkip}>
          Skip for now
        </SecondaryButton>
      </div>
    </ScreenShell>
  )
}
