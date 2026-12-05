import type { ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"

export function ScreenShell({
  step,
  maxSteps = 4,
  title,
  eyebrow,
  onBack,
  children,
}: {
  step: number
  maxSteps?: number
  title: string
  eyebrow?: string
  onBack: () => void
  children: ReactNode
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()

  const handleOpenCompanion = () => {
    try {
      sessionStorage.setItem("emd-companion-from", location.pathname)
    } catch {
      // Ignore storage errors
    }
    navigate("/companion", { state: { from: location.pathname } })
  }

  return (
    <main className="min-h-full bg-[#FAF7F0] text-[#16231A]">
      <div className="mx-auto w-full max-w-[430px] bg-[#FAF7F0] pb-28">
        {/* Sticky Warm Header */}
        <header className="sticky top-0 z-20 border-b border-[#E7ECE4] bg-[#FAF7F0]/95 px-4 sm:px-5 pb-3.5 pt-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label={t("shell.back")}
              className="-ml-1.5 flex size-11 items-center justify-center rounded-2xl text-[#2F4234] transition-colors hover:bg-[#EAEFE8] active:scale-95 cursor-pointer"
            >
              <Icon name="back" size={20} />
            </button>
            <span className="rounded-full bg-[#EBF2EA] px-3 py-1 text-[11px] font-bold tracking-wider text-[#26583A] uppercase">
              {t("shell.stepOf", { step, max: maxSteps })}
            </span>
            <button
              type="button"
              onClick={handleOpenCompanion}
              aria-label={t("shell.openCompanion")}
              title={t("shell.openCompanion")}
              className="flex size-10 items-center justify-center rounded-2xl border border-[#D4E2D6] bg-[#EDF5EE] text-[#1E5C3D] shadow-2xs transition-colors hover:bg-[#E1EFE3] active:scale-95 cursor-pointer"
            >
              <Icon name="spark" size={18} />
            </button>
          </div>

          {/* Organic Step Progress Bar */}
          <div
            className="mt-3 flex gap-1.5"
            aria-label={`Progress: step ${step} of ${maxSteps}`}
          >
            {Array.from({ length: maxSteps }).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  index < step ? "bg-[#246B49]" : "bg-[#DDE5DB]"
                }`}
              />
            ))}
          </div>
        </header>

        {/* Screen Content */}
        <div className="px-4 sm:px-5 pb-10 pt-5 sm:pt-6">
          {eyebrow && (
            <p className="mb-1.5 text-xs font-bold tracking-[.12em] text-[#3B6A4C] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[24px] sm:text-[26px] leading-[1.2] font-bold tracking-tight text-[#142318]">
            {title}
          </h1>
          {children}
        </div>
      </div>
    </main>
  )
}
