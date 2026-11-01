interface EMDLogoProps {
  size?: number
  showText?: boolean
  className?: string
}

/**
 * Official EMD vector logo combining a sprouting seed,
 * an exploratory winding pathway, and a bright spark of discovery.
 */
export function EMDLogo({
  size = 44,
  showText = false,
  className = "",
}: EMDLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="relative flex items-center justify-center rounded-2xl bg-[#226442] shadow-[0_4px_14px_rgba(34,100,66,0.22)] transition-transform hover:scale-105"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-3/4"
        >
          {/* Gentle discovery arc / path */}
          <path
            d="M10 38C14 26 24 22 36 24"
            stroke="#A3D4B3"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Sprouting seed body */}
          <path
            d="M19 36C18 30 22 24 27 20C29 25 28 32 23 37C21.5 38 19.5 37.5 19 36Z"
            fill="#F6E8B1"
          />
          {/* Sprouting leaf */}
          <path
            d="M26.5 20.5C31 16 38 18 39 24C34 25.5 28.5 24 26.5 20.5Z"
            fill="#79C58F"
          />
          {/* Discovery spark */}
          <path
            d="M34 10L35.2 13.8L39 15L35.2 16.2L34 20L32.8 16.2L29 15L32.8 13.8L34 10Z"
            fill="#FFFFFF"
          />
          {/* Small spark dot */}
          <circle cx="15" cy="17" r="2" fill="#F6E8B1" />
        </svg>
      </div>

      {showText && (
        <div>
          <span className="block text-[15px] font-bold tracking-tight text-[#142218] leading-tight">
            Explore, Make & Discover
          </span>
          <span className="block text-[11px] font-semibold tracking-wider text-[#497A5B] uppercase">
            Start with what you have
          </span>
        </div>
      )}
    </div>
  )
}
