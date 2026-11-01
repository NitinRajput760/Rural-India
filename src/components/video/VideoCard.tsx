import { useState } from "react"
import type { ActivityVideo, UserSituation } from "@/types"
import { Icon } from "@/components/ui/Icon"
import { isLowBandwidth } from "@/services/videoService"

interface VideoCardProps {
  video: ActivityVideo
  situation?: UserSituation
  onWatch: (video: ActivityVideo) => void
  onAskCompanion?: (video: ActivityVideo) => void
}

export function VideoCard({
  video,
  situation,
  onWatch,
  onAskCompanion,
}: VideoCardProps) {
  const [imageError, setImageError] = useState(false)
  const lowData = isLowBandwidth(situation)

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D5E1D7] bg-white shadow-xs transition-all hover:border-[#246B49]/40 hover:shadow-sm">
      {/* Video Thumbnail & Duration Bar */}
      <div className="relative aspect-video w-full bg-[#1A2E20] overflow-hidden">
        {!imageError ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#213526] text-white/70">
            <Icon name="search" size={28} />
          </div>
        )}

        {/* Play Overlay Button */}
        <button
          type="button"
          onClick={() => onWatch(video)}
          aria-label={`Watch ${video.title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/40 group"
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-white/95 text-[#246B49] shadow-lg transition-transform group-hover:scale-110">
            <span className="ml-0.5 text-lg font-bold">▶</span>
          </div>
        </button>

        {/* Source Badge & Duration */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
            {video.source}
          </span>
          <span className="rounded-md bg-[#246B49]/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
            {video.language}
          </span>
        </div>

        {video.duration && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            ⏱ {video.duration}
          </span>
        )}
      </div>

      {/* Video Information */}
      <div className="p-3.5">
        <h4 className="text-xs font-bold leading-snug text-[#16271D] line-clamp-2">
          {video.title}
        </h4>

        {video.channelTitle && (
          <p className="mt-1 text-[11px] font-medium text-[#536858]">
            Channel: {video.channelTitle}
          </p>
        )}

        {/* Why it is relevant */}
        <div className="mt-2 rounded-xl bg-[#F4F9F5] p-2 text-[11px] text-[#2D4935] leading-relaxed">
          <span className="font-bold text-[#1E5634]">Why it helps: </span>
          <span>{video.relevanceReason}</span>
        </div>

        {/* Safety Callout */}
        {video.safetyNote && (
          <div className="mt-2 rounded-xl border border-[#F2DEB6] bg-[#FFFBF3] p-2 text-[10px] text-[#7A5016]">
            <span className="font-bold">⚠️ Safety note: </span>
            <span>{video.safetyNote}</span>
          </div>
        )}

        {/* Low-Bandwidth Notice */}
        {lowData && (
          <div className="mt-2 flex items-center gap-1 text-[10px] text-[#74887A]">
            <Icon name="clock" size={11} />
            <span>
              Low-bandwidth profile detected. Stream quality will adapt.
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onWatch(video)}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#246B49] py-2 text-xs font-bold text-white transition-colors hover:bg-[#1A5338]"
          >
            <span>Watch Demonstration</span>
            <span className="text-xs">▶</span>
          </button>

          {onAskCompanion && (
            <button
              type="button"
              onClick={() => onAskCompanion(video)}
              className="flex items-center gap-1 rounded-xl border border-[#D5E1D7] bg-white px-3 py-2 text-xs font-semibold text-[#30533C] hover:bg-[#F3F7F4]"
              title="Ask Companion about this video"
            >
              <Icon name="spark" size={13} />
              <span>Ask</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
