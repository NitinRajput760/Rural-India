import { Icon } from "@/components/ui/Icon"
import type { IconName } from "@/types"

export function InfoRow({
  icon,
  label,
}: {
  icon: IconName
  label: string
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-[#526057]">
      <span className="text-[#4B785E]">
        <Icon name={icon} size={17} />
      </span>
      {label}
    </div>
  )
}
