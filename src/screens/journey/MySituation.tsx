import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { ScreenShell } from "@/components/layout/ScreenShell"
import { OptionGroup } from "@/components/ui/OptionGroup"
import { PrimaryButton } from "@/components/ui/PrimaryButton"
import { SecondaryButton } from "@/components/ui/SecondaryButton"
import { Icon } from "@/components/ui/Icon"

export function MySituationScreen() {
  const navigate = useNavigate()
  const { situation, updateSituation, updateProfile } = useAppState()

  const handleContinue = () => {
    updateProfile({ onboardingStep: 4 })
    navigate("/onboarding/review")
  }

  const handleSkip = () => {
    updateProfile({ onboardingStep: 4 })
    navigate("/onboarding/review")
  }

  return (
    <ScreenShell
      step={3}
      maxSteps={4}
      eyebrow="Step 3 of 4"
      title="Situation & tools"
      onBack={() => navigate("/journey/1")}
    >
      <p className="mt-2 text-sm leading-relaxed text-[#516356]">
        Helps match practical activities to what you have right now.
      </p>

      <div className="mt-5 space-y-3.5">
        {/* Time */}
        <OptionGroup
          label="Available time"
          icon={<Icon name="clock" size={17} />}
          options={["15–30 min", "About 1 hour", "A few hours", "Not sure"]}
          value={situation.time}
          onChange={(value) => updateSituation("time", value)}
        />

        {/* Materials / Tools */}
        <OptionGroup
          label="Materials & tools on hand"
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

        {/* Internet */}
        <OptionGroup
          label="Internet connection"
          icon={<Icon name="globe" size={17} />}
          options={[
            "No internet",
            "Sometimes works",
            "Usually works",
            "Not sure",
          ]}
          value={situation.internet}
          onChange={(value) => updateSituation("internet", value)}
        />

        {/* Place */}
        <OptionGroup
          label="Where you can practise"
          icon={<Icon name="pin" size={17} />}
          options={[
            "At home",
            "At school",
            "Nearby community",
            "Somewhere else",
          ]}
          value={situation.place}
          onChange={(value) => updateSituation("place", value)}
        />

        {/* Support */}
        <OptionGroup
          label="People who can help"
          icon={<Icon name="user" size={17} />}
          options={[
            "Family member",
            "Friend or teacher",
            "Someone nearby",
            "No one right now",
          ]}
          value={situation.help}
          onChange={(value) => updateSituation("help", value)}
        />
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 space-y-2">
        <PrimaryButton onClick={handleContinue}>
          Review profile <Icon name="arrow" size={17} />
        </PrimaryButton>
        <SecondaryButton onClick={handleSkip}>
          Skip for now
        </SecondaryButton>
      </div>
    </ScreenShell>
  )
}
