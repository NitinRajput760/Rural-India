import type { ReactNode } from "react"

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone-presentation-wrapper min-h-screen w-full bg-[#FAF7F0] sm:bg-[#EAE6DF] sm:flex sm:items-center sm:justify-center sm:p-6 sm:antialiased overflow-x-hidden">
      {/* 
        Refined Mobile Frame Container
        - On desktop: mobile-sized container (max-w-[420px], fixed height 880px / 94vh, rounded corners, subtle border & shadow)
        - On mobile (<sm): full viewport, native scrolling, no borders, no desktop background
        - transform: translateZ(0) establishes a CSS containing block for position: fixed modals/drawers
      */}
      <div className="phone-device-container relative mx-auto flex h-full min-h-dvh w-full flex-col overflow-hidden bg-[#FAF7F0] text-[#16231A] shadow-none sm:h-[880px] sm:max-h-[94vh] sm:max-w-[420px] sm:rounded-[42px] sm:border-[6px] sm:border-[#202E25]/12 sm:shadow-[0_25px_60px_-15px_rgba(20,35,25,0.22),0_0_0_1px_rgba(0,0,0,0.06)] [transform:translateZ(0)]">
        {/* Subtle speaker pill indicator on desktop only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-50 hidden h-1.5 w-24 -translate-x-1/2 rounded-full bg-[#1C2820]/15 sm:block"
        />

        {/* Application Viewport */}
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>
      </div>
    </div>
  )
}

