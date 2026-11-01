import type { ReactNode } from "react"
import { Icon } from "@/components/ui/Icon"

export function ChoiceButton({
  selected,
  children,
  onClick,
  icon,
}: {
  selected: boolean
  children: ReactNode
  onClick: () => void
  icon?: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`group relative flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm font-semibold transition-all duration-150 active:scale-[.985] ${
        selected
          ? "border-[#246B49] bg-[#E9F3EB] text-[#16432A] shadow-[0_3px_12px_rgba(36,107,73,0.1)]"
          : "border-[#DFE4DD] bg-white text-[#2C3B30] shadow-[0_2px_6px_rgba(0,0,0,0.015)] hover:border-[#CAD4CA] hover:bg-[#FAFCFA]"
      }`}
    >
      <span className="flex items-center gap-2.5 min-w-0">
        {icon}
        <span className="truncate leading-snug">{children}</span>
      </span>

      <span
        className={`flex size-5 shrink-0 items-center justify-center rounded-full transition-all ${
          selected
            ? "bg-[#246B49] text-white"
            : "border border-[#D4DCD2] bg-[#F8FAF7] text-transparent group-hover:border-[#B7C5B5]"
        }`}
        aria-hidden="true"
      >
        <Icon name="check" size={13} />
      </span>
    </button>
  )
}
