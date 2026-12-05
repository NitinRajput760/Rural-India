import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { circumstanceOptions } from "@/data/ideas"
import { useTranslation } from "@/services/i18n"
import type { IconName } from "@/types"

type SectionKey = "time" | "budget" | "devices" | "internet" | "resources"

export function CircumstancesSetupScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const isEditingFromProfile =
    (location.state as { from?: string } | null)?.from === "/profile"
  const { t } = useTranslation()
  const {
    situation,
    updateSituation,
    toggleSituationResource,
    completeOnboarding,
    profile,
  } = useAppState()

  // Compact progressive disclosure: Time & Budget open by default, others expand on tap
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
    if (isEditingFromProfile) {
      navigate("/profile")
      return
    }
    try {
      window.localStorage.setItem("emd-entered", "true")
    } catch {
      // Ignore storage errors
    }
    completeOnboarding()
    navigate("/explore")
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
      title: t("onboard.resTime"),
      icon: "clock",
      summary: situation.time || t("onboard.optionalTag"),
      options: circumstanceOptions.time,
    },
    {
      key: "budget",
      title: t("onboard.resBudget"),
      icon: "wallet",
      summary: situation.budget || t("onboard.optionalTag"),
      options: circumstanceOptions.budget,
    },
    {
      key: "devices",
      title: t("onboard.resDevices"),
      icon: "sliders",
      summary: situation.devices || t("onboard.optionalTag"),
      options: circumstanceOptions.devices,
    },
    {
      key: "internet",
      title: t("onboard.resInternet"),
      icon: "globe",
      summary: situation.internet || t("onboard.optionalTag"),
      options: circumstanceOptions.internet,
    },
    {
      key: "resources",
      title: t("onboard.resTools"),
      icon: "folder",
      summary:
        situation.resources && situation.resources.length > 0
          ? t("onboard.selectedCount", { count: situation.resources.length })
          : t("onboard.optionalTag"),
      multi: true,
      options: circumstanceOptions.resources,
    },
  ]

  return (
    <ScreenShell
      step={2}
      maxSteps={2}
      eyebrow={t("onboard.resourcesEyebrow")}
      title={t("onboard.resourcesTitle")}
      onBack={() =>
        isEditingFromProfile || profile.hasCompletedOnboarding
          ? navigate("/profile")
          : navigate("/setup/about")
      }
    >
      <p className="mt-1.5 text-xs leading-relaxed text-[#516356]">
        {t("onboard.resourcesSub")}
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
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7FAF6] cursor-pointer"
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
                  <span className="max-w-[130px] truncate rounded-full bg-[#F1F5F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#425E4B]">
                    {sec.summary}
                  </span>
                  <span className="text-xs font-bold text-[#617567]">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-[#EEF3EC] px-4 pb-3.5 pt-3">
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
          {isEditingFromProfile || profile.hasCompletedOnboarding
            ? t("onboard.saveChanges")
            : t("onboard.finishExplore")}{" "}
          <Icon name="arrow" size={17} />
        </PrimaryButton>
        {!isEditingFromProfile && (
          <SecondaryButton onClick={handleSkipToExplore}>
            {t("onboard.skipStep")}
          </SecondaryButton>
        )}
      </div>
    </ScreenShell>
  )
}
