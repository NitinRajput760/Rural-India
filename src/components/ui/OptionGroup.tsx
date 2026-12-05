import type { ReactNode } from "react"
import { ChoiceButton } from "@/components/ui/ChoiceButton"

export function OptionGroup({
  label,
  options,
  value,
  onChange,
  icon,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  icon?: ReactNode
}) {
  return (
    <fieldset className="w-full min-w-0 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
      <legend className="sr-only">{label}</legend>
      <div
        className="flex min-w-0 items-center gap-2 text-sm font-bold text-[#18261D]"
        aria-hidden="true"
      >
        <span className="shrink-0">{icon}</span>
        <span className="min-w-0 break-words leading-snug">{label}</span>
      </div>
      <div className="mt-3 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
        {options.map((option) => (
          <ChoiceButton
            key={option}
            selected={value === option}
            onClick={() => onChange(option)}
          >
            {option}
          </ChoiceButton>
        ))}
      </div>
    </fieldset>
  )
}
