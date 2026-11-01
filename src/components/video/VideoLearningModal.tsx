import { useEffect } from "react"
import type { ActivityVideo } from "@/types"
import { Icon } from "@/components/ui/Icon"

interface VideoLearningModalProps {
  video: ActivityVideo | null
  activityTitle: string
  stepIndex?: number
  onClose: () => void
  onAskCompanion: (video: ActivityVideo) => void
}

export function VideoLearningModal({
  video,
  activityTitle,
  stepIndex,
  onClose,
  onAskCompanion,
}: VideoLearningModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  if (!video) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E6EFE8] px-4 py-3 bg-[#F8FAF8]">
          <div className="min-w-0 flex-1 pr-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#246B49]">
              {activityTitle}{" "}
              {stepIndex !== undefined
                ? `• Step ${stepIndex + 1}`
                : "• Demonstration"}
            </span>
            <h3
              id="video-modal-title"
              className="truncate text-xs font-bold text-[#14261B]"
            >
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex size-8 shrink-0 items-center justify-center rounded-xl text-[#576A5D] hover:bg-[#E7EFEA]"
          >
            ✕
          </button>
        </div>

        {/* Video Player (Responsive aspect-video with youtube-nocookie) */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`${video.embedUrl}${
              video.embedUrl.includes("?") ? "&" : "?"
            }autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Learning Notice & Context Controls */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {/* Pedagogical disclaimer */}
          <div className="rounded-xl border border-[#CDE1D2] bg-[#F3F9F5] p-3 text-[11px] text-[#294B34] leading-relaxed">
            <span className="font-bold text-[#1E5737]">
              Hands-on learning:{" "}
            </span>
            <span>
              Watching this demonstration helps you see the physical technique.
              To master the skill, return to the activity and test it with real
              materials!
            </span>
          </div>

          {video.safetyNote && (
            <div className="rounded-xl border border-[#F2DEB6] bg-[#FFFBF3] p-2.5 text-[11px] text-[#7A5016]">
              <span className="font-bold">⚠️ Safety check: </span>
              <span>{video.safetyNote}</span>
            </div>
          )}

          {/* Quick Companion Help */}
          <div className="flex items-center justify-between rounded-xl bg-[#F4F6F4] p-3">
            <div className="text-xs">
              <p className="font-bold text-[#1A2E20]">
                Confused by something in the video?
              </p>
              <p className="text-[11px] text-[#55695B]">
                Ask Companion to clarify tools or actions
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose()
                onAskCompanion(video)
              }}
              className="flex items-center gap-1.5 rounded-xl bg-[#246B49] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#1A5237]"
            >
              <Icon name="spark" size={13} />
              <span>Ask Companion</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-[#E8EEE9] bg-[#FAFCFA] p-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-[#246B49] py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#194E34]"
          >
            Done Watching • Back to Step Instructions
          </button>
        </div>
      </div>
    </div>
  )
}
