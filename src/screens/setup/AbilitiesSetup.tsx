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
  everydayAbilityExamples,
  getDisplayAbilityName,
} from "@/data/ideas"

export function AbilitiesSetupScreen() {
  const navigate = useNavigate()
  const {
    selectedAbilities,
    setSelectedAbilities,
    abilityNote,
    setAbilityNote,
    toggleItem,
    updateProfile,
    profile,
  } = useAppState()

  const [customAbility, setCustomAbility] = useState("")

  const handleAddCustom = () => {
    const trimmed = customAbility.trim()
    if (!trimmed) return
    if (!selectedAbilities.includes(trimmed)) {
      setSelectedAbilities((current) => [...current, trimmed])
    }
    setCustomAbility("")
  }

  const handleRemoveAbility = (ability: string) => {
    setSelectedAbilities((current) =>
      current.filter((item) => item !== ability),
    )
  }

  const handleContinue = () => {
    updateProfile({ onboardingStep: Math.max(profile.onboardingStep || 1, 3) })
    navigate("/setup/circumstances")
  }

  const handleSkip = () => {
    navigate("/setup/circumstances")
  }

  const handleBack = () => {
    navigate("/setup/interests")
  }

  const customAbilities = selectedAbilities.filter(
    (item) => !everydayAbilityExamples.includes(item),
  )

  return (
    <ScreenShell
      step={2}
      maxSteps={3}
      eyebrow="2 of 3 • Existing abilities"
      title="What can you already do?"
      onBack={handleBack}
    >
      <div className="mt-2 rounded-2xl border border-[#DCE8DD] bg-[#F2F8F3] p-3 text-xs leading-relaxed text-[#2D4F3B]">
        Abilities do not need to be professional skills or formal expertise.
        Everyday things you can already do count.
      </div>

      <section className="mt-4 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-[#356B48] uppercase">
            Things you can do
          </span>
          <span className="rounded-full bg-[#EBF3EB] px-2.5 py-0.5 text-[11px] font-bold text-[#246B49]">
            {selectedAbilities.length} selected
          </span>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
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
                {getDisplayAbilityName(ability)}
              </ChoiceButton>
            )
          })}
        </div>

        {/* Custom ability input */}
        <div className="mt-4 border-t border-[#EDF2EB] pt-3">
          <label
            htmlFor="custom-ability-input"
            className="block text-xs font-bold text-[#445648]"
          >
            Add your own ability
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="custom-ability-input"
              value={customAbility}
              onChange={(e) => setCustomAbility(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCustom()
                }
              }}
              placeholder="e.g. Stitching, Bicycle repair, Storytelling"
              className="field flex-1 text-xs"
            />
            <button
              type="button"
              onClick={handleAddCustom}
              disabled={!customAbility.trim()}
              className="min-h-11 shrink-0 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white transition hover:bg-[#1B5237] disabled:opacity-40 cursor-pointer"
            >
              + Add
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
                    onClick={() => handleRemoveAbility(item)}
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
          Next: Your circumstances <Icon name="arrow" size={17} />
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
