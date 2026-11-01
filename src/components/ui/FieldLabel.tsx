import type { ReactNode } from "react"

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-lg leading-snug font-bold text-[#243129]">
      {children}
    </h2>
  )
}
