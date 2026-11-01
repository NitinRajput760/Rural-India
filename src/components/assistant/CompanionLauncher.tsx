import { useLocation } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { Icon } from "@/components/ui/Icon"
import { CompanionDrawer } from "./CompanionDrawer"
import { CameraCaptureModal } from "@/components/camera/CameraCaptureModal"

export function CompanionLauncher({
  hasBottomNav = true,
}: {
  hasBottomNav?: boolean
}) {
  const location = useLocation()
  let appState: ReturnType<typeof useAppState> | null = null

  try {
    appState = useAppState()
  } catch {
    return null
  }

  const {
    isAssistantOpen,
    openAssistant,
    closeAssistant,
    isCameraHelpOpen,
    closeCameraHelp,
    cameraHelpContext,
    stagePhotoHelp,
  } = appState

  // Do not show the floating launcher on the dedicated full-page AI screen or during initial welcome
  const isDedicatedAIScreen = location.pathname === "/ai"
  const isWelcomeScreen =
    location.pathname === "/welcome" || location.pathname === "/"

  return (
    <>
      {/* Floating Companion button (opens AI chat directly) */}
      {!isDedicatedAIScreen && !isWelcomeScreen && !isAssistantOpen && (
        <div
          className={`pointer-events-none absolute right-4 z-40 transition-all duration-200 ${
            hasBottomNav
              ? "bottom-[calc(max(0.6rem,env(safe-area-inset-bottom))+4.5rem)]"
              : "bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+1.25rem)]"
          }`}
        >
          <button
            type="button"
            onClick={openAssistant}
            aria-label="Open AI Companion chat"
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#30704E] bg-[#246B49] py-2.5 pr-4 pl-3.5 text-xs font-bold text-white shadow-[0_6px_20px_rgba(36,107,73,0.35)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="flex size-5 items-center justify-center rounded-full bg-white/20">
              <Icon name="spark" size={13} />
            </div>
            <span>Companion</span>
          </button>
        </div>
      )}

      {/* Slide-over Drawer & Backdrop when open */}
      {isAssistantOpen && (
        <>
          <div
            className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity"
            onClick={closeAssistant}
            aria-hidden="true"
          />
          <CompanionDrawer isModal={true} onClose={closeAssistant} />
        </>
      )}

      {/* Global Camera Capture Modal (triggered by ASK button) */}
      <CameraCaptureModal
        isOpen={isCameraHelpOpen}
        onClose={closeCameraHelp}
        onConfirm={(attachment) => {
          stagePhotoHelp(attachment, cameraHelpContext || undefined)
        }}
        activityTitle={cameraHelpContext?.activityTitle}
        stepTitle={cameraHelpContext?.stepTitle}
      />
    </>
  )
}
