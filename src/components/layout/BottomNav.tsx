import { NavLink } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import type { MainDestination, IconName } from "@/types"

const items: {
  id: MainDestination
  to: string
  label: string
  icon: IconName
}[] = [
  { id: "home", to: "/home", label: "Home", icon: "home" },
  { id: "discover", to: "/discover", label: "Discover", icon: "search" },
  { id: "ai", to: "/ai", label: "ASK", icon: "camera" },
  { id: "saved", to: "/saved", label: "Saved", icon: "bookmark" },
  { id: "profile", to: "/profile", label: "Profile", icon: "user" },
]

export function shouldShowBottomNav(pathname: string): boolean {
  if (pathname === "/" || pathname === "/welcome") return false
  if (pathname.startsWith("/onboarding")) return false
  if (pathname.startsWith("/journey")) return false
  return true
}

export function BottomNav() {
  const { openCameraHelp } = useAppState()

  return (
    <nav
      aria-label="Main navigation"
      className="absolute inset-x-0 bottom-0 z-40 w-full border-t border-[#E5EBE2] bg-[#FAF7F0]/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_20px_rgba(25,45,30,0.06)] backdrop-blur-md"
    >
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          // Special behavior for the main center ASK button: opens camera directly
          if (item.id === "ai") {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openCameraHelp()}
                aria-label="ASK: Capture photo for Companion help"
                className="flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-bold text-[#1C5538] transition-all hover:bg-[#EEF4ED] active:scale-95 cursor-pointer"
              >
                <div className="flex size-7 items-center justify-center rounded-xl bg-[#246B49] text-white shadow-[0_2px_8px_rgba(36,107,73,0.3)]">
                  <Icon name="camera" size={16} />
                </div>
                <span>ASK</span>
              </button>
            )
          }

          return (
            <NavLink
              key={item.id}
              to={item.to}
              className={({ isActive }) =>
                `flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-[#E6F1E8] text-[#206341] shadow-xs"
                    : "text-[#627367] hover:bg-[#EEF4ED] hover:text-[#213226]"
                }`
              }
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
