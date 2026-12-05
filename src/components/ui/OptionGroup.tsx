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
    <fieldset className="w-full min-w-0 rounded-[22px] border border-[#E4ECE2] bg-white/80 p-4 shadow-[0_2px_10px_rgba(30,50,35,0.02)]">
      <legend className="flex items-center gap-2 px-1 text-[15px] font-bold text-[#19271F]">
        {icon}
        <span>{label}</span>
      </legend>
      <div className="mt-2.5 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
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
