import React from 'react';

interface StampHeaderProps {
  stampValue: number;
  customStampUrl?: string | null;
  stampSerial?: string;
  stampState?: string;
  className?: string;
}

export const StampHeader: React.FC<StampHeaderProps> = ({
  stampValue,
  customStampUrl,
  stampSerial = 'AA 452918',
  stampState = 'ODISHA',
  className = ''
}) => {
  if (customStampUrl) {
    return (
      <div className={`w-full select-none overflow-hidden ${className}`}>
        <img
          src={customStampUrl}
          alt="Custom Indian Non-Judicial Stamp Paper"
          className="w-full max-h-[72mm] object-contain block mx-auto rounded-xs shadow-2xs"
        />
      </div>
    );
  }

  // Denomination Configuration matching authentic Government of India Non-Judicial Stamp Papers
  const stampConfig: Record<number, {
    primary: string;
    secondary: string;
    dark: string;
    light: string;
    bgTint: string;
    hindiWords: string;
    engWords: string;
    hindiNum: string;
    engNum: string;
  }> = {
    10: {
      primary: '#0284c7',    // Sky / Cyan Blue (Exactly matching authentic Rs.10 stamp)
      secondary: '#0369a1',  // Deep Blue
      dark: '#0c4a6e',       // Dark Navy Blue
      light: '#e0f2fe',      // Light Cyan
      bgTint: '#f0f9ff',
      hindiWords: 'दस रुपये',
      engWords: 'TEN RUPEES',
      hindiNum: 'रु.10',
      engNum: 'Rs.10'
    },
    20: {
      primary: '#2563eb',    // Royal Cobalt Blue
      secondary: '#1d4ed8',
      dark: '#1e3a8a',
      light: '#dbeafe',
      bgTint: '#eff6ff',
      hindiWords: 'बीस रुपये',
      engWords: 'TWENTY RUPEES',
      hindiNum: 'रु.20',
      engNum: 'Rs.20'
    },
    50: {
      primary: '#9333ea',    // Royal Purple
      secondary: '#7e22ce',
      dark: '#581c87',
      light: '#f3e8ff',
      bgTint: '#faf5ff',
      hindiWords: 'पचास रुपये',
      engWords: 'FIFTY RUPEES',
      hindiNum: 'रु.50',
      engNum: 'Rs.50'
    },
    100: {
      primary: '#d97706',    // Deep Amber / Bronze
      secondary: '#b45309',
      dark: '#78350f',
      light: '#fef3c7',
      bgTint: '#fffbeb',
      hindiWords: 'सौ रुपये',
      engWords: 'ONE HUNDRED RUPEES',
      hindiNum: 'रु.100',
      engNum: 'Rs.100'
    },
    500: {
      primary: '#059669',    // Emerald Green
      secondary: '#047857',
      dark: '#064e3b',
      light: '#d1fae5',
      bgTint: '#ecfdf5',
      hindiWords: 'पाँच सौ रुपये',
      engWords: 'FIVE HUNDRED RUPEES',
      hindiNum: 'रु.500',
      engNum: 'Rs.500'
    }
  };

  const current = stampConfig[stampValue] || stampConfig[10];

  return (
    <div 
      className={`w-full relative select-none overflow-hidden rounded-xs border-2 shadow-2xs ${className}`}
      style={{ 
        borderColor: current.secondary,
        backgroundColor: current.bgTint,
        fontFamily: "'Times New Roman', 'Noto Serif Devanagari', Georgia, serif"
      }}
    >
      {/* High-Resolution SVG Vector Rendering of Indian Non-Judicial Stamp Paper */}
      <svg
        viewBox="0 0 1000 480"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Guilloche Linear & Radial Gradients */}
          <linearGradient id={`stampGrad-${stampValue}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor={current.light} stopOpacity="0.4" />
            <stop offset="100%" stopColor={current.bgTint} stopOpacity="0.9" />
          </linearGradient>

          <radialGradient id={`rosetteGrad-${stampValue}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="70%" stopColor={current.light} stopOpacity="0.5" />
            <stop offset="100%" stopColor={current.primary} stopOpacity="0.2" />
          </radialGradient>

          {/* Micro Guilloche Wave Pattern */}
          <pattern id={`guillochePattern-${stampValue}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 0 10 Q 5 0, 10 10 T 20 10 M 0 20 Q 5 10, 10 20 T 20 20"
              fill="none"
              stroke={current.primary}
              strokeWidth="0.5"
              strokeOpacity="0.2"
            />
          </pattern>

          {/* Outer Border Scallop Pattern */}
          <pattern id={`scallopBorder-${stampValue}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="none" />
            <circle cx="8" cy="8" r="7" fill="none" stroke={current.secondary} strokeWidth="0.75" strokeOpacity="0.6" />
            <circle cx="8" cy="8" r="4" fill="none" stroke={current.primary} strokeWidth="0.5" strokeOpacity="0.4" />
          </pattern>
        </defs>

        {/* 1. Base Background with Security Mesh */}
        <rect x="0" y="0" width="1000" height="480" fill={`url(#stampGrad-${stampValue})`} />
        <rect x="20" y="20" width="960" height="440" fill={`url(#guillochePattern-${stampValue})`} />

        {/* 2. Outer Ornate Banknote Guilloche Border Frame */}
        <rect
          x="12"
          y="12"
          width="976"
          height="456"
          fill="none"
          stroke={current.secondary}
          strokeWidth="3.5"
        />
        <rect
          x="18"
          y="18"
          width="964"
          height="444"
          fill="none"
          stroke={current.primary}
          strokeWidth="1.2"
        />

        {/* Inner Scalloped Security Ribbon Border */}
        <rect
          x="24"
          y="24"
          width="952"
          height="432"
          fill="none"
          stroke={current.secondary}
          strokeWidth="0.8"
          strokeDasharray="4,2"
        />

        {/* Four Ornamental Corner Filigrees */}
        <g stroke={current.secondary} fill="none" strokeWidth="1.5">
          {/* Top Left */}
          <path d="M 28 45 Q 45 45 45 28 M 28 55 Q 55 55 55 28 M 28 65 Q 65 65 65 28" />
          {/* Top Right */}
          <path d="M 972 45 Q 955 45 955 28 M 972 55 Q 945 55 945 28 M 972 65 Q 935 65 935 28" />
          {/* Bottom Left */}
          <path d="M 28 435 Q 45 435 45 452 M 28 425 Q 55 425 55 452 M 28 415 Q 65 415 65 452" />
          {/* Bottom Right */}
          <path d="M 972 435 Q 955 435 955 452 M 972 425 Q 945 425 945 452 M 972 415 Q 935 415 935 452" />
        </g>

        {/* 3. Authentic Vertical Perforation / Stitch Line on Left */}
        <line
          x1="100"
          y1="24"
          x2="100"
          y2="456"
          stroke={current.secondary}
          strokeWidth="1.5"
          strokeDasharray="5,4"
          opacity="0.65"
        />

        {/* Stamped Red / Navy Serial Number on Margin */}
        <g transform="translate(42, 85) rotate(-90)">
          <text
            x="0"
            y="0"
            fill="#b91c1c"
            fontSize="14"
            fontFamily="'Courier New', monospace"
            fontWeight="bold"
            letterSpacing="2"
          >
            {stampSerial}
          </text>
        </g>

        {/* 4. Top Header: 'भारतीय गैर न्यायिक' (Devanagari Hindi Title) */}
        <g textAnchor="middle">
          <text
            x="500"
            y="65"
            fill={current.dark}
            fontSize="38"
            fontWeight="900"
            fontFamily="'Noto Serif Devanagari', 'Times New Roman', serif"
            letterSpacing="4"
          >
            भारतीय गैर न्यायिक
          </text>

          {/* Decorative '❖ भारत ❖' Badge */}
          <g transform="translate(500, 94)">
            <rect
              x="-65"
              y="-15"
              width="130"
              height="24"
              rx="4"
              fill={current.dark}
              stroke={current.primary}
              strokeWidth="1"
            />
            <polygon points="-60,-3 -53,-10 -46,-3 -53,4" fill="#ffffff" />
            <text
              x="0"
              y="2"
              fill="#ffffff"
              fontSize="14"
              fontWeight="bold"
              fontFamily="'Noto Serif Devanagari', serif"
              letterSpacing="3"
              textAnchor="middle"
            >
              भारत
            </text>
            <polygon points="46,-3 53,-10 60,-3 53,4" fill="#ffffff" />
          </g>
        </g>

        {/* 5. Left Guilloche Rosette & Values: 'दस रुपये' / 'रु. 10' */}
        <g transform="translate(230, 240)">
          {/* Rosette Background Geometry */}
          <circle cx="0" cy="0" r="95" fill={`url(#rosetteGrad-${stampValue})`} stroke={current.primary} strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="0" cy="0" r="80" fill="none" stroke={current.secondary} strokeWidth="0.8" opacity="0.4" />
          <circle cx="0" cy="0" r="65" fill="none" stroke={current.primary} strokeWidth="0.5" opacity="0.3" />

          {/* Hindi Words: 'दस रुपये' */}
          <text
            x="0"
            y="-22"
            fill={current.dark}
            fontSize="32"
            fontWeight="bold"
            fontFamily="'Noto Serif Devanagari', 'Times New Roman', serif"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            {current.hindiWords}
          </text>

          {/* Hindi Numeral: 'रु. 10' */}
          <text
            x="0"
            y="48"
            fill={current.dark}
            fontSize="54"
            fontWeight="900"
            fontFamily="'Noto Serif Devanagari', 'Times New Roman', serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            {current.hindiNum}
          </text>
        </g>

        {/* 6. Central Roundel: National Emblem of India (Ashok Stambh) */}
        <g transform="translate(500, 250)">
          {/* Outer Sunburst & Foliage Wreath */}
          <circle cx="0" cy="-10" r="105" fill="none" stroke={current.secondary} strokeWidth="2.5" />
          <circle cx="0" cy="-10" r="96" fill={`url(#rosetteGrad-${stampValue})`} stroke={current.primary} strokeWidth="1.2" />

          {/* Decorative Laurel / Acanthus Leaves (Left & Right Flanks) */}
          <g fill={current.secondary} opacity="0.85">
            {/* Left Foliage */}
            <path d="M -90 -10 Q -115 -45 -95 -80 Q -105 -50 -80 -30 Z" />
            <path d="M -85 20 Q -120 0 -95 -30 Q -100 0 -75 10 Z" />
            <path d="M -70 50 Q -105 40 -85 10 Q -85 30 -60 35 Z" />
            <path d="M -45 75 Q -80 75 -60 45 Q -55 60 -35 60 Z" />

            {/* Right Foliage */}
            <path d="M 90 -10 Q 115 -45 95 -80 Q 105 -50 80 -30 Z" />
            <path d="M 85 20 Q 120 0 95 -30 Q 100 0 75 10 Z" />
            <path d="M 70 50 Q 105 40 85 10 Q 85 30 60 35 Z" />
            <path d="M 45 75 Q 80 75 60 45 Q 55 60 35 60 Z" />
          </g>

          {/* Detailed Lion Capital (Ashoka Stambh) Silhouette */}
          <g fill={current.dark} stroke={current.dark}>
            {/* Center Front Lion Head & Mane */}
            <path d="M -16 -68 C -16 -82 16 -82 16 -68 C 22 -60 18 -45 12 -38 C 16 -28 10 -15 0 -15 C -10 -15 -16 -28 -12 -38 C -18 -45 -22 -60 -16 -68 Z" />
            {/* Left Lion Profile */}
            <path d="M -16 -65 C -30 -72 -38 -55 -28 -42 C -24 -35 -18 -30 -16 -25 Z" />
            {/* Right Lion Profile */}
            <path d="M 16 -65 C 30 -72 38 -55 28 -42 C 24 -35 18 -30 16 -25 Z" />

            {/* Pedestal Abacus / Ashoka Base */}
            <rect x="-42" y="-12" width="84" height="18" rx="2" fill={current.dark} />
            {/* Ashoka Chakra Wheel */}
            <circle cx="0" cy="-3" r="7" fill="#ffffff" stroke={current.dark} strokeWidth="1" />
            <circle cx="0" cy="-3" r="2" fill={current.dark} />

            {/* Lower Plinth / Motto Stand */}
            <path d="M -50 8 L 50 8 L 42 28 L -42 28 Z" fill={current.dark} />
            <text
              x="0"
              y="22"
              fill="#ffffff"
              fontSize="9"
              fontWeight="bold"
              fontFamily="'Noto Serif Devanagari', serif"
              textAnchor="middle"
            >
              सत्यमेव जयते
            </text>

            {/* Base Block with 'INDIA' */}
            <rect x="-56" y="30" width="112" height="18" rx="2" fill={current.dark} />
            <text
              x="0"
              y="44"
              fill="#ffffff"
              fontSize="13"
              fontWeight="900"
              fontFamily="'Times New Roman', serif"
              letterSpacing="3"
              textAnchor="middle"
            >
              INDIA
            </text>
          </g>
        </g>

        {/* 7. Right Guilloche Rosette & Values: 'TEN RUPEES' / 'Rs. 10' */}
        <g transform="translate(770, 240)">
          {/* Rosette Background Geometry */}
          <circle cx="0" cy="0" r="95" fill={`url(#rosetteGrad-${stampValue})`} stroke={current.primary} strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="0" cy="0" r="80" fill="none" stroke={current.secondary} strokeWidth="0.8" opacity="0.4" />
          <circle cx="0" cy="0" r="65" fill="none" stroke={current.primary} strokeWidth="0.5" opacity="0.3" />

          {/* English Words: 'TEN RUPEES' */}
          <text
            x="0"
            y="-22"
            fill={current.dark}
            fontSize="28"
            fontWeight="900"
            fontFamily="'Times New Roman', serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            {current.engWords}
          </text>

          {/* English Numeral: 'Rs. 10' */}
          <text
            x="0"
            y="48"
            fill={current.dark}
            fontSize="54"
            fontWeight="900"
            fontFamily="'Times New Roman', serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            {current.engNum}
          </text>
        </g>

        {/* Top Right Serial Stamp & State Reference */}
        <g transform="translate(860, 48)">
          <text
            x="0"
            y="0"
            fill="#b91c1c"
            fontSize="14"
            fontFamily="'Courier New', monospace"
            fontWeight="bold"
            letterSpacing="1.5"
            textAnchor="end"
          >
            {stampSerial}
          </text>
          <text
            x="0"
            y="14"
            fill={current.secondary}
            fontSize="9"
            fontFamily="'Times New Roman', serif"
            fontWeight="bold"
            letterSpacing="1"
            textAnchor="end"
          >
            STATE OF {stampState}
          </text>
        </g>

        {/* 8. Bottom Solid Dark Navy Banner: 'INDIA NON JUDICIAL' */}
        <g transform="translate(500, 422)">
          {/* Main Dark Ribbon Container */}
          <rect
            x="-440"
            y="-22"
            width="880"
            height="44"
            rx="3"
            fill={current.dark}
            stroke={current.primary}
            strokeWidth="1.5"
          />
          {/* Inner Inset Border */}
          <rect
            x="-435"
            y="-18"
            width="870"
            height="36"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          {/* Banner Text */}
          <text
            x="0"
            y="7"
            fill="#ffffff"
            fontSize="26"
            fontWeight="900"
            fontFamily="'Times New Roman', serif"
            letterSpacing="8"
            textAnchor="middle"
          >
            INDIA NON JUDICIAL
          </text>
        </g>
      </svg>
    </div>
  );
};
