export default function ElectricBoltBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#060B17]"
    >
      <svg
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Ambient Atmospheric Illumination */}
          <radialGradient id="ambient-glow" cx="52%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.34" />
            <stop offset="32%" stopColor="#176BFF" stopOpacity="0.26" />
            <stop offset="68%" stopColor="#0B2A6B" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#040812" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="core-bloom" cx="50%" cy="48%" r="30%">
            <stop offset="0%" stopColor="#E6FBFF" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#00D4FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#176BFF" stopOpacity="0" />
          </radialGradient>

          {/* 3D Crystalline Facet Gradients */}
          <linearGradient id="facet-royal-dark" x1="250" y1="70" x2="540" y2="730" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D2B7A" />
            <stop offset="45%" stopColor="#081C54" />
            <stop offset="100%" stopColor="#040D2E" />
          </linearGradient>

          <linearGradient id="facet-electric" x1="280" y1="80" x2="520" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="35%" stopColor="#176BFF" />
            <stop offset="75%" stopColor="#0E44B8" />
            <stop offset="100%" stopColor="#07216B" />
          </linearGradient>

          <linearGradient id="facet-cyan-bright" x1="330" y1="70" x2="490" y2="620" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0FDFF" />
            <stop offset="28%" stopColor="#5CE6FF" />
            <stop offset="68%" stopColor="#1E88FF" />
            <stop offset="100%" stopColor="#0E48C2" />
          </linearGradient>

          <linearGradient id="facet-glass-highlight" x1="340" y1="90" x2="450" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="35%" stopColor="#A5F3FC" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#176BFF" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="bevel-edge" x1="240" y1="70" x2="560" y2="730" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#22D3EE" />
            <stop offset="65%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>

          <linearGradient id="vein-glow" x1="395" y1="95" x2="415" y2="710" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="neon-aura" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" result="blur1" />
            <feGaussianBlur stdDeviation="5" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="arc-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="spark-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Atmospheric Illumination */}
        <circle cx="410" cy="400" r="390" fill="url(#ambient-glow)" />
        <circle cx="410" cy="390" r="220" fill="url(#core-bloom)" />

        {/* Subtle Energy Rings */}
        <circle
          cx="410"
          cy="400"
          r="250"
          stroke="#176BFF"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="410"
          cy="400"
          r="315"
          stroke="#22D3EE"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="2 14"
        />

        {/* Outer Atmospheric Bolt Silhouette Glow */}
        <g filter="url(#neon-aura)" opacity="0.88">
          <polygon
            points="458,68 232,424 388,424 328,732 586,350 426,350"
            fill="#176BFF"
            fillOpacity="0.28"
            stroke="#22D3EE"
            strokeWidth="3"
          />
        </g>

        {/* Main 3D Crystalline Lightning Bolt */}
        <g>
          {/* Base Deep Royal Shadow Bevel */}
          <polygon
            points="464,74 238,428 394,428 334,734 592,354 432,354"
            fill="url(#facet-royal-dark)"
          />

          {/* Upper Left Crystalline Facet */}
          <polygon
            points="458,68 232,424 374,394 416,242"
            fill="url(#facet-electric)"
          />

          {/* Upper Right Sharp Bevel Facet */}
          <polygon
            points="458,68 416,242 426,350"
            fill="url(#facet-cyan-bright)"
          />

          {/* Center Core Facet */}
          <polygon
            points="416,242 374,394 446,378 426,350"
            fill="url(#facet-glass-highlight)"
          />

          {/* Middle Bridge Left Facet */}
          <polygon
            points="232,424 388,424 446,378 374,394"
            fill="url(#facet-cyan-bright)"
          />

          {/* Lower Right Illuminated Facet */}
          <polygon
            points="426,350 586,350 430,520 446,378"
            fill="url(#facet-electric)"
          />

          {/* Lower Left Deep Facet */}
          <polygon
            points="388,424 328,732 430,520 446,378"
            fill="url(#facet-royal-dark)"
          />

          {/* Lower Spine Bright Facet */}
          <polygon
            points="430,520 328,732 586,350 468,412"
            fill="url(#facet-cyan-bright)"
            fillOpacity="0.72"
          />

          {/* Metallic Glass-Like Specular Reflection */}
          <polygon
            points="454,78 272,374 368,366 420,214"
            fill="url(#facet-glass-highlight)"
            opacity="0.7"
          />
          <polygon
            points="446,378 564,358 432,506"
            fill="url(#facet-glass-highlight)"
            opacity="0.45"
          />

          {/* Sharp Facet Ridge Lines */}
          <g stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1.2">
            <line x1="458" y1="68" x2="416" y2="242" />
            <line x1="416" y1="242" x2="374" y2="394" />
            <line x1="374" y1="394" x2="232" y2="424" />
            <line x1="416" y1="242" x2="426" y2="350" />
            <line x1="426" y1="350" x2="446" y2="378" />
            <line x1="446" y1="378" x2="586" y2="350" />
            <line x1="446" y1="378" x2="430" y2="520" />
            <line x1="430" y1="520" x2="328" y2="732" />
            <line x1="388" y1="424" x2="446" y2="378" />
          </g>

          {/* Outer Beveled Neon Edge */}
          <polygon
            points="458,68 232,424 388,424 328,732 586,350 426,350"
            fill="none"
            stroke="url(#bevel-edge)"
            strokeWidth="2.8"
            strokeLinejoin="miter"
          />

          {/* Luminous Inner Energy Veins */}
          <g filter="url(#arc-glow)">
            <polyline
              points="448,96 410,238 362,386 436,386 418,508 342,698"
              stroke="url(#vein-glow)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="410,238 332,334 268,408"
              stroke="#A5F3FC"
              strokeWidth="1.5"
              strokeOpacity="0.9"
            />
            <polyline
              points="436,386 502,366 552,360"
              stroke="#E0F2FE"
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
          </g>
        </g>

        {/* Realistic Electric Arcs */}
        <g filter="url(#arc-glow)" strokeLinecap="round" strokeLinejoin="round">
          <polyline
            points="398,140 356,168 370,192 316,238 332,258 290,294"
            stroke="#67E8F9"
            strokeWidth="1.8"
            strokeOpacity="0.9"
          />
          <polyline
            points="446,162 496,196 480,224 526,262 508,284"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeOpacity="0.82"
          />
          <polyline
            points="250,418 202,448 220,476 178,512"
            stroke="#A5F3FC"
            strokeWidth="1.7"
            strokeOpacity="0.85"
          />
          <polyline
            points="560,368 614,398 594,428 638,468"
            stroke="#22D3EE"
            strokeWidth="1.7"
            strokeOpacity="0.85"
          />
          <polyline
            points="456,512 498,546 478,582 518,622"
            stroke="#60A5FA"
            strokeWidth="1.5"
            strokeOpacity="0.78"
          />
          <polyline
            points="356,568 304,606 318,638 278,678"
            stroke="#E0F2FE"
            strokeWidth="1.4"
            strokeOpacity="0.82"
          />
        </g>

        {/* Energy Sparks & Glowing Particles */}
        <g filter="url(#spark-glow)">
          <circle cx="312" cy="184" r="3" fill="#E0F2FE" />
          <circle cx="274" cy="316" r="2.2" fill="#22D3EE" />
          <circle cx="516" cy="212" r="2.8" fill="#A5F3FC" />
          <circle cx="548" cy="296" r="2" fill="#60A5FA" />
          <circle cx="192" cy="436" r="2.6" fill="#67E8F9" />
          <circle cx="222" cy="548" r="2" fill="#FFFFFF" />
          <circle cx="618" cy="378" r="3" fill="#E0F2FE" />
          <circle cx="604" cy="492" r="2.2" fill="#22D3EE" />
          <circle cx="494" cy="596" r="2.6" fill="#A5F3FC" />
          <circle cx="294" cy="648" r="2.4" fill="#67E8F9" />
          <circle cx="378" cy="112" r="2" fill="#FFFFFF" />
          <circle cx="484" cy="126" r="1.8" fill="#38BDF8" />
          <circle cx="428" cy="662" r="2.2" fill="#A5F3FC" />
          <circle cx="358" cy="272" r="1.8" fill="#FFFFFF" />
          <circle cx="508" cy="442" r="1.9" fill="#67E8F9" />

          {/* Tiny Diamond Sparks */}
          <polygon points="248,244 252,252 260,256 252,260 248,268 244,260 236,256 244,252" fill="#E0F2FE" opacity="0.9" />
          <polygon points="562,248 565,254 571,257 565,260 562,266 559,260 553,257 559,254" fill="#67E8F9" opacity="0.85" />
          <polygon points="552,528 556,536 564,540 556,544 552,552 548,544 540,540 548,536" fill="#FFFFFF" opacity="0.85" />
          <polygon points="256,592 259,598 265,601 259,604 256,610 253,604 247,601 253,598" fill="#38BDF8" opacity="0.85" />
        </g>
      </svg>

      {/* Balanced Overlay for Text Contrast & Atmospheric Depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060B18]/72 via-[#0A1836]/52 to-[#050914]/78" />
    </div>
  );
}
