import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { circumstanceOptions } from "@/data/ideas"
import type { IconName } from "@/types"

type SectionKey = "time" | "budget" | "devices" | "internet" | "resources"

export function CircumstancesSetupScreen() {
  const navigate = useNavigate()
  const {
    situation,
    updateSituation,
    toggleSituationResource,
    updateProfile,
    completeOnboarding,
    profile,
  } = useAppState()

  // Progressive disclosure: start with Time & Budget open, others expand on tap
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    time: true,
    budget: true,
    devices: false,
    internet: false,
    resources: false,
  })

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleFinish = () => {
    updateProfile({ onboardingStep: 4 })
    if (profile.hasCompletedOnboarding) {
      navigate("/profile")
    } else {
      completeOnboarding()
      navigate("/onboarding/review")
    }
  }

  const handleSkipToExplore = () => {
    completeOnboarding()
    navigate("/explore")
  }

  const sections: Array<{
    key: SectionKey
    title: string
    icon: IconName
    summary: string
    multi?: boolean
    options: string[]
  }> = [
    {
      key: "time",
      title: "Time",
      icon: "clock",
      summary: situation.time || "Optional",
      options: circumstanceOptions.time,
    },
    {
      key: "budget",
      title: "Budget",
      icon: "wallet",
      summary: situation.budget || "Optional",
      options: circumstanceOptions.budget,
    },
    {
      key: "devices",
      title: "Devices",
      icon: "sliders",
      summary: situation.devices || "Optional",
      options: circumstanceOptions.devices,
    },
    {
      key: "internet",
      title: "Internet",
      icon: "globe",
      summary: situation.internet || "Optional",
      options: circumstanceOptions.internet,
    },
    {
      key: "resources",
      title: "Resources",
      icon: "folder",
      summary:
        situation.resources && situation.resources.length > 0
          ? `${situation.resources.length} selected`
          : "Optional",
      multi: true,
      options: circumstanceOptions.resources,
    },
  ]

  return (
    <ScreenShell
      step={3}
      maxSteps={3}
      eyebrow="3 of 3 • Circumstances"
      title="What do you have available?"
      onBack={() => navigate("/setup/abilities")}
    >
      <p className="mt-2 text-xs leading-relaxed text-[#516356]">
        Optional. Helps match realistic, low-cost ideas to your day. Change
        anytime in Profile.
      </p>

      <div className="mt-4 space-y-2.5">
        {sections.map((sec) => {
          const isOpen = openSections[sec.key]
          return (
            <section
              key={sec.key}
              className="overflow-hidden rounded-2xl border border-[#E3ECE1] bg-white shadow-2xs"
            >
              <button
                type="button"
                onClick={() => toggleSection(sec.key)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F7FAF6] cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-[#EBF3EB] text-[#246B49]">
                    <Icon name={sec.icon} size={16} />
                  </span>
                  <span className="text-sm font-bold text-[#18261D]">
                    {sec.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="max-w-[140px] truncate rounded-full bg-[#F1F5F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#425E4B]">
                    {sec.summary}
                  </span>
                  <span className="text-xs font-bold text-[#617567]">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#EEF3EC] px-4 pb-4 pt-3">
                  <div className="flex flex-wrap gap-2">
                    {sec.options.map((option) => {
                      const selected = sec.multi
                        ? Boolean(situation.resources?.includes(option))
                        : situation[sec.key] === option

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            if (sec.multi) {
                              toggleSituationResource(option)
                            } else {
                              updateSituation(
                                sec.key,
                                selected ? "" : option,
                              )
                            }
                          }}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                            selected
                              ? "border-[#246B49] bg-[#E6F2E9] text-[#1D5739] shadow-2xs"
                              : "border-[#DCE4DA] bg-[#FAFCF9] text-[#435548] hover:bg-[#EFF5EE]"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>

      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleFinish}>
          {profile.hasCompletedOnboarding ? "Save changes" : "Review & finish"}{" "}
          <Icon name="arrow" size={17} />
        </PrimaryButton>
        <SecondaryButton onClick={handleSkipToExplore}>
          Skip setup & explore
        </SecondaryButton>
      </div>
    </ScreenShell>
  )
}
