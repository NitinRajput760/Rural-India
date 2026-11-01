import type { ReactNode } from "react"
import { Icon } from "@/components/ui/Icon"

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
  return (
    <main className="min-h-full bg-[#FAF7F0] text-[#16231A]">
      <div className="mx-auto w-full max-w-[430px] bg-[#FAF7F0] pb-28">
        {/* Sticky Warm Header */}
        <header className="sticky top-0 z-20 border-b border-[#E7ECE4] bg-[#FAF7F0]/95 px-5 pb-3.5 pt-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="-ml-2 flex size-11 items-center justify-center rounded-2xl text-[#2F4234] transition-colors hover:bg-[#EAEFE8] active:scale-95 cursor-pointer"
            >
              <Icon name="back" size={20} />
            </button>
            <span className="rounded-full bg-[#EBF2EA] px-3 py-1 text-[11px] font-bold tracking-wider text-[#2F6443] uppercase">
              Step {step} of {maxSteps}
            </span>
            <div className="size-11" />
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
        <div className="px-5 pb-10 pt-6">
          {eyebrow && (
            <p className="mb-1.5 text-xs font-bold tracking-[.14em] text-[#477558] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[26px] leading-[1.2] font-bold tracking-tight text-[#142318]">
            {title}
          </h1>
          {children}
        </div>
      </div>
    </main>
  )
}
