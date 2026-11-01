import type { ReactNode } from "react"
import { Icon } from "@/components/ui/Icon"
import { BottomNav } from "@/components/layout/BottomNav"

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
  return (
    <main className="min-h-dvh bg-[#FAF7F0] text-[#16231A]">
      <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-[#FAF7F0] pb-28">
        <header className="sticky top-0 z-20 border-b border-[#E7ECE4] bg-[#FAF7F0]/95 px-5 pb-3.5 pt-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Go back"
                className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-2xl text-[#2F4234] transition-colors hover:bg-[#EAEFE8] active:scale-95"
              >
                <Icon name="back" size={20} />
              </button>
            )}
            <div>
              {eyebrow && (
                <p className="text-[11px] font-bold tracking-[.13em] text-[#477558] uppercase">
                  {eyebrow}
                </p>
              )}
              <h1 className="text-[26px] leading-tight font-bold tracking-[-.03em] text-[#142318]">
                {title}
              </h1>
            </div>
          </div>
        </header>
        <div className="px-5 pb-8 pt-5">{children}</div>
      </div>
      <BottomNav />
    </main>
  )
}
