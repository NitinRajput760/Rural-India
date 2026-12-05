import { useEffect, useState, type ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { BottomNav, shouldShowBottomNav } from "@/components/layout/BottomNav"
import { useAppState } from "@/context/AppContext"
import { CameraCaptureModal } from "@/components/camera/CameraCaptureModal"
import { useTranslation } from "@/services/i18n"

export function PhoneFrame({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const showNav = shouldShowBottomNav(location.pathname)
  const { t } = useTranslation()
  const {
    isAssistantOpen,
    closeAssistant,
    isCameraHelpOpen,
    closeCameraHelp,
    cameraHelpContext,
    stagePhotoHelp,
  } = useAppState()

  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true,
  )
  const [justReconnected, setJustReconnected] = useState(false)

  useEffect(() => {
    const handleOffline = () => {
      setIsOnline(false)
      setJustReconnected(false)
    }
    const handleOnline = () => {
      setIsOnline(true)
      setJustReconnected(true)
      const timer = setTimeout(() => setJustReconnected(false), 3500)
      return () => clearTimeout(timer)
    }
    window.addEventListener("offline", handleOffline)
    window.addEventListener("online", handleOnline)
    return () => {
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("online", handleOnline)
    }
  }, [])

  // Redirect any legacy openAssistant() calls to the dedicated Companion screen
  useEffect(() => {
    if (isAssistantOpen) {
      const fromPath =
        location.pathname === "/companion" || location.pathname === "/ai"
          ? "/home"
          : location.pathname
      try {
        sessionStorage.setItem("emd-companion-from", fromPath)
      } catch {
        // Ignore storage errors
      }
      closeAssistant()
      if (location.pathname !== "/companion" && location.pathname !== "/ai") {
        navigate("/companion", { state: { from: fromPath } })
      }
    }
  }, [isAssistantOpen, closeAssistant, location.pathname, navigate])

  return (
    <div className="phone-presentation-wrapper min-h-screen w-full bg-[#FAF7F0] sm:bg-[#EAE6DF] sm:flex sm:items-center sm:justify-center sm:p-6 sm:antialiased overflow-x-hidden">
      {/* 
        Refined Mobile Frame Container
        - On desktop: mobile-sized container (max-w-[430px], fixed height 880px / 94vh, rounded corners, subtle border & shadow)
        - On mobile (<sm): full viewport, native scrolling, no desktop borders
      */}
      <div className="phone-device-container relative mx-auto flex h-dvh max-h-dvh w-full flex-col overflow-hidden bg-[#FAF7F0] text-[#16231A] shadow-none sm:h-[880px] sm:max-h-[94vh] sm:max-w-[430px] sm:rounded-[42px] sm:border-[6px] sm:border-[#202E25]/12 sm:shadow-[0_25px_60px_-15px_rgba(20,35,25,0.22),0_0_0_1px_rgba(0,0,0,0.06)]">
        {/* Subtle speaker pill indicator on desktop only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-1/2 z-50 hidden h-1.5 w-24 -translate-x-1/2 rounded-full bg-[#1C2820]/15 sm:block"
        />

        {/* Live Offline / Reconnected Banner */}
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="z-30 border-b border-[#E5CFA3] bg-[#FFF6E5] px-4 py-2 text-[11px] font-semibold text-[#6E4912]"
          >
            {t("net.offlineBanner")}
          </div>
        )}
        {isOnline && justReconnected && (
          <div
            role="status"
            aria-live="polite"
            className="z-30 border-b border-[#BCE0C5] bg-[#E8F5EB] px-4 py-2 text-[11px] font-semibold text-[#1E5C38]"
          >
            {t("net.reconnectedBanner")}
          </div>
        )}

        {/* Dedicated Single Scroll Viewport for Page Content */}
        <div
          id="app-scroll-viewport"
          className="relative flex-1 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>

        {/* Permanently Fixed Bottom Navigation */}
        {showNav && <BottomNav />}

        {/* Global Camera Capture Modal (when triggered via context) */}
        <CameraCaptureModal
          isOpen={isCameraHelpOpen}
          onClose={closeCameraHelp}
          onConfirm={(attachment) => {
            const fromPath = location.pathname
            try {
              sessionStorage.setItem("emd-companion-from", fromPath)
            } catch {
              // Ignore storage errors
            }
            stagePhotoHelp(attachment, cameraHelpContext || undefined)
            navigate("/companion", { state: { from: fromPath } })
          }}
          activityTitle={cameraHelpContext?.activityTitle}
          stepTitle={cameraHelpContext?.stepTitle}
        />
      </div>
    </div>
  )
}
