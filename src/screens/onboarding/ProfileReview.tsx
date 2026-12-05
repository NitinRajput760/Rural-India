import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { InterestVisual } from "@/components/ui/InterestVisual"

export function ProfileReviewScreen() {
  const navigate = useNavigate()
  const {
    profile,
    selectedInterests,
    selectedAbilities,
    otherInterest,
    abilityNote,
    situation,
    language,
    completeOnboarding,
  } = useAppState()

  const handleFinishToDiscovery = () => {
    completeOnboarding()
    navigate("/journey/3")
  }

  const handleFinishToHome = () => {
    completeOnboarding()
    navigate("/home")
  }

  return (
    <ScreenShell
      step={4}
      maxSteps={4}
      eyebrow="Step 4 of 4"
      title="Review profile"
      onBack={() => navigate("/journey/2")}
    >
      <p className="mt-2 text-sm leading-relaxed text-[#516356]">
        Here is your setup. You can update this anytime in Profile.
      </p>

      <div className="mt-5 space-y-3.5">
        {/* Section 1: Basic Information */}
        <article className="rounded-[24px] border border-[#E3ECE1] bg-white p-4.5 shadow-[0_2px_10px_rgba(25,45,30,0.02)]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#356B48] uppercase">
              <Icon name="user" size={15} /> Basic Details
            </span>
            <button
              type="button"
              onClick={() => navigate("/onboarding/basics")}
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-[#246B49] hover:bg-[#EEF4ED]"
            >
              Edit
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Name:</span>
              <p className="font-bold text-[#1E2D22]">
                {profile.name || "Explorer"}
              </p>
            </div>
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Age:</span>
              <p className="font-bold text-[#1E2D22]">
                {profile.ageRange || "Not specified"}
              </p>
            </div>
            <div className="col-span-2 rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Language:</span>
              <p className="font-bold text-[#1E2D22]">
                {profile.language || language || "English"}
              </p>
            </div>
          </div>
        </article>

        {/* Section 2: Interests & Abilities */}
        <article className="rounded-[24px] border border-[#E3ECE1] bg-white p-4.5 shadow-[0_2px_10px_rgba(25,45,30,0.02)]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#356B48] uppercase">
              <Icon name="spark" size={15} /> Interests & Abilities
            </span>
            <button
              type="button"
              onClick={() => navigate("/setup/interests")}
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-[#246B49] hover:bg-[#EEF4ED]"
            >
              Edit
            </button>
          </div>

          <div className="mt-3">
            <span className="text-xs font-bold text-[#556758]">
              Selected Interests:
            </span>
            {selectedInterests.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedInterests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3EA] py-1 pl-2.5 pr-3 text-xs font-semibold text-[#205739]"
                  >
                    <InterestVisual
                      name={interest}
                      className="size-5 rounded-md"
                    />
                    <span>{interest}</span>
                  </span>
                ))}
                {otherInterest && (
                  <span className="rounded-full bg-[#F5EFE4] px-3 py-1 text-xs font-semibold text-[#6E4F20]">
                    &quot;{otherInterest}&quot;
                  </span>
                )}
              </div>
            ) : (
              <p className="mt-1 text-xs text-[#809184]">None selected yet</p>
            )}
          </div>

          <div className="mt-3.5 border-t border-[#EDF2EB] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#556758]">
                Things You Can Already Do:
              </span>
              <button
                type="button"
                onClick={() => navigate("/setup/abilities")}
                className="rounded-lg px-2 py-0.5 text-xs font-bold text-[#246B49] hover:bg-[#EEF4ED]"
              >
                Edit
              </button>
            </div>
            {selectedAbilities.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedAbilities.map((ability) => (
                  <span
                    key={ability}
                    className="rounded-full bg-[#F2F6F1] px-3 py-1 text-xs font-semibold text-[#2C4A35]"
                  >
                    {ability}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-xs text-[#809184]">None selected yet</p>
            )}
            {abilityNote && (
              <p className="mt-2 text-xs italic text-[#556758]">
                &quot;{abilityNote}&quot;
              </p>
            )}
          </div>
        </article>

        {/* Section 3: Situation & Resources */}
        <article className="rounded-[24px] border border-[#E3ECE1] bg-white p-4.5 shadow-[0_2px_10px_rgba(25,45,30,0.02)]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#356B48] uppercase">
              <Icon name="clock" size={15} /> Situation & Resources
            </span>
            <button
              type="button"
              onClick={() => navigate("/setup/circumstances")}
              className="rounded-lg px-2.5 py-1 text-xs font-bold text-[#246B49] hover:bg-[#EEF4ED]"
            >
              Edit
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Time:</span>
              <p className="font-bold text-[#1E2D22]">
                {situation.time || "Optional"}
              </p>
            </div>
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Budget:</span>
              <p className="font-bold text-[#1E2D22]">
                {situation.budget || "Optional"}
              </p>
            </div>
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Devices:</span>
              <p className="font-bold text-[#1E2D22]">
                {situation.devices || "Optional"}
              </p>
            </div>
            <div className="rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Internet:</span>
              <p className="font-bold text-[#1E2D22]">
                {situation.internet || "Optional"}
              </p>
            </div>
            <div className="col-span-2 rounded-xl bg-[#F6FAF5] p-2.5">
              <span className="text-[#6D7F72]">Resources:</span>
              <p className="font-bold text-[#1E2D22]">
                {situation.resources && situation.resources.length > 0
                  ? situation.resources.join(", ")
                  : situation.tools || "Optional"}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Confirmation Actions */}
      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleFinishToDiscovery}>
          Start exploring <Icon name="arrow" size={17} />
        </PrimaryButton>
        <SecondaryButton onClick={handleFinishToHome}>
          Go to Home
        </SecondaryButton>
      </div>
    </ScreenShell>
  )
}
