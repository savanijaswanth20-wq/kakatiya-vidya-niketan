import React, { useState } from 'react';

interface IndianSchoolBusProps {
  isHovered?: boolean;
}

export function IndianSchoolBus({ isHovered: externalHovered }: IndianSchoolBusProps) {
  const [internalHover, setInternalHover] = useState(false);
  const isHovered = externalHovered ?? internalHover;

  return (
    <div 
      className="w-full h-full relative overflow-hidden bg-gradient-to-b from-sky-100 via-indigo-50 to-amber-50/20"
      onMouseEnter={() => setInternalHover(true)}
      onMouseLeave={() => setInternalHover(false)}
    >
      <svg 
        id="ktvn-indian-bus-svg"
        viewBox="0 0 400 250" 
        className="w-full h-full select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Sky Gradient */}
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>

          {/* Road Asphalt Gradient */}
          <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4b5563" />
            <stop offset="40%" stopColor="#1f2937" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>

          {/* Golden Yellow Bus Body 3D Paint */}
          <linearGradient id="busBodyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="15%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="85%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Headlight Reflector & High Beam Glow */}
          <radialGradient id="highBeamGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#fef08a" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>

          {/* Volumetric Headlight Cone shadow */}
          <linearGradient id="volumetricLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>

          {/* Deep reflective window tint */}
          <linearGradient id="windshieldTint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Metal Grille Industrial Style */}
          <linearGradient id="grilleGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
        </defs>

        {/* 1. Environment: Background Hills of Dharmavaram */}
        <path d="M 0 170 Q 90 120 180 160 T 400 145 L 400 250 L 0 250 Z" fill="#86efac" opacity="0.4" />
        <path d="M -40 180 Q 110 145 250 185 T 440 170 L 440 250 L -40 250 Z" fill="#4ade80" opacity="0.5" />
        
        {/* Academic trees in background */}
        <circle cx="50" cy="160" r="18" fill="#22c55e" opacity="0.6" />
        <circle cx="65" cy="155" r="12" fill="#16a34a" opacity="0.6" />
        <circle cx="340" cy="155" r="22" fill="#22c55e" opacity="0.6" />
        <circle cx="355" cy="150" r="15" fill="#15803d" opacity="0.6" />

        {/* 2. Asphalt Road with Perspective markings */}
        <path d="M 0 185 L 400 185 L 400 250 L 0 250 Z" fill="url(#roadGrad)" />
        
        {/* Road center dash marks with high precision */}
        <polygon points="194,185 206,185 208,250 192,250" fill="#fbbf24" opacity="0.9" />
        <line x1="0" y1="185" x2="400" y2="185" stroke="#9ca3af" strokeWidth="1" />

        {/* 3. Bus Ambient Drop Shadow */}
        <ellipse cx="200" cy="224" rx="105" ry="10" fill="#030712" opacity="0.5" />

        {/* 4. Under-Chassis Wheels / Black Heavy Tires */}
        <rect x="112" y="205" width="24" height="18" rx="6" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
        <rect x="264" y="205" width="24" height="18" rx="6" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />

        {/* 5. Volumetric Headlight Beams (Dynamic Glow on hover) */}
        {isHovered && (
          <>
            {/* Left headlight beam */}
            <polygon 
              points="118,172 10,250 170,250" 
              fill="url(#volumetricLight)" 
              style={{ mixBlendMode: 'screen' }} 
              className="transition-opacity duration-500 animate-pulse"
              opacity="0.8"
            />
            {/* Right headlight beam */}
            <polygon 
              points="282,172 230,250 390,250" 
              fill="url(#volumetricLight)" 
              style={{ mixBlendMode: 'screen' }} 
              className="transition-opacity duration-500 animate-pulse" 
              opacity="0.8"
            />
          </>
        )}

        {/* 6. Heavy Bus Yellow Painted Chassis (Tata Model Width: 200px, Height: 158px) */}
        <rect 
          x="100" 
          y="56" 
          width="200" 
          height="158" 
          rx="22" 
          fill="url(#busBodyGrad)" 
          stroke="#ca8a04" 
          strokeWidth="3" 
        />

        {/* Gloss highlight on body left edge */}
        <path d="M 104 78 Q 110 120 104 195" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />

        {/* Black side stripes - classic Indian School Bus hazard pattern */}
        <rect x="100" y="142" width="200" height="7" fill="#18181b" />
        <rect x="100" y="144" width="200" height="3" fill="#ffffff" />
        
        {/* "SCHOOL BUS" block side lettering */}
        <rect x="135" y="141" width="130" height="9" fill="#18181b" rx="2" />
        <text 
          x="200" 
          y="148" 
          textAnchor="middle" 
          fill="#facc15" 
          fontSize="7" 
          fontWeight="900" 
          fontFamily="sans-serif" 
          letterSpacing="2.5"
        >
          SCHOOL BUS
        </text>

        {/* Bottom mudguards / trim overlay */}
        <path d="M 100 198 H 300 V 214 H 100 Z" fill="#1e293b" />

        {/* 7. Windshield Frame & Glass Segments (Split Shield Layout) */}
        <rect x="106" y="98" width="188" height="40" rx="4" fill="#0f172a" />
        
        {/* Left windshield pane */}
        <path d="M 110 101 H 197 V 135 H 110 Z" fill="url(#windshieldTint)" stroke="#334155" strokeWidth="1" />
        {/* Right windshield pane */}
        <path d="M 203 101 H 290 V 135 H 203 Z" fill="url(#windshieldTint)" stroke="#334155" strokeWidth="1" />

        {/* White neon-like glare stripes on both wind screens */}
        <path d="M 112 105 L 140 105 L 122 131 H 112 Z" fill="#ffffff" opacity="0.18" />
        <path d="M 205 105 L 233 105 L 215 131 H 205 Z" fill="#ffffff" opacity="0.18" />

        {/* Dual resting black wipers */}
        <line 
          x1="165" 
          y1="135" 
          x2={isHovered ? "145" : "138"} 
          y2={isHovered ? "106" : "112"} 
          stroke="#1e293b" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          className="transition-all duration-700"
        />
        <line 
          x1="258" 
          y1="135" 
          x2={isHovered ? "238" : "231"} 
          y2={isHovered ? "106" : "112"} 
          stroke="#1e293b" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          className="transition-all duration-700"
        />

        {/* 8. Top Sign Board (Kakatiya Vidyaniketan Destination Plate) */}
        <rect x="114" y="66" width="172" height="26" rx="5" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
        <rect x="117" y="69" width="166" height="20" rx="3" fill="#ffffff" />
        
        {/* Destination board content */}
        <text 
          x="200" 
          y="77" 
          textAnchor="middle" 
          fill="#1e3a8a" 
          fontSize="7.5" 
          fontWeight="900" 
          fontFamily="sans-serif" 
          letterSpacing="0.8"
        >
          KAKATIYA VIDYANIKETAN
        </text>
        <text 
          x="200" 
          y="85" 
          textAnchor="middle" 
          fill="#dc2626" 
          fontSize="4.8" 
          fontWeight="bold" 
          fontFamily="sans-serif" 
          letterSpacing="0.3"
        >
          (KTVN) | BEST SCHOOL IN DHARMAVARAM
        </text>

        {/* Red clearance beacons on top left & right roof */}
        <circle cx="114" cy="61" r="3.5" fill={isHovered ? "#ef4444" : "#b91c1c"} className="transition-colors duration-300" />
        <circle cx="286" cy="61" r="3.5" fill={isHovered ? "#ef4444" : "#b91c1c"} className="transition-colors duration-300" />
        {isHovered && (
          <>
            <circle cx="114" cy="61" r="7" fill="#ef4444" opacity="0.4" className="animate-ping" />
            <circle cx="286" cy="61" r="7" fill="#ef4444" opacity="0.4" className="animate-ping" />
          </>
        )}

        {/* Additional orange minor clearance bulbs */}
        <circle cx="132" cy="60" r="2.5" fill="#f59e0b" />
        <circle cx="268" cy="60" r="2.5" fill="#f59e0b" />

        {/* 9. Protuberant Indian Side-View Mirrors (Classic Curved Steel Rods) */}
        {/* Left rod and mirror */}
        <path d="M 106 102 Q 78 95 76 116" fill="none" stroke="#27272a" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="67" y="116" width="16" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
        <rect x="71" y="118" width="8" height="24" rx="2" fill="#a1a1aa" opacity="0.3" />
        
        {/* Right rod and mirror */}
        <path d="M 294 102 Q 322 95 324 116" fill="none" stroke="#27272a" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="317" y="116" width="16" height="28" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
        <rect x="321" y="118" width="8" height="24" rx="2" fill="#a1a1aa" opacity="0.3" />

        {/* 10. Front Metallic Radiator Grille */}
        <rect x="135" y="156" width="130" height="34" rx="6" fill="url(#grilleGrad)" stroke="#4b5563" strokeWidth="1.8" />
        
        {/* Heavy slots */}
        <rect x="142" y="161" width="116" height="3" rx="1.5" fill="#030712" />
        <rect x="142" y="167" width="116" height="3" rx="1.5" fill="#030712" />
        <rect x="142" y="173" width="116" height="3" rx="1.5" fill="#030712" />
        <rect x="142" y="179" width="116" height="3" rx="1.5" fill="#030712" />

        {/* Silver Brand Plate Badge in the Center of Grille */}
        <rect x="184" y="167" width="32" height="12" rx="2" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
        <text 
          x="200" 
          y="176" 
          textAnchor="middle" 
          fill="#1e293b" 
          fontSize="8" 
          fontWeight="900" 
          fontFamily="sans-serif" 
          letterSpacing="1"
        >
          KTVN
        </text>

        {/* 11. Dual Round Headlights & Emergency Orange Pods */}
        {/* Left light socket */}
        <rect x="106" y="158" width="22" height="22" rx="5" fill="#1e293b" stroke="#4b5563" strokeWidth="1" />
        {/* Left bulb element */}
        <circle cx="117" cy="169" r="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="117" cy="169" r="6" fill="#f8fafc" />
        {isHovered && (
          <>
            <circle cx="117" cy="169" r="8" fill="url(#highBeamGlow)" opacity="1" />
            <circle cx="117" cy="169" r="14" fill="#fef08a" opacity="0.35" className="animate-pulse" />
          </>
        )}
        {/* Left side indicator shell */}
        <circle cx="106" cy="186" r="3.5" fill="#f97316" stroke="#ca8a04" strokeWidth="0.8" />
        {isHovered && <circle cx="106" cy="186" r="3.5" fill="#fb923c" opacity="0.8" className="animate-pulse" />}

        {/* Right light socket */}
        <rect x="272" y="158" width="22" height="22" rx="5" fill="#1e293b" stroke="#4b5563" strokeWidth="1" />
        {/* Right bulb element */}
        <circle cx="283" cy="169" r="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="283" cy="169" r="6" fill="#f8fafc" />
        {isHovered && (
          <>
            <circle cx="283" cy="169" r="8" fill="url(#highBeamGlow)" opacity="1" />
            <circle cx="283" cy="169" r="14" fill="#fef08a" opacity="0.35" className="animate-pulse" />
          </>
        )}
        {/* Right side indicator shell */}
        <circle cx="294" cy="186" r="3.5" fill="#f97316" stroke="#ca8a04" strokeWidth="0.8" />
        {isHovered && <circle cx="294" cy="186" r="3.5" fill="#fb923c" opacity="0.8" className="animate-pulse" />}

        {/* 12. Heavy Front Safety Crash Bumper */}
        <path d="M 94 195 L 306 195 L 303 211 L 97 211 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />

        {/* High-visibility diagonal red hazard vinyl dashes on bumper */}
        <line x1="104" y1="195" x2="114" y2="211" stroke="#dc2626" strokeWidth="3" />
        <line x1="124" y1="195" x2="134" y2="211" stroke="#dc2626" strokeWidth="3" />
        <line x1="266" y1="195" x2="276" y2="211" stroke="#dc2626" strokeWidth="3" />
        <line x1="286" y1="195" x2="296" y2="211" stroke="#dc2626" strokeWidth="3" />

        {/* 13. Centered Golden-Yellow Indian License Plate with border */}
        <rect x="166" y="198" width="68" height="14" rx="2.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.2" />
        <text 
          x="200" 
          y="209" 
          textAnchor="middle" 
          fill="#111827" 
          fontSize="8.5" 
          fontWeight="1000" 
          fontFamily="monospace" 
          letterSpacing="1.2"
        >
          AP39TD2468
        </text>

        {/* Dynamic Light Rays overlay text helper in case of interaction */}
        {isHovered && (
          <text 
            x="200" 
            y="235" 
            textAnchor="middle" 
            fill="#d97706" 
            fontSize="6" 
            fontWeight="bold" 
            fontFamily="monospace"
            className="animate-pulse"
          >
            ✦ LIGHTS ACTIVATED ON HOVER ✦
          </text>
        )}
      </svg>
    </div>
  );
}
