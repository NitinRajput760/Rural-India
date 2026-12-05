import { useState, type ReactNode } from "react"
import { InterestVisual } from "@/components/ui/InterestVisual"
import { getActivityVisual } from "@/data/activityImages"
import type { Idea } from "@/types"

interface ActivityThumbnailProps {
  idea: Pick<Idea, "id" | "title" | "eyebrow">
  lang?: "en" | "hi"
  aspectClass?: string
  className?: string
  topLeftSlot?: ReactNode
  topRightSlot?: ReactNode
}

/**
 * Consistent image thumbnail with lazy loading, descriptive alt text,
 * and automatic CURIO-branded category fallback if an image fails or is absent.
 */
export function ActivityThumbnail({
  idea,
  lang = "en",
  aspectClass = "aspect-[16/10]",
  className = "",
  topLeftSlot,
  topRightSlot,
}: ActivityThumbnailProps) {
  const visual = getActivityVisual(idea, lang)
  const [hasError, setHasError] = useState(false)
  const showImage = Boolean(visual.src) && !hasError

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#E9F2E8] via-[#F4F2E9] to-[#F7ECE0] ${aspectClass} ${className}`}
    >
      {showImage ? (
        <img
          src={visual.src!}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center"
          role="img"
          aria-label={visual.alt}
        >
          <InterestVisual
            name={visual.fallbackCategory}
            className="size-10 rounded-2xl shadow-xs"
          />
          <span className="max-w-full truncate text-[11px] font-bold tracking-wide text-[#2D5E41] uppercase">
            {visual.fallbackCategory}
          </span>
        </div>
      )}

      {(topLeftSlot || topRightSlot) && (
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex min-w-0 flex-wrap items-center gap-1">
            {topLeftSlot}
          </div>
          <div className="pointer-events-auto shrink-0">{topRightSlot}</div>
        </div>
      )}
    </div>
  )
}

export type VisualCardVariant =
  | "discovery"
  | "recommendation"
  | "project"
  | "companion"

interface VisualCardProps {
  idea: Pick<Idea, "id" | "title" | "eyebrow">
  lang?: "en" | "hi"
  variant?: VisualCardVariant
  eyebrow?: string
  title: string
  description?: string
  aspectClass?: string
  topLeftSlot?: ReactNode
  topRightSlot?: ReactNode
  metaSlot?: ReactNode
  bodySlot?: ReactNode
  footerSlot?: ReactNode
  onClick?: () => void
  className?: string
}

/**
 * Unified CURIO visual card system used across Home, Explore, Projects, and Companion.
 */
export function VisualCard({
  idea,
  lang = "en",
  variant = "discovery",
  eyebrow,
  title,
  description,
  aspectClass,
  topLeftSlot,
  topRightSlot,
  metaSlot,
  bodySlot,
  footerSlot,
  onClick,
  className = "",
}: VisualCardProps) {
  const resolvedAspect =
    aspectClass ||
    (variant === "companion"
      ? "aspect-[16/9]"
      : variant === "discovery"
        ? "aspect-[4/3]"
        : "aspect-[16/10]")

  const isCompact = variant === "discovery" || variant === "companion"

  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E3ECE1] bg-white shadow-xs transition-all duration-150 hover:border-[#C5D8C6] hover:shadow-sm ${className}`}
    >
      <ActivityThumbnail
        idea={idea}
        lang={lang}
        aspectClass={resolvedAspect}
        topLeftSlot={topLeftSlot}
        topRightSlot={topRightSlot}
      />

      <div
        className={`flex min-w-0 flex-1 flex-col ${isCompact ? "p-3" : "p-4"}`}
      >
        {eyebrow && (
          <span className="inline-block max-w-full self-start rounded-full bg-[#EBF2EA] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#2F6443] uppercase">
            {eyebrow}
          </span>
        )}

        {onClick ? (
          <button
            type="button"
            onClick={onClick}
            className="mt-1.5 min-w-0 text-left cursor-pointer focus-visible:outline-none"
          >
            <h3
              className={`min-w-0 break-words font-bold leading-snug text-[#142318] group-hover:text-[#246B49] transition-colors ${
                isCompact ? "text-sm" : "text-base"
              }`}
            >
              {title}
            </h3>
          </button>
        ) : (
          <h3
            className={`mt-1.5 min-w-0 break-words font-bold leading-snug text-[#142318] ${
              isCompact ? "text-sm" : "text-base"
            }`}
          >
            {title}
          </h3>
        )}

        {description && (
          <p className="mt-1.5 line-clamp-2 min-w-0 break-words text-xs leading-relaxed text-[#516356]">
            {description}
          </p>
        )}

        {metaSlot && (
          <div className={`min-w-0 ${!footerSlot ? "mt-auto pt-2" : "mt-2"}`}>
            {metaSlot}
          </div>
        )}
        {bodySlot && <div className="mt-2.5 min-w-0">{bodySlot}</div>}
        {footerSlot && <div className="mt-auto pt-3 min-w-0">{footerSlot}</div>}
      </div>
    </article>
  )
}
