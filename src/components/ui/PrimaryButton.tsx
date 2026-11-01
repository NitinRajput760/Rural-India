import type { ReactNode } from "react"

export function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#246B49] px-5 py-3.5 font-semibold text-white shadow-[0_4px_12px_rgba(36,107,73,.18)] transition hover:bg-[#1e5d3f] active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-45"
    >
      {children}
    </button>
  )
}
