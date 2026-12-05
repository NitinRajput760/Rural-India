import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { ChoiceButton } from "@/components/ui/ChoiceButton"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"

export const ageRanges = ["16–18", "19–21", "22–24"]

export const languages = [
  "English",
  "Hindi",
  "Bengali",
  "Marathi",
  "Telugu",
  "Tamil",
  "Gujarati",
  "Urdu",
  "Kannada",
  "Odia",
  "Malayalam",
  "Punjabi",
]

export function BasicInfoScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const isEditingFromProfile =
    (location.state as { from?: string } | null)?.from === "/profile"
  const { profile, updateProfile, language, setLanguage } = useAppState()

  const [name, setName] = useState(profile.name || "")
  const [age, setAge] = useState(profile.age || "")
  const [ageError, setAgeError] = useState("")
  const [selectedLang, setSelectedLang] = useState(
    profile.language || language || "English",
  )

  const validateAge = (val: string): {
    valid: boolean
    error?: string
    numericAge?: number
  } => {
    const trimmed = val.trim()
    if (!trimmed) {
      return { valid: false, error: "Please enter your age (e.g. 18)." }
    }
    // Reject non-numeric characters, signs, decimals
    if (!/^\d+$/.test(trimmed)) {
      return {
        valid: false,
        error: "Please enter a valid whole number for your age.",
      }
    }
    const num = parseInt(trimmed, 10)
    if (isNaN(num)) {
      return { valid: false, error: "Please enter a valid age." }
    }
    if (num < 13) {
      return {
        valid: false,
        error: "EMD is designed for youth aged 13 and above.",
      }
    }
    if (num > 40) {
      return { valid: false, error: "Please enter an age between 13 and 40." }
    }
    return { valid: true, numericAge: num }
  }

  const handleContinue = () => {
    const trimmedAge = age.trim()
    let derivedRange = profile.ageRange || ""
    let validatedAge = profile.age || ""

    if (trimmedAge) {
      const check = validateAge(trimmedAge)
      if (!check.valid) {
        setAgeError(check.error || "Invalid age")
        return
      }
      const num = check.numericAge!
      validatedAge = num.toString()
      if (num <= 18) derivedRange = "16–18"
      else if (num <= 21) derivedRange = "19–21"
      else if (num <= 24) derivedRange = "22–24"
      else derivedRange = "25+"
    }

    updateProfile({
      name: name.trim(),
      age: validatedAge,
      ageRange: derivedRange,
      language: selectedLang,
    })
    setLanguage(selectedLang)
    navigate(isEditingFromProfile ? "/profile" : "/setup/about")
  }

  const handleSkip = () => {
    updateProfile({
      name: name.trim(),
    })
    navigate(isEditingFromProfile ? "/profile" : "/setup/about")
  }

  const handleQuickAge = (range: string) => {
    setAgeError("")
    if (range === "16–18") setAge("18")
    else if (range === "19–21") setAge("20")
    else if (range === "22–24") setAge("23")
  }

  return (
    <ScreenShell
      step={1}
      maxSteps={1}
      eyebrow="Profile details"
      title="Personal information"
      onBack={() =>
        navigate(
          isEditingFromProfile || profile.hasCompletedOnboarding
            ? "/profile"
            : "/welcome",
        )
      }
    >
      <p className="mt-2 text-sm leading-relaxed text-[#516356]">
        Helps tailor practical suggestions. All questions are optional.
      </p>

      <div className="mt-5 space-y-4">
        {/* Preferred Name */}
        <section className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
          <label
            htmlFor="user-name"
            className="block text-sm font-bold text-[#18261D]"
          >
            Preferred name
          </label>
          <input
            id="user-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Pooja, Raju..."
            maxLength={30}
            className="field mt-2 text-sm"
          />
        </section>

        {/* Age Group with Numeric Input & Quick Chips */}
        <section className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
          <label
            htmlFor="user-age"
            className="block text-sm font-bold text-[#18261D]"
          >
            Your age
          </label>
          <div className="mt-2 flex items-center gap-3">
            <input
              id="user-age"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={age}
              onChange={(e) => {
                setAge(e.target.value)
                if (ageError) setAgeError("")
              }}
              placeholder="e.g. 18"
              maxLength={2}
              className={`field w-28 text-center text-base font-bold ${
                ageError
                  ? "border-[#C84D4D] bg-[#FFF8F8] text-[#9A2222] ring-1 ring-[#C84D4D]/30"
                  : ""
              }`}
            />
            <span className="text-xs text-[#6F8073]">Targeted for 16–24</span>
          </div>

          {ageError && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#A82828]">
              <span>⚠️</span> {ageError}
            </p>
          )}

          <div className="mt-3 border-t border-[#EDF2EB] pt-2.5">
            <span className="text-[11px] font-semibold text-[#5A6E60]">
              Or choose age bracket:
            </span>
            <div className="mt-1.5 flex gap-2">
              {ageRanges.map((range) => (
                <button
                  type="button"
                  key={range}
                  onClick={() => handleQuickAge(range)}
                  className="rounded-xl border border-[#DDE7DC] bg-[#F7FAF7] px-3 py-1.5 text-xs font-bold text-[#2A5E3E] transition hover:bg-[#EAF2E9]"
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Preferred Language */}
        <section className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs">
          <label
            htmlFor="onboarding-lang"
            className="flex items-center gap-2 text-sm font-bold text-[#18261D]"
          >
            <Icon name="globe" size={17} />
            <span>Preferred language</span>
          </label>
          <select
            id="onboarding-lang"
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="field mt-2 text-sm font-medium"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </section>
      </div>

      {/* Reassurance pill */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#EAF2E8] px-3.5 py-2 text-xs text-[#2F6443]">
        <Icon name="lock" size={15} />
        <span className="font-semibold">
          Private & saved on this device. No account required.
        </span>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleContinue}>
          {isEditingFromProfile ? "Save & return to Profile" : "Continue"}{" "}
          <Icon name="arrow" size={17} />
        </PrimaryButton>
        {!isEditingFromProfile && (
          <SecondaryButton onClick={handleSkip}>Skip for now</SecondaryButton>
        )}
      </div>
    </ScreenShell>
  )
}
