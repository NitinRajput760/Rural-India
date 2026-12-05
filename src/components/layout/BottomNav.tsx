import { NavLink, useLocation } from "react-router-dom"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"
import type { MainDestination, IconName } from "@/types"

const items: {
  id: MainDestination
  to: string
  labelKey: string
  icon: IconName
  matchPaths?: string[]
}[] = [
  { id: "home", to: "/home", labelKey: "nav.home", icon: "home" },
  {
    id: "explore",
    to: "/explore",
    labelKey: "nav.explore",
    icon: "search",
    matchPaths: ["/explore", "/discover"],
  },
  {
    id: "projects",
    to: "/projects",
    labelKey: "nav.projects",
    icon: "folder",
    matchPaths: ["/projects", "/saved"],
  },
  { id: "profile", to: "/profile", labelKey: "nav.profile", icon: "user" },
]

export function shouldShowBottomNav(pathname: string): boolean {
  if (pathname === "/" || pathname === "/welcome") return false
  if (pathname.startsWith("/onboarding")) return false
  if (pathname.startsWith("/setup")) return false
  if (pathname.startsWith("/journey")) return false
  if (pathname === "/companion" || pathname === "/ai") return false
  return true
}

export function BottomNav() {
  const location = useLocation()
  const { t } = useTranslation()

  return (
    <nav
      aria-label="Main navigation"
      className="absolute inset-x-0 bottom-0 z-40 w-full border-t border-[#E5EBE2] bg-[#FAF7F0]/95 px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_20px_rgba(25,45,30,0.06)] backdrop-blur-md"
    >
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => {
          const isMatched =
            item.matchPaths?.some((p) => location.pathname.startsWith(p)) ??
            false

          return (
            <NavLink
              key={item.id}
              to={item.to}
              className={({ isActive }) =>
                `flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold transition-all duration-150 ${
                  isActive || isMatched
                    ? "bg-[#E6F1E8] text-[#1C5538] shadow-xs"
                    : "text-[#536458] hover:bg-[#EEF4ED] hover:text-[#213226]"
                }`
              }
            >
              <Icon name={item.icon} size={20} />
              <span className="truncate max-w-full">{t(item.labelKey)}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
