import { MainShell } from "@/components/layout/MainShell"
import { CompanionDrawer } from "@/components/assistant/CompanionDrawer"

export function AIExploreScreen() {
  return (
    <MainShell title="Companion" eyebrow="Ask & discover">
      <div className="overflow-hidden rounded-2xl border border-[#D5DDD6] bg-white shadow-xs">
        <div className="h-[75dvh]">
          <CompanionDrawer isModal={false} />
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-[#738276]">
        You can also open Companion from any screen with the floating button.
      </p>
    </MainShell>
  )
}
