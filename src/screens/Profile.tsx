import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { ChoiceButton } from "@/components/ui/ChoiceButton"
import { OptionGroup } from "@/components/ui/OptionGroup"
import { Icon } from "@/components/ui/Icon"
import { InterestVisual } from "@/components/ui/InterestVisual"
import {
  broadInterestCategories,
  everydayAbilityExamples,
  circumstanceOptions,
  getDisplayInterestName,
  getDisplayAbilityName,
} from "@/data/ideas"
import { useTranslation } from "@/services/i18n"

export function ProfileScreen() {
  const navigate = useNavigate()
  const { t, isHindi } = useTranslation()
  const {
    profile,
    updateProfile,
    selectedInterests,
    setSelectedInterests,
    selectedAbilities,
    setSelectedAbilities,
    toggleItem,
    situation,
    updateSituation,
    toggleSituationResource,
    language,
    setLanguage,
    accessibility,
    setAccessibility,
    privacy,
    setPrivacy,
    resetAllData,
  } = useAppState()

  return (
    <MainShell title={t("profile.title")} eyebrow={t("profile.eyebrow")}>
      {/* User Information Card */}
      <section className="rounded-[26px] border border-[#DEE7DD] bg-white p-5 shadow-[0_3px_14px_rgba(25,45,30,0.03)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-[#E6F1E8] text-[#246B49] shadow-xs">
              <Icon name="user" size={24} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider text-[#2E5E40] uppercase">
                {t("profile.yourProfile")}
              </p>
              <h2 className="break-words text-xl font-bold text-[#142318] leading-tight">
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
            onClick={() =>
              navigate("/onboarding/basics", { state: { from: "/profile" } })
            }
            className="shrink-0 rounded-xl border border-[#D5E1D3] bg-[#F7FAF6] px-3 py-1.5 text-xs font-bold text-[#246B49] transition hover:bg-[#EBF2EA] cursor-pointer"
          >
            {t("profile.edit")}
          </button>
        </div>

      </section>

      {/* Interests Section */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[#18261D]">
              {t("profile.whatEnjoy")}
            </h3>
            <p className="text-xs text-[#6F8073]">
              Interests & curiosities ({selectedInterests.length} selected)
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate("/setup/about", { state: { from: "/profile" } })
            }
            className="shrink-0 rounded-xl bg-[#EDF5EE] px-3 py-1.5 text-xs font-bold text-[#246B49] hover:bg-[#E0EFE2] cursor-pointer"
          >
            {t("profile.editAll")}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {broadInterestCategories.slice(0, 6).map((interest) => {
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

        {selectedInterests.filter(
          (i) => !broadInterestCategories.slice(0, 6).includes(i),
        ).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#EDF2EB] pt-3">
            {selectedInterests
              .filter((i) => !broadInterestCategories.slice(0, 6).includes(i))
              .map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1E5] py-1 pl-3 pr-1.5 text-xs font-semibold text-[#205739]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedInterests((cur) =>
                        cur.filter((x) => x !== item),
                      )
                    }
                    aria-label={`Remove ${item}`}
                    className="flex size-4.5 items-center justify-center rounded-full bg-white/70 text-[#205739] hover:bg-white cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}
      </section>

      {/* Abilities Section (Strictly separate from interests) */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[#18261D]">
              {t("profile.whatCanDo")}
            </h3>
            <p className="text-xs text-[#6F8073]">
              Existing abilities ({selectedAbilities.length} selected)
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate("/setup/about", { state: { from: "/profile" } })
            }
            className="shrink-0 rounded-xl bg-[#EDF5EE] px-3 py-1.5 text-xs font-bold text-[#246B49] hover:bg-[#E0EFE2] cursor-pointer"
          >
            {t("profile.editAll")}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {everydayAbilityExamples.slice(0, 6).map((ability) => {
            const isSelected = selectedAbilities.includes(ability)
            return (
              <ChoiceButton
                key={ability}
                selected={isSelected}
                icon={<InterestVisual name={ability} selected={isSelected} />}
                onClick={() =>
                  toggleItem(ability, selectedAbilities, setSelectedAbilities)
                }
              >
                {getDisplayAbilityName(ability)}
              </ChoiceButton>
            )
          })}
        </div>

        {selectedAbilities.filter(
          (a) => !everydayAbilityExamples.slice(0, 6).includes(a),
        ).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#EDF2EB] pt-3">
            {selectedAbilities
              .filter((a) => !everydayAbilityExamples.slice(0, 6).includes(a))
              .map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1E5] py-1 pl-3 pr-1.5 text-xs font-semibold text-[#205739]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedAbilities((cur) =>
                        cur.filter((x) => x !== item),
                      )
                    }
                    aria-label={`Remove ${item}`}
                    className="flex size-4.5 items-center justify-center rounded-full bg-white/70 text-[#205739] hover:bg-white cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}
      </section>

      {/* Personal Circumstances */}
      <section className="mt-5 space-y-3.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-bold text-[#18261D]">
            {t("profile.circumstances")}
          </h3>
          <button
            type="button"
            onClick={() =>
              navigate("/setup/circumstances", { state: { from: "/profile" } })
            }
            className="text-xs font-bold text-[#246B49] hover:underline cursor-pointer"
          >
            {t("profile.editAll")}
          </button>
        </div>
        <OptionGroup
          label="Available time"
          icon={<Icon name="clock" size={17} />}
          options={circumstanceOptions.time}
          value={situation.time}
          onChange={(value) => updateSituation("time", value)}
        />
        <OptionGroup
          label="Budget"
          icon={<Icon name="wallet" size={17} />}
          options={circumstanceOptions.budget}
          value={situation.budget}
          onChange={(value) => updateSituation("budget", value)}
        />
        <OptionGroup
          label="Device access"
          icon={<Icon name="sliders" size={17} />}
          options={circumstanceOptions.devices}
          value={situation.devices || ""}
          onChange={(value) => updateSituation("devices", value)}
        />
        <OptionGroup
          label="Internet"
          icon={<Icon name="globe" size={17} />}
          options={circumstanceOptions.internet}
          value={situation.internet}
          onChange={(value) => updateSituation("internet", value)}
        />

        <div className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#18261D]">
            <Icon name="folder" size={17} />
            <span>Resources available</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {circumstanceOptions.resources.map((res) => {
              const selected = Boolean(situation.resources?.includes(res))
              return (
                <button
                  key={res}
                  type="button"
                  onClick={() => toggleSituationResource(res)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? "border-[#246B49] bg-[#E6F2E9] text-[#1D5739]"
                      : "border-[#DCE4DA] bg-[#FAFCF9] text-[#435548] hover:bg-[#EFF5EE]"
                  }`}
                >
                  {res}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Language Preference (Instant English / Hindi switch) */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-[#18261D]">
          <Icon name="globe" size={17} />
          <span>{t("profile.languageLabel")}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { value: "English", label: "English" },
            { value: "Hindi", label: "हिन्दी (Hindi)" },
          ].map((opt) => {
            const active =
              opt.value === "Hindi" ? isHindi : !isHindi
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setLanguage(opt.value)
                  updateProfile({ language: opt.value })
                }}
                className={`min-h-11 rounded-xl border px-3 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-[#246B49] bg-[#E6F2E9] text-[#1C5538] shadow-2xs"
                    : "border-[#DCE4DA] bg-[#FAFCF9] text-[#435548] hover:bg-[#EFF5EE]"
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Accessibility & Privacy Toggles */}
      <section className="mt-5 rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-[#18261D]">
          <Icon name="sliders" size={17} />
          <span>{t("profile.deviceSettings")}</span>
        </div>

        <div className="mt-2.5 divide-y divide-[#EDF2EB] text-xs">
          {[
            ["largerText", t("profile.largerText")],
            ["reducedMotion", t("profile.reducedMotion")],
            ["simpleLanguage", t("profile.simpleLanguage")],
          ].map(([key, label]) => (
            <label
              key={key}
              className="flex min-h-11 items-center justify-between py-2 text-[#2A3B2F] cursor-pointer"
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
          <div className="pt-2">
            <label className="flex min-h-11 items-center justify-between py-1 text-[#2A3B2F] cursor-pointer">
              <span className="font-semibold">
                {t("profile.saveOnDevice")}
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
            <div className="mt-2 rounded-xl bg-[#F6FAF5] p-3 text-[11px] leading-relaxed text-[#425748]">
              <p className="font-bold text-[#1F4A31]">
                {t("profile.privacyTitle")}
              </p>
              <p className="mt-1">{t("profile.privacyBody")}</p>
            </div>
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
          <span>{t("profile.reset")}</span>
        </span>
      </button>
    </MainShell>
  )
}
