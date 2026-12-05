import type { ReactNode } from "react"

interface InterestVisualProps {
  name: string
  selected?: boolean
  className?: string
}

export function InterestVisual({
  name,
  selected = false,
  className = "",
}: InterestVisualProps) {
  const getIcon = (): ReactNode => {
    const key = name.toLowerCase()

    if (
      key.includes("sport") ||
      key.includes("cricket") ||
      key.includes("drill")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 0 0 18" />
          <path d="M12 7.5a4.5 4.5 0 0 1 0 9" />
          <path d="M3.5 9h17M3.5 15h17" />
        </svg>
      )
    }

    if (
      key.includes("music") ||
      key.includes("instrument") ||
      key.includes("guitar") ||
      key.includes("song") ||
      key.includes("audio")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4.5"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill="currentColor" fillOpacity="0.2" />
          <circle cx="18" cy="16" r="3" fill="currentColor" fillOpacity="0.2" />
        </svg>
      )
    }

    if (key.includes("sing") || key.includes("danc")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4.5"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      )
    }

    if (key.includes("game") || key.includes("gaming")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4.5"
        >
          <rect x="2" y="6" width="20" height="12" rx="4" />
          <path d="M6 12h4M8 10v4" />
          <circle cx="15.5" cy="11" r="1" fill="currentColor" />
          <circle cx="17.5" cy="13" r="1" fill="currentColor" />
        </svg>
      )
    }

    if (
      key.includes("tech") ||
      key.includes("digital") ||
      key.includes("code") ||
      key.includes("coding") ||
      key.includes("robot") ||
      /\bai\b/.test(key) ||
      key.includes("web")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <rect x="4" y="4" width="16" height="12" rx="2" />
          <path d="M2 18h20M12 16v4" />
        </svg>
      )
    }

    if (
      key.includes("repair") ||
      key.includes("tool") ||
      key.includes("fix") ||
      key.includes("hand")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="m14.7 6.3 3 3a1 1 0 0 0 1.4 0l2.6-2.6a1 1 0 0 0 0-1.4l-3-3a1 1 0 0 0-1.4 0l-2.6 2.6a1 1 0 0 0 0 1.4Z" />
          <path d="M14.7 6.3 4 17l3 3 10.7-10.7" />
          <path d="M7 14l3 3" />
        </svg>
      )
    }

    if (
      key.includes("draw") ||
      key.includes("design") ||
      key.includes("art") ||
      key.includes("paint")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 2.5 6 6 6h1.5a2.5 2.5 0 0 0 2.5-2.5c0-.7.3-1.4.9-1.9.6-.5 1.3-.6 2.1-.6H16c3.3 0 6-2.7 6-6 0-4-4-5-10-5Z" />
        </svg>
      )
    }

    if (
      key.includes("cook") ||
      key.includes("food") ||
      key.includes("tea")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M4 11h16a1 1 0 0 1 1 1v2a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6v-2a1 1 0 0 1 1-1Z" />
          <path d="M8 8V4M12 8V3M16 8V4" />
        </svg>
      )
    }

    if (
      key.includes("tech") ||
      key.includes("code") ||
      key.includes("coding") ||
      key.includes("robot") ||
      key.includes("ai") ||
      key.includes("web")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <rect x="4" y="4" width="16" height="12" rx="2" />
          <path d="M2 18h20M12 16v4" />
        </svg>
      )
    }

    if (
      key.includes("farm") ||
      key.includes("garden") ||
      key.includes("plant") ||
      key.includes("grow")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M12 22v-9" />
          <path
            d="M12 13C8 13 4 9 4 4c5 0 8 4 8 9Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path
            d="M12 13c4 0 8-3 8-7-4 0-7 3-8 7Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </svg>
      )
    }

    if (
      key.includes("help") ||
      key.includes("teach") ||
      key.includes("care") ||
      key.includes("people")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path
            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
            fill="currentColor"
            fillOpacity="0.15"
          />
        </svg>
      )
    }

    if (
      key.includes("make") ||
      key.includes("craft") ||
      key.includes("build") ||
      key.includes("wood")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="20" y1="4" x2="8.12" y2="15.88" />
          <line x1="14.47" y1="14.48" x2="20" y2="20" />
          <line x1="8.12" y1="8.12" x2="12" y2="12" />
        </svg>
      )
    }

    if (
      key.includes("photo") ||
      key.includes("camera") ||
      key.includes("video")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      )
    }

    if (
      key.includes("game") ||
      key.includes("gaming") ||
      key.includes("digital creativity")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <rect x="2" y="6" width="20" height="12" rx="4" />
          <path d="M6 12h4M8 10v4" />
          <circle cx="15.5" cy="11" r="1" fill="currentColor" />
          <circle cx="17.5" cy="13" r="1" fill="currentColor" />
        </svg>
      )
    }

    if (key.includes("business") || key.includes("entrepreneur")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M17 7h4v4" />
        </svg>
      )
    }

    if (
      key.includes("writ") ||
      key.includes("book") ||
      key.includes("story")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    }

    if (
      key.includes("communication") ||
      key.includes("explain") ||
      key.includes("speak")
    ) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    }

    if (key.includes("nature") || key.includes("outdoor")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    }

    if (key.includes("problem") || key.includes("logic") || key.includes("solv")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
      )
    }

    if (key.includes("organis") || key.includes("organiz")) {
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      )
    }

    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
        <path
          d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8.8-2.2Z"
          fill="currentColor"
          fillOpacity="0.2"
        />
      </svg>
    )
  }

  return (
    <span
      className={`flex size-7 shrink-0 items-center justify-center rounded-xl transition-colors ${
        selected
          ? "bg-[#226442] text-white shadow-xs"
          : "bg-[#EBF3EB] text-[#326947] group-hover:bg-[#E0ECE0]"
      } ${className}`}
    >
      {getIcon()}
    </span>
  )
}
