import type { ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"

export function MainShell({
  title,
  eyebrow,
  onBack,
  children,
}: {
  title: string
  eyebrow?: string
  onBack?: () => void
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
      <div className="mx-auto w-full max-w-[430px] bg-[#FAF7F0] pb-32">
        <header className="sticky top-0 z-20 border-b border-[#E7ECE4] bg-[#FAF7F0]/95 px-4 sm:px-5 pb-3.5 pt-4 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label={t("shell.back")}
                  className="-ml-1.5 flex size-11 shrink-0 items-center justify-center rounded-2xl text-[#2F4234] transition-colors hover:bg-[#EAEFE8] active:scale-95 cursor-pointer"
                >
                  <Icon name="back" size={20} />
                </button>
              )}
              <div className="min-w-0">
                {eyebrow && (
                  <p className="truncate text-[11px] font-bold tracking-[.12em] text-[#3B6A4C] uppercase">
                    {eyebrow}
                  </p>
                )}
                <h1 className="break-words text-[22px] sm:text-[26px] leading-tight font-bold tracking-[-.03em] text-[#142318]">
                  {title}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenCompanion}
              aria-label={t("shell.openCompanion")}
              title={t("shell.openCompanion")}
              className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[#D4E2D6] bg-[#EDF5EE] text-[#1E5C3D] shadow-2xs transition-colors hover:bg-[#E1EFE3] active:scale-95 cursor-pointer"
            >
              <Icon name="spark" size={18} />
            </button>
          </div>
        </header>
        <div className="px-4 sm:px-5 pb-8 pt-4 sm:pt-5">{children}</div>
      </div>
    </main>
  )
}
