/**
 * Warm, organic SVG visual compositions for EMD.
 * Features earthy curves, sprouting leaves, craft tools, and discovery sparkles.
 */
export function WelcomeIllustration({
  className = "",
}: {
  className?: string
}) {
  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 340 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[320px] drop-shadow-sm select-none"
      >
        {/* Soft background organic blob / sun */}
        <ellipse cx="170" cy="115" rx="140" ry="85" fill="#EBF3E8" />
        <circle cx="250" cy="55" r="32" fill="#F9F2DC" />

        {/* Winding exploration road / hillside */}
        <path
          d="M30 180C70 145 130 155 170 140C220 120 270 145 310 175"
          stroke="#C5DECA"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Terracotta / clay pot or reused container */}
        <path d="M130 135L138 185H176L184 135H130Z" fill="#D68652" />
        <rect x="126" y="130" width="62" height="8" rx="4" fill="#BF703E" />
        {/* Pot shadow and details */}
        <path
          d="M142 148C152 153 162 153 172 148"
          stroke="#F1AE82"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Sprouting plant out of the container */}
        <path
          d="M157 132C157 100 154 80 145 52"
          stroke="#2E704A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Left leaf */}
        <path
          d="M154 105C135 100 125 115 130 125C140 128 152 118 154 105Z"
          fill="#6EB581"
        />
        {/* Right leaf */}
        <path
          d="M155 88C175 78 185 92 180 102C170 108 158 98 155 88Z"
          fill="#44975F"
        />
        {/* Top budding leaf */}
        <path
          d="M145 52C140 38 155 35 160 45C158 55 150 56 145 52Z"
          fill="#85CD96"
        />

        {/* Handcrafted tool / pencil / craft ruler */}
        <g transform="translate(195, 120) rotate(15)">
          <rect x="0" y="0" width="12" height="60" rx="3" fill="#E8B85A" />
          <polygon points="0,60 12,60 6,75" fill="#D99B35" />
          <polygon points="4,70 8,70 6,75" fill="#2E3A32" />
        </g>

        {/* Left craft scissors / folding scrap card */}
        <g transform="translate(75, 130) rotate(-12)">
          <rect
            x="0"
            y="0"
            width="46"
            height="52"
            rx="10"
            fill="#FFFFFF"
            stroke="#DFE7DE"
            strokeWidth="2"
          />
          <line
            x1="10"
            y1="16"
            x2="36"
            y2="16"
            stroke="#B8D0BE"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="10"
            y1="26"
            x2="28"
            y2="26"
            stroke="#D3E2D7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="23" cy="38" r="4" fill="#E28456" />
        </g>

        {/* Discovery spark bursts */}
        <path
          d="M260 40L262 48L270 50L262 52L260 60L258 52L250 50L258 48L260 40Z"
          fill="#E59934"
        />
        <path
          d="M85 70L86.5 76L93 78L86.5 80L85 86L83.5 80L77 78L83.5 76L85 70Z"
          fill="#5CA976"
        />
        <circle cx="225" cy="75" r="3.5" fill="#E59934" />
        <circle cx="108" cy="100" r="3" fill="#6EB581" />
        <circle cx="285" cy="95" r="2.5" fill="#B8D6C0" />
      </svg>
    </div>
  )
}
