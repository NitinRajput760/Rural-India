import { useNavigate } from "react-router-dom"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"

export function ScreenDirectory() {
  const navigate = useNavigate()

  const directoryScreens = [
    { label: "Welcome", group: "Guided journey", path: "/welcome" },
    {
      label: "Onboarding: Basics",
      group: "Guided journey",
      path: "/onboarding/basics",
    },
    {
      label: "Interests & Abilities",
      group: "Guided journey",
      path: "/journey/1",
    },
    { label: "My Situation", group: "Guided journey", path: "/journey/2" },
    {
      label: "Onboarding: Review & Recommendations",
      group: "Guided journey",
      path: "/onboarding/review",
    },
    {
      label: "Discover Combinations",
      group: "Guided journey",
      path: "/journey/3",
    },
    {
      label: "Explore an Idea",
      group: "Guided journey",
      path: "/journey/4/container-garden",
    },
    {
      label: "Make My Plan",
      group: "Guided journey",
      path: "/journey/5/container-garden",
    },
    {
      label: "Try It",
      group: "Guided journey",
      path: "/journey/6/container-garden",
    },
    {
      label: "Reflect & What's Next",
      group: "Guided journey",
      path: "/journey/7/container-garden",
    },
    { label: "Home", group: "Main app", path: "/home" },
    { label: "Discover", group: "Main app", path: "/discover" },
    { label: "AI Explore", group: "Main app", path: "/ai" },
    { label: "Saved", group: "Main app", path: "/saved" },
    { label: "My Projects", group: "Main app", path: "/projects" },
    { label: "Profile", group: "Main app", path: "/profile" },
    { label: "Screen Directory", group: "Development", path: "/dev/directory" },
  ]

  return (
    <MainShell
      title="Screen Directory"
      eyebrow="Development review only"
      onBack={() => navigate("/profile")}
    >
      <div className="rounded-2xl bg-[#F1EEE4] p-4 text-sm leading-5 text-[#625C4E]">
        This directory is available only in development. It opens screens
        directly and does not replace normal app navigation.
      </div>
      <div className="mt-5 space-y-2">
        {directoryScreens.map((item, index) => (
          <button
            type="button"
            key={`${item.group}-${item.label}`}
            onClick={() => navigate(item.path)}
            className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-[#E0E4DE] bg-white px-4 text-left"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#EDF3EC] text-xs font-bold text-[#397655]">
              {index + 1}
            </span>
            <span>
              <span className="block font-semibold">{item.label}</span>
              <span className="block text-xs text-[#7A847D]">{item.group}</span>
            </span>
            <span className="ml-auto">
              <Icon name="arrow" size={18} />
            </span>
          </button>
        ))}
      </div>
    </MainShell>
  )
}
