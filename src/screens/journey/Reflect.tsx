import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { OptionGroup } from "@/components/ui/OptionGroup"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"
import { ideas } from "@/data/ideas"

const quickReactions = [
  "🔥 Loved building it",
  "💡 Surprising result",
  "🛠️ Made my own changes",
  "⏳ Took longer than expected",
  "🤝 Tried with family/friends",
]

export function ReflectScreen() {
  const { ideaId } = useParams<{ ideaId: string }>()
  const navigate = useNavigate()
  const {
    reflections,
    updateReflection,
    selectedIdea,
    openIdea,
    getIdea,
  } = useAppState()

  const currentIdea = (ideaId ? getIdea(ideaId) : undefined) || selectedIdea

  const handleToggleReaction = (reaction: string) => {
    const currentEnjoyed = reflections.enjoyed || ""
    if (currentEnjoyed.includes(reaction)) {
      // Remove
      const updated = currentEnjoyed
        .split(", ")
        .filter((r) => r !== reaction)
        .join(", ")
      updateReflection("enjoyed", updated)
    } else {
      // Append
      const updated = currentEnjoyed ? `${currentEnjoyed}, ${reaction}` : reaction
      updateReflection("enjoyed", updated)
    }
  }

  useEffect(() => {
    if (ideaId && ideaId !== selectedIdea.id) {
      const match = getIdea(ideaId)
      if (match) {
        openIdea(match, false)
      }
    }
  }, [ideaId, selectedIdea.id, openIdea, getIdea])

  const handleNextAction = () => {
    if (reflections.next === "Try something else") {
      navigate("/journey/3")
    } else if (reflections.next === "Change the activity") {
      navigate(`/journey/4/${currentIdea.id}`)
    } else if (reflections.next === "Continue this activity") {
      navigate(`/journey/5/${currentIdea.id}`)
    } else {
      navigate("/home")
    }
  }

  return (
    <ScreenShell
      step={7}
      eyebrow="Notice what happened"
      title="Reflect & what’s next"
      onBack={() => navigate(`/journey/6/${currentIdea.id}`)}
    >
      <p className="mt-3 leading-6 text-[#5D685F]">
        There is no score here. Your own observations can help shape what you
        try next.
      </p>
      {/* Quick Reaction Chips */}
      <section className="mt-6 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <h3 className="text-sm font-bold text-[#18261D]">
          Quick impressions
        </h3>
        <p className="mt-0.5 text-xs text-[#6F8073]">
          Tap any that match how it went:
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {quickReactions.map((reaction) => {
            const isSelected = (reflections.enjoyed || "").includes(reaction)
            return (
              <button
                type="button"
                key={reaction}
                onClick={() => handleToggleReaction(reaction)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? "bg-[#246B49] text-white shadow-xs"
                    : "border border-[#DCE4DA] bg-[#F7FAF7] text-[#345B41] hover:bg-[#EBF3EB]"
                }`}
              >
                {reaction}
              </button>
            )
          })}
        </div>
      </section>

      <div className="mt-6 space-y-5">
        <h3 className="text-sm font-bold text-[#18261D]">
          (Optional) In your own words
        </h3>
        {[
          [
            "enjoyed",
            "What did you enjoy most?",
            "e.g. assembling the parts, seeing it work...",
          ],
          [
            "difficult",
            "What was tricky or difficult?",
            "e.g. cutting straight, finding a container...",
          ],
        ].map(([key, label, placeholder]) => (
          <label key={key} className="block">
            <span className="text-xs font-bold text-[#445648]">{label}</span>
            <textarea
              rows={2}
              value={reflections[(key as keyof typeof reflections)]}
              onChange={(event) =>
                updateReflection(
                  key as keyof typeof reflections,
                  event.target.value,
                )
              }
              placeholder={placeholder}
              className="field mt-1.5 resize-none text-xs"
            />
          </label>
        ))}
        <OptionGroup
          label="What would you like to do now?"
          options={[
            "Continue this activity",
            "Change the activity",
            "Try something else",
            "Pause for now",
          ]}
          value={reflections.next}
          onChange={(value) => updateReflection("next", value)}
        />
      </div>
      <section className="mt-6 rounded-2xl bg-[#E8F1E7] p-4">
        <p className="text-[11px] font-bold tracking-wider text-[#4B785E] uppercase">
          Your reflection
        </p>
        <h2 className="mt-1.5 text-base font-bold text-[#142318]">{currentIdea.title}</h2>
        <dl className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
          <div>
            <dt className="font-bold text-[#1E2D23]">I enjoyed</dt>
            <dd className="mt-0.5 text-[#526057]">
              {reflections.enjoyed || "Add a note above when ready."}
            </dd>
          </div>
          <div>
            <dt className="font-bold text-[#1E2D23]">I found difficult</dt>
            <dd className="mt-0.5 text-[#526057]">
              {reflections.difficult || "Add a note above when ready."}
            </dd>
          </div>
          <div>
            <dt className="font-bold text-[#1E2D23]">Next, I want to</dt>
            <dd className="mt-0.5 text-[#526057]">
              {reflections.next.toLowerCase()}.
            </dd>
          </div>
        </dl>
      </section>
      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleNextAction}>
          Next action <Icon name="arrow" />
        </PrimaryButton>
        <SecondaryButton onClick={() => navigate("/home")}>
          Return Home
        </SecondaryButton>
      </div>
    </ScreenShell>
  )
}
