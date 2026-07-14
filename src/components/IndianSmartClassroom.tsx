import React, { useState } from 'react';

interface IndianSmartClassroomProps {
  isHovered?: boolean;
}

export function IndianSmartClassroom({ isHovered: externalHovered }: IndianSmartClassroomProps) {
  const [internalHover, setInternalHover] = useState(false);
  const isHovered = externalHovered ?? internalHover;
  const [activeSlide, setActiveSlide] = useState(0);

  // Cycling smart board topics on click/hover interaction
  const smartBoardTopics = [
    {
      title: "Solar System Exploration",
      subtitle: "Orbit & Planets Speed",
      color: "#38bdf8",
      accent: "#e0f2fe",
      renderScreen: () => (
        <g>
          {/* Constellation background / subtle grid */}
          <g opacity="0.3">
            <line x1="100" y1="42" x2="100" y2="102" stroke="#475569" strokeWidth="0.5" strokeDasharray="1,2" />
            <line x1="70" y1="72" x2="130" y2="72" stroke="#475569" strokeWidth="0.5" strokeDasharray="1,2" />
          </g>

          {/* Sun with realistic corona pulse */}
          <circle cx="100" cy="72" r="14" fill="#fbbf24" style={{ animation: 'sunPulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
          <circle cx="100" cy="72" r="18" fill="#fbbf24" opacity="0.25" style={{ animation: 'sunPulseGlow 3s ease-in-out infinite' }} />
          
          {/* Circular Orbit paths (for clean native rotate) */}
          <circle cx="100" cy="72" r="28" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="100" cy="72" r="55" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4,3" />
          <circle cx="100" cy="72" r="82" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="6,4" />

          {/* 1. Mercury Orbit: Rotate 4s */}
          <g>
            <circle cx="128" cy="72" r="3.2" fill="#cbd5e1" stroke="#475569" strokeWidth="0.5" />
            {/* Soft dark shadow */}
            <circle cx="127" cy="71" r="1" fill="#1e293b" opacity="0.7" />
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 100 72"
              to="360 100 72"
              dur="4s"
              repeatCount="indefinite"
            />
          </g>

          {/* 2. Earth & Moon System: Rotate 12s */}
          <g>
            {/* Center translated to Earth position on orbit (dist 55) */}
            <g transform="translate(155, 72)">
              {/* Earth Body */}
              <circle cx="0" cy="0" r="5.5" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="0.5" />
              {/* Atmosphere glow */}
              <circle cx="0" cy="0" r="6.8" fill="#60a5fa" opacity="0.3" style={{ animation: 'glowBeat 2s infinite' }} />
              
              {/* Moon rotating around Earth at radius 10, Rotate 2s */}
              <g>
                <circle cx="10" cy="0" r="1.8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.5" />
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 0 0"
                  to="360 0 0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </g>
            </g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 100 72"
              to="360 100 72"
              dur="12s"
              repeatCount="indefinite"
            />
          </g>

          {/* 3. Jupiter with realistic ring system: Rotate 22s */}
          <g>
            <g transform="translate(182, 72)">
              {/* Jovian Ring behind */}
              <ellipse cx="0" cy="0" rx="11" ry="4" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeOpacity="0.4" transform="rotate(-15)" />
              {/* Gas Giant Body */}
              <circle cx="0" cy="0" r="8" fill="#ea580c" style={{ animation: 'jupiterBands 4s ease-in-out infinite' }} />
              {/* Jovian Ring in front */}
              <path d="M -10 -2.5 A 11 4 0 0 0 10 2.5" fill="none" stroke="#fdba74" strokeWidth="1.8" transform="rotate(-15)" />
            </g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 100 72"
              to="360 100 72"
              dur="22s"
              repeatCount="indefinite"
            />
          </g>

          {/* UI Text overlay info */}
          <text x="200" y="55" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="sans-serif">MINISTRY OF SPACE PANEL</text>
          <text x="200" y="66" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="sans-serif">Topic: Physics Room A</text>
          
          {/* Floating diagnostic badge */}
          <g transform="translate(156, 78)">
            <rect x="0" y="0" width="88" height="18" rx="3.5" fill="#1e293b" stroke="#334155" strokeWidth="1" />
            <circle cx="7" cy="9" r="2.5" fill="#4ade80" className="animate-pulse" />
            <text x="50" y="11" textAnchor="middle" fill="#4ade80" fontSize="5.5" fontWeight="bold" fontFamily="monospace">ORBIT REGISTRY: ACTIVE</text>
          </g>
        </g>
      )
    },
    {
      title: "Interactive Mathematics",
      subtitle: "3D Cuboid & Angles",
      color: "#f43f5e",
      accent: "#ffe4e6",
      renderScreen: () => (
        <g>
          {/* Mathematical Grid overlay */}
          <g opacity="0.12" stroke="#475569" strokeWidth="0.5">
            <line x1="100" y1="42" x2="100" y2="138" />
            <line x1="150" y1="42" x2="150" y2="138" />
            <line x1="200" y1="42" x2="200" y2="138" />
            <line x1="250" y1="42" x2="250" y2="138" />
            <line x1="98" y1="65" x2="302" y2="65" />
            <line x1="98" y1="90" x2="302" y2="90" />
            <line x1="98" y1="115" x2="302" y2="115" />
          </g>

          <text x="200" y="52" textAnchor="middle" fill="#f43f5e" fontSize="8" fontWeight="bold" fontFamily="sans-serif">KTVN DIGITAL SYLLABUS</text>
          <text x="200" y="62" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">Theorem: Area & Volume</text>
          
          {/* 1. Realistic rotating wireframe projection cuboid */}
          <g transform="translate(100, 92)" className="math-axis-spin">
            <g transform="scale(0.85)">
              {/* Back square */}
              <rect x="-15" y="-15" width="30" height="30" fill="none" stroke="#f43f5e" strokeWidth="1" strokeOpacity="0.4" />
              {/* Front square */}
              <rect x="-5" y="-25" width="30" height="30" fill="#f43f5e" fillOpacity="0.1" stroke="#f43f5e" strokeWidth="2.2" />
              {/* Linking vertices */}
              <line x1="-15" y1="-15" x2="-5" y2="-25" stroke="#f43f5e" strokeWidth="1.5" />
              <line x1="15" y1="-15" x2="25" y2="-25" stroke="#f43f5e" strokeWidth="1.5" />
              <line x1="-15" y1="15" x2="-5" y2="5" stroke="#f43f5e" strokeWidth="1.2" strokeOpacity="0.4" />
              <line x1="15" y1="15" x2="25" y2="5" stroke="#f43f5e" strokeWidth="1.5" />
            </g>
          </g>

          {/* 2. Right Trigonometry / Flow Graph containing a floating coordinate */}
          <g transform="translate(195, 82)">
            {/* Cartesian coordinate plane */}
            <line x1="-5" y1="12" x2="70" y2="12" stroke="#475569" strokeWidth="1.5" />
            <line x1="5" y1="-26" x2="5" y2="18" stroke="#475569" strokeWidth="1.5" />
            
            {/* Animated flowing sine path */}
            <path 
              d="M 5 12 Q 22 -22 39 12 T 73 -22" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="40, 10"
              style={{ animation: 'graphFlow 2s linear infinite' }} 
            />

            {/* Pulsing focal point P(x, y) along the curve */}
            <g style={{ animation: 'focalPulse 3s ease-in-out infinite' }}>
              <circle cx="22" cy="-5" r="3.5" fill="#f43f5e" />
              <circle cx="22" cy="-5" r="7" fill="#f43f5e" fillOpacity="0.3" className="animate-ping" />
              <text x="29" y="-9" fill="#ffffff" fontSize="5.5" fontFamily="monospace" fontWeight="bold">P(x,y)</text>
            </g>
          </g>

          <text x="145" y="125" textAnchor="middle" fill="#60a5fa" fontSize="6.2" fontFamily="sans-serif" fontWeight="500">
            Click Screen to Toggle Topics
          </text>
        </g>
      )
    },
    {
      title: "Interactive India Map",
      subtitle: "Capital Cities & States",
      color: "#10b981",
      accent: "#d1fae5",
      renderScreen: () => (
        <g>
          <text x="200" y="52" textAnchor="middle" fill="#10b981" fontSize="8" fontWeight="bold" fontFamily="sans-serif">KTVN DIGITAL GEOGRAPHY</text>
          
          {/* Stylized vector map of India with floating nodes */}
          <g transform="translate(110, 56) scale(0.68)" stroke="#10b981" strokeWidth="1.5" fill="none">
            {/* Elegant glowing contour */}
            <path d="M 60 10 L 70 20 L 80 18 L 85 28 L 75 35 L 85 45 L 80 55 L 90 62 L 105 55 L 120 65 L 125 55 L 140 60 
                     L 135 70 L 142 80 L 138 92 L 115 95 L 95 108 L 88 124 L 75 138 L 73 150 L 70 162 L 67 172 L 64 162 
                     L 58 140 L 52 130 L 48 115 L 35 102 L 31 92 L 12 90 L 16 80 L 25 78 L 32 62 L 40 65 L 50 55 L 48 45 L 54 25 Z" 
                     fill="url(#mapGlowGrad)" fillOpacity="0.32" strokeWidth="1.8" style={{ animation: 'mapPulse 4s ease-in-out infinite' }} />
            
            {/* Capitals & connections */}
            {/* New Delhi Locator Star */}
            <g transform="translate(62,54)">
              <polygon points="0,-4 1,-1 4,-1 1.5,1 2.5,4 0,2 -2.5,4 -1.5,1 -4,-1 -1,-1" fill="#facc15" stroke="none" />
              <circle cx="0" cy="0" r="8" fill="#facc15" fillOpacity="0.35" className="animate-ping" />
            </g>
            <text x="73" y="58" fill="#ffffff" fontSize="8.5" stroke="none" fontFamily="sans-serif" fontWeight="black">NEW DELHI</text>
          </g>

          {/* Academic route channel: Delhi to Dharmavaram */}
          <path 
            d="M 152 93 Q 164 105 162 120" 
            fill="none" 
            stroke="#fb923c" 
            strokeWidth="1.5" 
            strokeDasharray="4,3" 
            style={{ animation: 'capitalRouteFlow 1.5s linear infinite' }} 
          />

          <g transform="translate(205, 85)">
            <rect x="0" y="0" width="85" height="40" rx="4" fill="#0f172a" fillOpacity="0.8" stroke="#1e293b" strokeWidth="1" />
            {/* Dharmavaram pin indicator */}
            <text x="8" y="13" fill="#facc15" fontSize="7.5" fontWeight="black" fontFamily="sans-serif">Dharmavaram</text>
            <text x="8" y="24" fill="#34d399" fontSize="6" fontWeight="bold" fontFamily="sans-serif">● KTVN Central Hub</text>
            <text x="8" y="32" fill="#94a3b8" fontSize="5" fontFamily="sans-serif">Andhra Pradesh Zone</text>
          </g>

          <circle cx="162" cy="120" r="4.5" fill="#ef4444" className="animate-ping" />
          <circle cx="162" cy="120" r="2.8" fill="#facc15" />

          {/* Glowing laser signal traveling along the route */}
          <circle cx="157" cy="106" r="2" fill="#38bdf8" style={{ animation: 'laserTravel 2.5s ease-in-out infinite' }} />
        </g>
      )
    }
  ];

  // Cycles through topics when clicked
  const handleBoardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % smartBoardTopics.length);
  };

  const currentTopic = smartBoardTopics[activeSlide];

  return (
    <div 
      className="w-full h-full relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/50 cursor-pointer text-slate-100"
      onMouseEnter={() => setInternalHover(true)}
      onMouseLeave={() => setInternalHover(false)}
      onClick={handleBoardClick}
      title="Click anywhere on the screen to switch interactive topics!"
    >
      <svg 
        id="ktvn-smart-classroom-svg"
        viewBox="0 0 400 250" 
        className="w-full h-full select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Internal realistic CSS Styles for vector render GPU animations */}
          <style>{`
            @keyframes sunPulse {
              0%, 100% { transform: scale(1); fill: #fbbf24; }
              50% { transform: scale(1.12); fill: #f59e0b; }
            }
            @keyframes sunPulseGlow {
              0%, 100% { transform: scale(1); opacity: 0.25; }
              50% { transform: scale(1.3); opacity: 0.45; }
            }
            @keyframes glowBeat {
              0%, 100% { transform: scale(1); opacity: 0.3; }
              50% { transform: scale(1.2); opacity: 0.55; }
            }
            @keyframes graphFlow {
              to {
                stroke-dashoffset: -50;
              }
            }
            @keyframes focalPulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.15) translate(1px, -1px); }
            }
            @keyframes mapPulse {
              0%, 100% { fill-opacity: 0.22; stroke-opacity: 0.8; }
              50% { fill-opacity: 0.35; stroke-opacity: 1; }
            }
            @keyframes capitalRouteFlow {
              to {
                stroke-dashoffset: -14;
              }
            }
            @keyframes laserTravel {
              0% { transform: translate(-3px, -11px); opacity: 0; }
              30% { opacity: 1; }
              70% { opacity: 1; }
              100% { transform: translate(4px, 12px); opacity: 0; }
            }
            @keyframes classroomLightSweep {
              0%, 100% { transform: skewX(-5deg) opacity: 0.35; }
              50% { transform: skewX(2deg) opacity: 0.55; }
            }
            @keyframes fanSpin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes acWind {
              0% { opacity: 0; transform: translateY(0) scaleX(0.8); }
              50% { opacity: 0.45; transform: translateY(12px) scaleX(1.1); }
              100% { opacity: 0; transform: translateY(22px) scaleX(0.7); }
            }
            @keyframes pupilBlink {
              0%, 90%, 100% { transform: scaleY(1); }
              95% { transform: scaleY(0.1); }
            }
            @keyframes studentIdle1 {
              0%, 100% { transform: translate(125px, 172px) scale(0.95) scaleY(1); }
              50% { transform: translate(125px, 171.2px) scale(0.95) scaleY(1.01); }
            }
            @keyframes studentIdle2 {
              0%, 100% { transform: translate(225px, 172px) scale(0.95) scaleY(1); }
              50% { transform: translate(225px, 172.8px) scale(0.95) scaleY(0.99); }
            }
            @keyframes teacherIdle {
              0%, 100% { transform: translate(250px, 114px) scale(0.95) scaleY(1); }
              50% { transform: translate(250px, 113.5px) scale(0.95) scaleY(1.01); }
            }
            .student-breathe-1 {
              transform-origin: 25px 48px;
              animation: studentIdle1 4.5s ease-in-out infinite;
            }
            .student-breathe-2 {
              transform-origin: 25px 48px;
              animation: studentIdle2 5.5s ease-in-out infinite;
            }
            .teacher-breathe {
              transform-origin: 20px 48px;
              animation: teacherIdle 6s ease-in-out infinite;
            }
            .ambient-lens {
              animation: classroomLightSweep 8s ease-in-out infinite;
            }
            .ceiling-fan-blades {
              transform-origin: 200px 32px;
              animation: fanSpin 0.32s linear infinite;
            }
            .ac-particle-1 {
              animation: acWind 2s linear infinite;
            }
            .ac-particle-2 {
              animation: acWind 2s linear infinite 0.7s;
            }
            .ac-particle-3 {
              animation: acWind 2s linear infinite 1.4s;
            }
          `}</style>

          {/* Walls gradient */}
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="60%" stopColor="#030712" />
            <stop offset="100%" stopColor="#02040a" />
          </linearGradient>

          {/* Wooden desk gradient */}
          <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Smart screen backglow */}
          <radialGradient id="screenGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={currentTopic.color} stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Map fill gradient */}
          <linearGradient id="mapGlowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          {/* Window daylight gradient */}
          <linearGradient id="windowLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>

          {/* Chandelier ambient downwards light */}
          <linearGradient id="downLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>

          {/* Conical sconce wall gradient spotlight */}
          <radialGradient id="sconceGlow" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#eab308" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Classroom Walls & Flooring perspective */}
        <rect x="0" y="0" width="400" height="250" fill="url(#wallGrad)" />
        
        {/* Sidewalls perspective blocks */}
        <polygon points="0,0 80,40 80,210 0,250" fill="#0b0f19" stroke="#1e293b" strokeWidth="1" />
        <polygon points="400,0 320,40 320,210 400,250" fill="#0b0f19" stroke="#1e293b" strokeWidth="1" />

        {/* Sconce Lights projection wall splashes - Left & Right */}
        <path d="M 0,20 L 60,60 L 0,110 Z" fill="url(#sconceGlow)" style={{ mixBlendMode: 'screen' }} opacity="0.6" />
        <path d="M 400,20 L 340,60 L 400,110 Z" fill="url(#sconceGlow)" style={{ mixBlendMode: 'screen' }} opacity="0.6" />

        {/* Physical sconce light fixtures */}
        <rect x="0" y="22" width="6" height="12" rx="1" fill="#475569" stroke="#64748b" strokeWidth="0.5" />
        <rect x="394" y="22" width="6" height="12" rx="1" fill="#475569" stroke="#64748b" strokeWidth="0.5" />

        {/* Classroom Floor (Polished indigo granite panel tiles) */}
        <polygon points="80,210 320,210 400,250 0,250" fill="#0f172a" />
        <line x1="80" y1="210" x2="0" y2="250" stroke="#1e293b" strokeWidth="1.5" />
        <line x1="320" y1="210" x2="400" y2="250" stroke="#1e293b" strokeWidth="1.5" />
        
        {/* Floor panel reflective lines */}
        <line x1="140" y1="210" x2="100" y2="250" stroke="#334155" strokeWidth="0.8" opacity="0.4" />
        <line x1="200" y1="210" x2="200" y2="250" stroke="#334155" strokeWidth="0.8" opacity="0.4" />
        <line x1="260" y1="210" x2="300" y2="250" stroke="#334155" strokeWidth="0.8" opacity="0.4" />

        {/* Ceiling perspective */}
        <polygon points="0,0 80,40 320,40 400,0" fill="#06090f" />
        <line x1="80" y1="40" x2="320" y2="40" stroke="#111827" strokeWidth="1" opacity="0.5" />

        {/* 2. Side Windows with green scenic view outdoors */}
        <g stroke="#1e293b" strokeWidth="1.5" fill="none">
          {/* Left Window frame */}
          <polygon points="8,40 48,60 48,160 8,180" fill="#020617" />
          {/* Window pane view (Abstract Trees outside in Dharmavaram) */}
          <polygon points="12,45 44,61 44,155 12,171" fill="#064e3b" />
          {/* Window glass grid */}
          <line x1="28" y1="53" x2="28" y2="163" stroke="#111827" strokeWidth="1" />
          <line x1="12" y1="108" x2="44" y2="108" stroke="#111827" strokeWidth="1" />

          {/* Light flare from left window */}
          <polygon 
            points="12,45 44,61 300,240 80,240" 
            fill="url(#windowLight)" 
            stroke="none" 
            style={{ mixBlendMode: 'screen', transformOrigin: '28px 108px' }} 
            className="ambient-lens"
          />
        </g>

        {/* Wall Air Conditioner Unit (AC) on Right Wall */}
        <g transform="translate(332, 52) scale(0.95)">
          {/* Main frame box */}
          <polygon points="0,15 56,0 56,22 0,33" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          {/* Front dark vent vane */}
          <polygon points="3,21 53,8 53,11 3,24" fill="#64748b" />
          {/* Brand badge or LED indicator */}
          <circle cx="50" cy="14" r="1.2" fill="#4ade80" className="animate-pulse" />
          
          {/* Direct AC Cool Blowing air particles */}
          <g stroke="#ffffff" strokeWidth="0.8" opacity="0.35" fill="none">
            <path d="M 12,28 Q 6,42 -10,50" className="ac-particle-1" />
            <path d="M 28,24 Q 22,38 8,48" className="ac-particle-2" />
            <path d="M 44,19 Q 38,34 26,44" className="ac-particle-3" />
          </g>
        </g>

        {/* 3. Indian Classroom Notice Boards & Slogans */}
        {/* Left Board: KTVN Slogan */}
        <rect x="52" y="70" width="22" height="42" rx="1.5" fill="#1e3a8a" stroke="#334155" strokeWidth="1" />
        <rect x="54" y="72" width="18" height="38" fill="#1e40af" />
        <text x="63" y="81" fill="#38bdf8" fontSize="4.2" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">KTVN</text>
        <text x="63" y="88" fill="#ffffff" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">CHARACTER</text>
        <text x="63" y="94" fill="#ffffff" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">DISCIPLINE</text>
        <text x="63" y="100" fill="#ffffff" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">WISDOM</text>

        {/* Glowing emblem on Left Wall */}
        <circle cx="63" cy="120" r="4.5" fill="#10b981" opacity="0.8" />
        <text x="63" y="122" fill="#ffffff" fontSize="5.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">✓</text>

        {/* Slogan above Board */}
        <rect x="130" y="8" width="140" height="15" rx="3.5" fill="#0f172a" stroke="#ca8a04" strokeWidth="1" />
        <text x="200" y="18" fill="#fbbf24" fontSize="7" fontWeight="black" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.6">
          KAKATIYA VIDYANIKETAN • SMART STAGE
        </text>

        {/* 4. Ceiling Lights (Hanging digital neon lamps) */}
        <g stroke="#334155" strokeWidth="1">
          {/* Main central hanging digital projector */}
          <line x1="200" y1="0" x2="200" y2="28" />
          <rect x="188" y="28" width="24" height="12" rx="2" fill="#1e293b" stroke="#334155" />
          <circle cx="200" cy="34" r="3" fill="#475569" />
          {/* Blue lens spark */}
          <circle cx="200" cy="34" r="1.5" fill="#38bdf8" />
          {isHovered && (
            <path d="M 200 34 L 120 45 L 280 45 Z" fill="#38bdf8" opacity="0.12" stroke="none" style={{ mixBlendMode: 'screen' }} />
          )}

          {/* Side fluorescent ceiling tubes */}
          <line x1="120" y1="35" x2="160" y2="35" stroke="#e2e8f0" strokeWidth="3" opacity="0.9" />
          <line x1="240" y1="35" x2="280" y2="35" stroke="#e2e8f0" strokeWidth="3" opacity="0.9" />
        </g>

        {/* 5. Centerpiece: The High-Definition Smart Interactive Board Panel */}
        {/* Glow behind the active screen */}
        <ellipse cx="200" cy="90" rx="112" ry="62" fill="url(#screenGlow)" />
        
        {/* Outer Panel bezel */}
        <rect 
          x="94" 
          y="38" 
          width="212" 
          height="104" 
          rx="6" 
          fill="#0f172a" 
          stroke="#334155" 
          strokeWidth="3.5" 
          className="shadow-2xl"
        />
        {/* Inner high-contrast screen canvas */}
        <rect 
          x="98" 
          y="42" 
          width="204" 
          height="96" 
          rx="3" 
          fill="#020617" 
          stroke="#0b0f19" 
          strokeWidth="1"
        />

        {/* Interactive slide contents */}
        {currentTopic.renderScreen()}

        {/* Shiny Premium Diagonal glass reflection layer on Smart Panel */}
        <path d="M 98 42 L 210 42 L 140 138 L 98 138 Z" fill="#ffffff" opacity="0.04" stroke="none" pointerEvents="none" />

        {/* Top/Bottom Speaker grill or webcam indicators */}
        <circle cx="200" cy="40.5" r="1.2" fill="#ef4444" className="animate-pulse" />
        <rect x="185" y="139.5" width="30" height="1.8" rx="0.5" fill="#334155" />

        {/* Smart board interactive controls (Soft keys in bottom corner of bezel) */}
        <g transform="translate(102, 131)">
          <rect x="0" y="0" width="8" height="5" rx="1" fill="#ef4444" opacity="0.8" />
          <rect x="10" y="0" width="8" height="5" rx="1" fill="#10b981" opacity="0.8" />
          <rect x="20" y="0" width="12" height="5" rx="1" fill="#3b82f6" opacity="0.8" />
          {/* Active indicator bar */}
          <circle cx="178" cy="2.5" r="1.5" fill="#10b981" className="animate-ping" />
          <circle cx="178" cy="2.5" r="1.2" fill="#10b981" />
        </g>

        {/* Indian blackboard / greenboard alongside (classic combination) */}
        {/* Chalkboard Left */}
        <rect x="8" y="74" width="80" height="58" rx="2" fill="#064e3b" stroke="#78350f" strokeWidth="2" />
        <rect x="10" y="76" width="76" height="54" fill="#022c22" opacity="0.95" />
        {/* Chalk reflection sheen */}
        <path d="M 10 76 L 45 76 L 25 130 L 10 130 Z" fill="#ffffff" opacity="0.03" stroke="none" />
        {/* Teacher notes drafted in white chalk */}
        <path d="M 18 88 L 30 84 L 38 92" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M 18 96 H 42" stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.6" />
        <text x="18" y="112" fill="#ffffff" fillOpacity="0.7" fontSize="5.5" fontFamily="monospace">E = mc²</text>
        <text x="18" y="121" fill="#ffffff" fillOpacity="0.7" fontSize="5.5" fontFamily="monospace">f(x) = sin x</text>
        {/* Chalk eraser on ledge */}
        <rect x="74" y="128" width="6" height="2" fill="#fbbf24" />

        {/* Chalkboard Right */}
        <rect x="312" y="74" width="80" height="58" rx="2" fill="#064e3b" stroke="#78350f" strokeWidth="2" />
        <rect x="314" y="76" width="76" height="54" fill="#022c22" opacity="0.95" />
        {/* Chalk reflection sheen */}
        <path d="M 314 76 L 345 76 L 325 130 L 314 130 Z" fill="#ffffff" opacity="0.03" stroke="none" />
        {/* English grammar list */}
        <text x="323" y="90" fill="#ffffff" fillOpacity="0.75" fontSize="5.2" fontFamily="serif" fontWeight="bold">ENGLISH: L1</text>
        <text x="323" y="100" fill="#ffffff" fillOpacity="0.55" fontSize="4.5" fontFamily="serif">Active Voice</text>
        <text x="323" y="108" fill="#ffffff" fillOpacity="0.55" fontSize="4.5" fontFamily="serif">Passive Voice</text>
        <circle cx="368" cy="118" r="6" fill="url(#downLight)" opacity="0.4" />
        <path d="M 364 114 Q 368 124 372 118" stroke="#facc15" strokeWidth="1" fill="none" />

        {/* 6. Desk Rows perspective and students learning */}
        {/* Teacher Podium desk with high tech upgrades */}
        <polygon points="172,150 228,150 234,166 166,166" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        {/* Teacher's smart laptop glowing panel */}
        <rect x="182" y="152" width="16" height="8" rx="1" fill="#475569" stroke="#64748b" strokeWidth="0.5" />
        <path d="M 180 160 L 200 160" stroke="#cbd5e1" strokeWidth="0.8" />
        <rect x="185" y="154" width="10" height="5" fill="#60a5fa" opacity="0.75" className="animate-pulse" />
        
        {/* Miniature Tabletop Indian Tricolor Flag (Saffron, White, Green) */}
        <g transform="translate(216, 150)">
          <line x1="0" y1="0" x2="0" y2="-11" stroke="#cbd5e1" strokeWidth="0.8" />
          <circle cx="0" cy="-11" r="0.8" fill="#f59e0b" />
          {/* Flag fabric */}
          <rect x="0.8" y="-10.5" width="8" height="2.2" fill="#ff9933" />
          <rect x="0.8" y="-8.3" width="8" height="2.2" fill="#ffffff" />
          <rect x="0.8" y="-6.1" width="8" height="2.2" fill="#138808" />
          {/* Ashoka Chakra miniature pointer dot */}
          <circle cx="4.8" cy="-7.2" r="0.5" fill="#000080" />
        </g>

        {/* 7. Student Desks Layout (Classic high contrast Dual Desks) */}
        {/* Middle Desk Row 1 (Back desk) */}
        <g transform="translate(130, 168)">
          {/* Desk support steel legs */}
          <line x1="20" y1="0" x2="16" y2="24" stroke="#475569" strokeWidth="2" />
          <line x1="120" y1="0" x2="124" y2="24" stroke="#475569" strokeWidth="2" />
          {/* Desk main table top */}
          <polygon points="10,0 130,0 135,10 5,10" fill="url(#woodGrad)" stroke="#451a03" strokeWidth="1" />
          {/* Notebooks on desk */}
          <polygon points="30,2 48,2 45,8 27,8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
          <polygon points="90,2 108,2 105,8 87,8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
        </g>

        {/* Desk Row 2 (Front bench - closer in perspective) */}
        <g transform="translate(80, 192)">
          {/* Steel frames */}
          <line x1="20" y1="0" x2="10" y2="35" stroke="#334155" strokeWidth="2.8" />
          <line x1="220" y1="0" x2="230" y2="35" stroke="#334155" strokeWidth="2.8" />
          
          {/* Wooden Bench panel */}
          <polygon points="0,0 240,0 248,12 -8,12" fill="url(#woodGrad)" stroke="#451a03" strokeWidth="1.2" />
          <polygon points="5,12 235,12 235,16 5,16" fill="#451a03" />

          {/* Notebook with detail markings */}
          <polygon points="40,2 75,2 70,10 35,10" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
          <line x1="50" y1="4" x2="65" y2="8" stroke="#1e293b" strokeWidth="0.8" />
          
          {/* Student Blue Water Bottle on desk */}
          <g transform="translate(90, -4)">
            <rect x="0" y="0" width="6" height="12" rx="1.5" fill="#3b82f6" fillOpacity="0.85" stroke="#2563eb" strokeWidth="0.6" />
            <rect x="1.5" y="-2" width="3" height="2" fill="#1e40af" />
          </g>

          {/* Metal Pencil Box on Desk */}
          <g transform="translate(130, 2)">
            <polygon points="0,0 16,0 14,5 -2,5" fill="#475569" stroke="#1e293b" strokeWidth="0.5" />
            <polygon points="5,1 11,1 10,4 4,4" fill="#3b82f6" opacity="0.6" />
          </g>

          <polygon points="165,2 200,2 195,10 160,10" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="0.8" />
          <line x1="175" y1="4" x2="190" y2="8" stroke="#1e293b" strokeWidth="0.8" />
        </g>

        {/* 8. Human details: Students animated in breathing motion as they look focused ahead */}
        {/* Left student (Backside view sitting on bench 2 looking at the board) */}
        <g className="student-breathe-1">
          {/* Body shoulders covered in premium cream shirt & brown uniform ties */}
          <path d="M 12 18 C 12 8, 38 8, 38 18 L 44 48 H 6 L 12 18 Z" fill="#fffbeb" stroke="#b45309" strokeWidth="0.8" /> {/* Cream Shirt */}
          <polygon points="21,18 29,18 27,33 23,33" fill="#78350f" /> {/* Brown school necktie */}
          <line x1="25" y1="18" x2="25" y2="33" stroke="#facc15" strokeWidth="0.8" /> {/* Striped tie motif */}
          {/* Collar segment */}
          <polygon points="17,16 25,23 21,16" fill="#fef3c7" />
          <polygon points="33,16 25,23 29,16" fill="#fef3c7" />
          {/* Student Head (back view with neat hair) */}
          <circle cx="25" cy="4" r="10" fill="#fcf6f0" /> {/* Soft head tone */}
          <path d="M 14 -3 Q 25 -9 36 -3 Q 36 6 31 4 C 28 6, 22 6, 19 4 C 14 6, 14 6, 14 -3" fill="#18181b" /> {/* Neat black hair back */}
        </g>

        {/* Right student (Neat uniform sitting on bench 2) */}
        <g className="student-breathe-2">
          {/* Cream color dress */}
          <path d="M 12 18 C 12 8, 38 8, 38 18 L 44 48 H 6 L 12 18 Z" fill="#fffbeb" stroke="#b45309" strokeWidth="0.8" />
          <polygon points="21,18 29,18 27,33 23,33" fill="#78350f" />
          {/* Collar segments */}
          <polygon points="17,16 25,23 21,16" fill="#fef3c7" />
          <polygon points="33,16 25,23 29,16" fill="#fef3c7" />
          {/* Head & hair */}
          <circle cx="25" cy="4" r="10" fill="#fcf6f0" />
          {/* Braided ponytail hair with red ribbon typical of premier Indian schools */}
          <path d="M 14 -3 Q 25 -9 36 -3 Q 36 6 31 4" fill="#18181b" />
          <rect x="23" y="10" width="4" height="2" fill="#ef4444" /> {/* Red hair ribbon link */}
          <path d="M 23 12 Q 22 24 21 28 Q 28 24 25 12" fill="#18181b" /> {/* Braided hair profile */}
        </g>

        {/* Modern Indian Female Teacher Figure standing by the Smart Board & Podium */}
        <g className="teacher-breathe">
          {/* Main Saree skirt / fabric */}
          <path d="M 12 18 C 12 8, 28 8, 28 18 L 32 46 H 8 L 12 18 Z" fill="#0d9488" stroke="#0f766e" strokeWidth="0.8" />
          {/* Pallu saree drape */}
          <path d="M 12 15 Q 18 10 26 17 L 18 46 H 8 Z" fill="#0f766e" opacity="0.9" />
          <path d="M 12 15 Q 18 10 26 17" stroke="#f59e0b" strokeWidth="1" fill="none" /> {/* Gold border thread */}
          
          {/* Blouse */}
          <path d="M 14 13 Q 20 16 26 13 Q 27 18 27 22 H 13 Z" fill="#ea580c" />
          
          {/* Right hand pointing towards the Smart Board with a glowing stylus */}
          <path d="M 24 14 Q 32 10 38 2" stroke="#fcf6f0" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <line x1="36" y1="3" x2="42" y2="-3" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="42" cy="-3" r="2" fill="#38bdf8" className="animate-pulse" />
          {/* Thin laser pointing cursor projection line pointing to the center screen */}
          <line x1="42" y1="-3" x2="-45" y2="-25" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="1.5,1.5" opacity="0.4" />

          {/* Left hand holding a modern smart tablet */}
          <path d="M 15 14 Q 8 18 10 24" stroke="#fcf6f0" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Miniature teacher interactive smart glass tablet */}
          <rect x="5" y="22" width="10" height="7" rx="0.8" fill="#1e293b" stroke="#64748b" strokeWidth="0.5" transform="rotate(-15, 10, 25)" />
          <rect x="6.5" y="23.5" width="7" height="4" fill="#38bdf8" opacity="0.8" transform="rotate(-15, 10, 25)" />

          {/* Head & Face */}
          <circle cx="20" cy="5" r="7.5" fill="#fcf6f0" />
          {/* Side-swept professional Indian hair bun with neat detail */}
          <path d="M 14 3 Q 20 -3 26 3 C 26 8 22 7 20 5 C 18 7 14 8 14 3" fill="#1c1917" />
          {/* Small bindi marker details */}
          <circle cx="20" cy="4.5" r="0.6" fill="#ef4444" />
          {/* Mini elegant earrings */}
          <circle cx="13" cy="7" r="0.8" fill="#eab308" />
          <circle cx="27" cy="7" r="0.8" fill="#eab308" />
        </g>

        {/* Indian 3-Blade Ceiling Fan realistically spinning helper */}
        <g transform="translate(0, -6)">
          {/* Down-rod ceiling mounting */}
          <line x1="200" y1="0" x2="200" y2="30" stroke="#475569" strokeWidth="1.8" />
          {/* Blade cap mechanism */}
          <ellipse cx="200" cy="31" rx="7" ry="3.2" fill="#78350f" stroke="#451a03" strokeWidth="0.8" />
          {/* Central Motor core rotor */}
          <circle cx="200" cy="32" r="5" fill="#b45309" />
          <circle cx="200" cy="32" r="2.5" fill="#451a03" />

          {/* Spinning Fan Blades */}
          <g className="ceiling-fan-blades">
            {/* Blade 1 */}
            <path d="M 200 32 Q 200 12 201 -3 Q 202 -3 202 32 Z" fill="#78350f" opacity="0.88" />
            <ellipse cx="201" cy="4" rx="2" ry="4" fill="#b45309" opacity="0.6" transform="rotate(0, 200, 32)" />
            {/* Blade 2 */}
            <path d="M 200 32 Q 183 41 170 50 Q 169 49 200 32 Z" fill="#78350f" opacity="0.88" />
            <ellipse cx="185" cy="41" rx="2" ry="4" fill="#b45309" opacity="0.6" transform="rotate(120, 200, 32)" />
            {/* Blade 3 */}
            <path d="M 200 32 Q 217 41 230 50 Q 231 49 200 32 Z" fill="#78350f" opacity="0.88" />
            <ellipse cx="215" cy="41" rx="2" ry="4" fill="#b45309" opacity="0.6" transform="rotate(240, 200, 32)" />
          </g>

          {/* Smooth spinning dust halo beneath blades */}
          <ellipse cx="200" cy="32" rx="34" ry="24" fill="none" stroke="#78350f" strokeWidth="0.6" strokeDasharray="8, 25" opacity="0.22" />
        </g>

        {/* 9. High beam interactive lighting accents */}
        {isHovered && (
          <g style={{ mixBlendMode: 'screen' }}>
            <circle cx="200" cy="90" r="150" fill="#60a5fa" opacity="0.1" className="animate-pulse" />
            
            {/* Visual dynamic beams shooting off the classroom panel */}
            <path d="M 98 42 L 0 0 L 0 250 Z" fill="#60a5fa" opacity="0.08" />
            <path d="M 302 42 L 400 0 L 400 250 Z" fill="#60a5fa" opacity="0.08" />
          </g>
        )}

        {/* 10. Floating Interactive Instructions text overlay */}
        <g transform="translate(200, 238)">
          <rect x="-115" y="-9" width="230" height="13" rx="4" fill="#090d16" opacity="0.9" stroke="#1e293b" strokeWidth="1" />
          <text 
            x="0" 
            y="0" 
            textAnchor="middle" 
            fill="#a7f3d0" 
            fontSize="5.8" 
            fontWeight="bold" 
            fontFamily="monospace"
          >
            {isHovered ? "✦ CLICK SCREEN TO INTERACTIVELY CYCLE TOPICS ✦" : "✦ HOVER ON CAMPUS CARD TO INTRODUCE SMART LIGHTS ✦"}
          </text>
        </g>
      </svg>
    </div>
  );
}

