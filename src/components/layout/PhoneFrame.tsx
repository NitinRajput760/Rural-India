import type { ReactNode } from "react"
import { useLocation } from "react-router-dom"
import { BottomNav, shouldShowBottomNav } from "@/components/layout/BottomNav"
import { CompanionLauncher } from "@/components/assistant/CompanionLauncher"

export function PhoneFrame({ children }: { children: ReactNode }) {
  const location = useLocation()
  const showNav = shouldShowBottomNav(location.pathname)

  return (
    <div className="phone-presentation-wrapper min-h-screen w-full bg-[#FAF7F0] sm:bg-[#EAE6DF] sm:flex sm:items-center sm:justify-center sm:p-6 sm:antialiased overflow-x-hidden">
      {/* 
        Refined Mobile Frame Container
        - On desktop: mobile-sized container (max-w-[430px], fixed height 880px / 94vh, rounded corners, subtle border & shadow)
        - On mobile (<sm): full viewport, native scrolling, no desktop borders
      */}
      <div className="phone-device-container relative mx-auto flex h-dvh max-h-dvh w-full flex-col overflow-hidden bg-[#FAF7F0] text-[#16231A] shadow-none sm:h-[880px] sm:max-h-[94vh] sm:max-w-[430px] sm:rounded-[42px] sm:border-[6px] sm:border-[#202E25]/12 sm:shadow-[0_25px_60px_-15px_rgba(20,35,25,0.22),0_0_0_1px_rgba(0,0,0,0.06)]">
        {/* Subtle speaker pill indicator on desktop only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-50 hidden h-1.5 w-24 -translate-x-1/2 rounded-full bg-[#1C2820]/15 sm:block"
        />

        {/* Dedicated Single Scroll Viewport for Page Content */}
        <div
          id="app-scroll-viewport"
          className="relative flex-1 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>

        {/* Floating Companion Action Button (FAB) & Overlays */}
        <CompanionLauncher hasBottomNav={showNav} />

        {/* Permanently Fixed Bottom Navigation */}
        {showNav && <BottomNav />}
      </div>
    </div>
  )
}
