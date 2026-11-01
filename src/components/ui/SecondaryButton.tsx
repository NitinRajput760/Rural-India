import type { ReactNode } from "react"

export function SecondaryButton({
  children,
  onClick,
}: {
  children: ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-13 w-full rounded-2xl border border-[#C9D8CE] bg-white px-5 py-3 font-semibold text-[#24523C] transition hover:bg-[#F4F8F5] active:scale-[.99]"
    >
      {children}
    </button>
  )
}
