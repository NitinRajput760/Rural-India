import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { ChoiceButton } from "@/components/ui/ChoiceButton"
import { OptionGroup } from "@/components/ui/OptionGroup"
import { Icon } from "@/components/ui/Icon"
import { InterestVisual } from "@/components/ui/InterestVisual"
import {
  interests,
  abilities,
  getDisplayInterestName,
  getDisplayAbilityName,
} from "@/data/ideas"
import { languages } from "@/screens/onboarding/BasicInfo"

export function ProfileScreen() {
  const navigate = useNavigate()
  const {
    profile,
    selectedInterests,
    setSelectedInterests,
    selectedAbilities,
    setSelectedAbilities,
    toggleItem,
    situation,
    updateSituation,
    language,
    setLanguage,
    accessibility,
    setAccessibility,
    privacy,
    setPrivacy,
    resetAllData,
  } = useAppState()

  return (
    <MainShell title="Profile" eyebrow="Preferences on this device">
      {/* User Information Card */}
      <section className="rounded-[26px] border border-[#DEE7DD] bg-white p-5 shadow-[0_3px_14px_rgba(25,45,30,0.03)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex size-13 items-center justify-center rounded-2xl bg-[#E6F1E8] text-[#246B49] shadow-xs">
              <Icon name="user" size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#356B48] uppercase">
                Your Profile
              </p>
              <h2 className="text-xl font-bold text-[#142318] leading-tight">
                {profile.name ? profile.name : "Explorer"}
              </h2>
              <p className="text-xs text-[#687C6F]">
                {profile.ageRange
                  ? `Age ${profile.ageRange}`
                  : "Age not specified"}{" "}
                • {profile.language || language}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/onboarding/basics")}
            className="rounded-xl border border-[#D5E1D3] bg-[#F7FAF6] px-3 py-1.5 text-xs font-bold text-[#246B49] transition hover:bg-[#EBF2EA]"
          >
            Edit
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/onboarding/review")}
          className="mt-4 flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#EDF5ED] px-3 text-xs font-bold text-[#205C3D] transition hover:bg-[#E1EFE1]"
        >
          <span>View onboarding summary</span>
          <Icon name="arrow" size={14} />
        </button>
      </section>

      {/* Interests Section */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#18261D]">Your interests</h3>
          <span className="text-xs font-semibold text-[#4F7A5F]">
            {selectedInterests.length} selected
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[#6F8073]">
          Tap to add or remove interests.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {interests.slice(0, 8).map((interest) => {
            const isSelected = selectedInterests.includes(interest)
            return (
              <ChoiceButton
                key={interest}
                selected={isSelected}
                icon={<InterestVisual name={interest} selected={isSelected} />}
                onClick={() =>
                  toggleItem(interest, selectedInterests, setSelectedInterests)
                }
              >
                {getDisplayInterestName(interest)}
              </ChoiceButton>
            )
          })}
        </div>
      </section>

      {/* Abilities Section */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#18261D]">
            Everyday skills
          </h3>
          <span className="text-xs font-semibold text-[#4F7A5F]">
            {selectedAbilities.length} selected
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[#6F8073]">
          Skills and strengths you feel comfortable using.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {abilities.map((ability) => (
            <ChoiceButton
              key={ability}
              selected={selectedAbilities.includes(ability)}
              onClick={() =>
                toggleItem(ability, selectedAbilities, setSelectedAbilities)
              }
            >
              {getDisplayAbilityName(ability)}
            </ChoiceButton>
          ))}
        </div>
      </section>

      {/* Situation Preferences */}
      <section className="mt-5 space-y-3.5">
        <OptionGroup
          label="Time preference"
          icon={<Icon name="clock" size={17} />}
          options={["15–30 min", "About 1 hour", "A few hours", "Not sure"]}
          value={situation.time}
          onChange={(value) => updateSituation("time", value)}
        />
        <OptionGroup
          label="Available materials"
          icon={<Icon name="folder" size={17} />}
          options={[
            "Basic home items",
            "Paper & stationery",
            "Some tools",
            "None available",
          ]}
          value={situation.tools}
          onChange={(value) => updateSituation("tools", value)}
        />
      </section>

      {/* Language Preference */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <label
          htmlFor="language"
          className="flex items-center gap-2 text-sm font-bold text-[#18261D]"
        >
          <Icon name="globe" size={17} />
          <span>Language preference</span>
        </label>
        <select
          id="language"
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          className="field mt-2.5 text-sm font-medium"
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </section>

      {/* Accessibility & Privacy Toggles */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-[#18261D]">
          <Icon name="sliders" size={17} />
          <span>Device Settings</span>
        </div>

        <div className="mt-2.5 divide-y divide-[#EDF2EB] text-xs">
          {[
            ["largerText", "Larger text"],
            ["reducedMotion", "Reduce motion"],
            ["simpleLanguage", "Prefer simple language"],
          ].map(([key, label]) => (
            <label
              key={key}
              className="flex min-h-11 items-center justify-between py-2 text-[#35483B]"
            >
              <span className="font-semibold">{label}</span>
              <input
                type="checkbox"
                checked={accessibility[(key as keyof typeof accessibility)]}
                onChange={(event) =>
                  setAccessibility((current) => ({
                    ...current,
                    [key]: event.target.checked,
                  }))
                }
                className="size-4.5 rounded accent-[#246B49]"
              />
            </label>
          ))}
          <div>
            <label className="flex min-h-11 items-center justify-between py-2 text-[#35483B]">
              <span className="font-semibold">
                Save progress on this device
              </span>
              <input
                type="checkbox"
                checked={privacy.saveOnDevice}
                onChange={(event) =>
                  setPrivacy((current) => ({
                    ...current,
                    saveOnDevice: event.target.checked,
                  }))
                }
                className="size-4.5 rounded accent-[#246B49]"
              />
            </label>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#708275]">
              Your profile, interests, and project steps are saved only in this
              browser's local storage. No cloud account is required. Note:
              Clearing browser history or browsing in private mode will reset
              local progress.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation to Projects */}
      <button
        type="button"
        onClick={() => navigate("/projects")}
        className="mt-6 flex min-h-12 w-full items-center justify-between rounded-2xl border border-[#D5E1D3] bg-white px-4 text-xs font-bold text-[#245C3D] shadow-xs transition hover:bg-[#F6FAF5]"
      >
        <span className="flex items-center gap-2.5">
          <Icon name="folder" size={17} />
          <span>Go to My Projects</span>
        </span>
        <Icon name="arrow" size={16} />
      </button>

      {/* Data Reset Button */}
      <button
        type="button"
        onClick={() => {
          if (
            window.confirm(
              "Reset all saved preferences and progress on this device?",
            )
          ) {
            resetAllData()
          }
        }}
        className="mt-3 min-h-11 w-full rounded-2xl border border-[#E8DAD7] bg-[#FCF8F7] px-4 text-xs font-bold text-[#963C2E] transition hover:bg-[#F8EFEF]"
      >
        <span className="flex items-center justify-center gap-1.5">
          <Icon name="trash" size={15} />
          <span>Reset progress on this device</span>
        </span>
      </button>
    </MainShell>
  )
}
