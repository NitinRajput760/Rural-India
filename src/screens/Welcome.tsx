import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { EMDLogo } from "@/components/ui/EMDLogo"
import { WelcomeIllustration } from "@/components/ui/WarmIllustration"
import { useTranslation } from "@/services/i18n"

export function WelcomeScreen() {
  const navigate = useNavigate()
  const { profile, selectedInterests, selectedAbilities } = useAppState()
  const { t } = useTranslation()

  const hasPartialSetup =
    !profile.hasCompletedOnboarding &&
    (profile.onboardingStep > 1 ||
      selectedInterests.length > 0 ||
      selectedAbilities.length > 0)

  const enterApp = () => {
    window.localStorage.setItem("emd-entered", "true")
    navigate("/home")
  }

  const handleStartOrResume = () => {
    if (profile.hasCompletedOnboarding) {
      window.localStorage.setItem("emd-entered", "true")
      navigate("/home")
    } else if (profile.onboardingStep === 2) {
      navigate("/setup/circumstances")
    } else {
      navigate("/setup/about")
    }
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#FAF7F0] text-[#142318]">
      {/* Gentle organic background decorative shapes */}
      <div className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-[#EAF2E8]/70 blur-2xl" />
      <div className="pointer-events-none absolute top-40 -left-20 size-56 rounded-full bg-[#F7EFE1]/80 blur-xl" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col justify-between px-6 pb-8 pt-7">
        {/* Top App Identity */}
        <header className="flex items-center justify-between">
          <EMDLogo size={46} showText={true} />
          <span className="rounded-full border border-[#DCE4DA] bg-white/70 px-3 py-1 text-[11px] font-semibold text-[#446650]">
            Free & Offline
          </span>
        </header>

        {/* Central Visual Composition */}
        <div className="my-auto py-8 text-center">
          <WelcomeIllustration className="mb-6 mx-auto max-w-[280px]" />

          <h1 className="text-[34px] sm:text-[38px] font-bold leading-[1.12] tracking-[-.04em] text-[#142218]">
            {t("welcome.headline")}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <PrimaryButton onClick={handleStartOrResume}>
            {profile.hasCompletedOnboarding || hasPartialSetup
              ? t("welcome.continue")
              : t("welcome.cta")}{" "}
            <Icon name="arrow" size={18} />
          </PrimaryButton>

          <div className="flex items-center justify-center pt-1">
            <button
              type="button"
              onClick={enterApp}
              className="rounded-xl py-2 px-4 text-center text-xs font-semibold text-[#26583A] underline decoration-[#B9CEBF] underline-offset-4 transition-colors hover:text-[#18462D] cursor-pointer"
            >
              {t("welcome.guest")}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
