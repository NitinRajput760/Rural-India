import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"
import type { Idea } from "@/types"

export function SavedScreen() {
  const navigate = useNavigate()
  const {
    savedIdeaIds,
    toggleSavedIdea,
    openIdea,
    savedPlan,
    setSavedPlan,
    simplified,
    plan,
    selectedIdea,
  } = useAppState()
  const [savedTab, setSavedTab] = useState<"ideas" | "plans">("ideas")

  const savedIdeas = ideas.filter((idea) => savedIdeaIds.includes(idea.id))

  const handleOpenIdea = (idea: Idea) => {
    openIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  return (
    <MainShell title="Saved" eyebrow="Stored on this device">
      <div className="grid grid-cols-2 rounded-2xl bg-[#EBEFEA] p-1 text-xs font-bold">
        {(["ideas", "plans"] as const).map((tab) => (
          <button
            type="button"
            key={tab}
            onClick={() => setSavedTab(tab)}
            className={`min-h-10 rounded-xl capitalize transition-colors ${
              savedTab === tab
                ? "bg-white text-[#1E5238] shadow-xs"
                : "text-[#586B5D] hover:text-[#182B1E]"
            }`}
          >
            Saved {tab}
          </button>
        ))}
      </div>

      {savedTab === "ideas" ? (
        <div className="mt-5 space-y-3">
          {savedIdeas.length ? (
            savedIdeas.map((idea) => (
              <article
                key={idea.id}
                className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#EBF2EA] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#2F6443] uppercase">
                    {idea.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSavedIdea(idea.id)}
                    aria-label={`Remove ${idea.title} from saved`}
                    className="flex size-8 items-center justify-center rounded-xl bg-[#F4F6F3] text-[#718274] hover:bg-[#EAEFE8]"
                  >
                    <Icon name="bookmark" size={16} />
                  </button>
                </div>

                <h2 className="mt-1.5 text-base font-bold text-[#142318]">
                  {idea.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#516356]">
                  {idea.description}
                </p>

                <div className="mt-3.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenIdea(idea)}
                    className="flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-xs transition hover:bg-[#1C5439]"
                  >
                    <span>Open activity</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-7 text-center">
              <div className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-[#F0F5EE] text-[#4F6855]">
                <Icon name="bookmark" size={20} />
              </div>
              <p className="mt-2 text-sm font-bold text-[#18261D]">
                No saved ideas yet
              </p>
              <p className="mt-0.5 text-xs text-[#5E7163]">
                Bookmark any activity from Discover to revisit it here.
              </p>
              <button
                type="button"
                onClick={() => navigate("/discover")}
                className="mt-3.5 rounded-xl bg-[#246B49] px-4 py-2 text-xs font-bold text-white shadow-xs"
              >
                Discover activities
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {savedPlan ? (
            <article className="rounded-[24px] border border-[#E3ECE1] bg-white p-5 shadow-[0_2px_10px_rgba(25,45,30,0.02)]">
              <span className="rounded-full bg-[#EBF2EA] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#2F6443] uppercase">
                {simplified ? "2-step plan" : "Original plan"}
              </span>
              <h2 className="mt-2 text-base font-bold text-[#142318]">
                {selectedIdea.title}
              </h2>
              <div className="mt-3 space-y-2">
                {plan.map((step, index) => (
                  <div key={index} className="flex gap-2.5 text-xs">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EAF2E8] font-bold text-[#246B49]">
                      {index + 1}
                    </span>
                    <span className="text-[#415346]">{step.title}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => navigate(`/journey/5/${selectedIdea.id}`)}
                  className="min-h-10 flex-1 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-xs"
                >
                  Edit in Make Plan
                </button>
                <button
                  type="button"
                  onClick={() => setSavedPlan(false)}
                  className="min-h-10 rounded-xl border border-[#DFE5DD] px-3 text-xs font-bold text-[#8C3E32]"
                >
                  Clear
                </button>
              </div>
            </article>
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-7 text-center">
              <p className="text-sm font-bold text-[#18261D]">
                No saved custom plans
              </p>
              <p className="mt-0.5 text-xs text-[#5E7163]">
                Save a plan in Make Plan to review it offline anytime.
              </p>
            </div>
          )}
        </div>
      )}
    </MainShell>
  )
}
