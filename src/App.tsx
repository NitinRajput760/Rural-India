import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AppProvider, useAppState } from "@/context/AppContext"
import { ScrollToTop } from "@/components/ScrollToTop"
import { PhoneFrame } from "@/components/layout/PhoneFrame"

// Primary Screens
import { WelcomeScreen } from "@/screens/Welcome"
import { HomeScreen } from "@/screens/Home"
import { DiscoverScreen } from "@/screens/Discover"
import { AIExploreScreen } from "@/screens/AIExplore"
import { CompanionScreen } from "@/screens/Companion"
import { SavedScreen } from "@/screens/Saved"
import { ProfileScreen } from "@/screens/Profile"
import { MyProjectsScreen } from "@/screens/MyProjects"
import { ScreenDirectory } from "@/screens/ScreenDirectory"

// Onboarding & Setup Screens
import { BasicInfoScreen } from "@/screens/onboarding/BasicInfo"
import { ProfileReviewScreen } from "@/screens/onboarding/ProfileReview"
import { AboutYouSetupScreen } from "@/screens/setup/AboutYouSetup"
import { CircumstancesSetupScreen } from "@/screens/setup/CircumstancesSetup"

// Guided Journey Screens
import { InterestsAbilitiesScreen } from "@/screens/journey/InterestsAbilities"
import { MySituationScreen } from "@/screens/journey/MySituation"
import { DiscoverCombinationsScreen } from "@/screens/journey/DiscoverCombinations"
import { ExploreIdeaScreen } from "@/screens/journey/ExploreIdea"
import { MakePlanScreen } from "@/screens/journey/MakePlan"
import { TryItScreen } from "@/screens/journey/TryIt"
import { ReflectScreen } from "@/screens/journey/Reflect"

function RootRedirect() {
  const { profile } = useAppState()
  const entered =
    typeof window !== "undefined" &&
    window.localStorage.getItem("emd-entered") === "true"

  if (profile.hasCompletedOnboarding || entered) {
    return <Navigate to="/home" replace />
  }
  return <Navigate to="/welcome" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ScrollToTop />
        <PhoneFrame>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/explore" element={<DiscoverScreen />} />
            <Route path="/discover" element={<DiscoverScreen />} />
            <Route path="/companion" element={<CompanionScreen />} />
            <Route path="/ai" element={<AIExploreScreen />} />
            <Route
              path="/saved"
              element={<MyProjectsScreen defaultTab="saved" />}
            />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/projects" element={<MyProjectsScreen />} />

            {/* Onboarding & Setup Flow (2-screen simplified flow + backward-compatible aliases) */}
            <Route path="/onboarding/basics" element={<BasicInfoScreen />} />
            <Route
              path="/onboarding/review"
              element={<ProfileReviewScreen />}
            />
            <Route path="/setup/about" element={<AboutYouSetupScreen />} />
            <Route path="/setup/interests" element={<AboutYouSetupScreen />} />
            <Route path="/setup/abilities" element={<AboutYouSetupScreen />} />
            <Route
              path="/setup/circumstances"
              element={<CircumstancesSetupScreen />}
            />

            {/* Guided Journey (Steps 1 to 7) */}
            <Route path="/journey/1" element={<AboutYouSetupScreen />} />
            <Route path="/journey/2" element={<CircumstancesSetupScreen />} />
            <Route path="/journey/3" element={<DiscoverCombinationsScreen />} />
            <Route path="/journey/4" element={<ExploreIdeaScreen />} />
            <Route path="/journey/4/:ideaId" element={<ExploreIdeaScreen />} />
            <Route path="/journey/5" element={<MakePlanScreen />} />
            <Route path="/journey/5/:ideaId" element={<MakePlanScreen />} />
            <Route path="/journey/6" element={<TryItScreen />} />
            <Route path="/journey/6/:ideaId" element={<TryItScreen />} />
            <Route path="/journey/7" element={<ReflectScreen />} />
            <Route path="/journey/7/:ideaId" element={<ReflectScreen />} />

            {/* Developer Directory */}
            <Route path="/dev/directory" element={<ScreenDirectory />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PhoneFrame>
      </AppProvider>
    </BrowserRouter>
  )
}
