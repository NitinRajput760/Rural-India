import { useLocation, useNavigate } from "react-router-dom"
import { CompanionDrawer } from "@/components/assistant/CompanionDrawer"

export function CompanionScreen() {
  const navigate = useNavigate()
  const location = useLocation()

  const stateFrom = (location.state as { from?: string } | null)?.from
  let savedFrom: string | null = null
  try {
    savedFrom = sessionStorage.getItem("emd-companion-from")
  } catch {
    // Ignore storage errors
  }

  const returnPath =
    stateFrom && stateFrom !== "/companion" && stateFrom !== "/ai"
      ? stateFrom
      : savedFrom && savedFrom !== "/companion" && savedFrom !== "/ai"
        ? savedFrom
        : "/home"

  const handleBack = () => {
    if (window.history.length > 1 && stateFrom) {
      navigate(-1)
    } else {
      navigate(returnPath, { replace: true })
    }
  }

  return (
    <div className="h-full w-full bg-[#FBFAF5]">
      <CompanionDrawer
        isModal={false}
        onBack={handleBack}
        contextPath={returnPath}
      />
    </div>
  )
}
