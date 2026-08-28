import React from 'react';

interface TahasildarSignatureStampProps {
  customSignatureUrl?: string | null;
  tahasilPlace?: string;
  tahasildarDesignation?: string;
  className?: string;
}

export const TahasildarSignatureStamp: React.FC<TahasildarSignatureStampProps> = ({
  customSignatureUrl,
  tahasilPlace = 'Mohana, Gajapati',
  tahasildarDesignation = 'Addl. Tahasildar & Executive Magistrate',
  className = ''
}) => {
  if (customSignatureUrl) {
    return (
      <div className={`flex flex-col items-center justify-center select-none ${className}`}>
        <img
          src={customSignatureUrl}
          alt="Official Signature & Seal"
          className="max-h-24 max-w-[220px] object-contain"
        />
      </div>
    );
  }

  // Parse location line
  const placeUpper = (tahasilPlace || 'MOHANA, GAJAPATI').toUpperCase();
  const placeDetail = tahasilPlace.includes('Dist') 
    ? tahasilPlace 
    : `${tahasilPlace.split(',')[0]?.trim() || 'Mohana'}, Dist: ${tahasilPlace.split(',')[1]?.trim() || 'Gajapati'}`;

  return (
    <div className={`relative flex flex-col items-center justify-center select-none py-1 px-2 ${className}`}>
      {/* Hand-drawn Realistic SVG Signature Overlay */}
      <div className="relative -mb-4 z-10 opacity-95">
        <svg
          viewBox="0 0 240 90"
          className="w-40 h-16 transform -rotate-2"
          fill="none"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Main cursive flourish signature loop */}
          <path d="M 25,60 C 20,40 32,15 45,18 C 55,20 48,55 52,65 C 55,45 68,32 78,38 C 88,44 80,68 95,50 C 105,38 120,35 135,42 C 145,47 150,60 162,45 C 172,32 185,25 200,28 C 215,31 220,52 230,48" />
          {/* Sharp top loops & cross stroke */}
          <path d="M 40,25 C 42,10 50,8 55,14 C 60,22 48,45 60,55" strokeWidth="2" />
          <path d="M 85,28 C 95,12 110,18 105,35" strokeWidth="1.8" />
          <path d="M 155,22 C 165,10 178,16 172,32" strokeWidth="1.8" />
          {/* Underlying long sweep underline tail */}
          <path d="M 30,68 C 70,72 130,62 195,54 C 215,52 225,48 232,45" strokeWidth="2.4" />
          <path d="M 120,62 C 145,68 175,70 210,65" strokeWidth="1.5" strokeDasharray="1,1" />
        </svg>
      </div>

      {/* 1. Black Typed Magistrate Text */}
      <div className="text-center font-sans tracking-wider leading-tight">
        <div className="font-extrabold text-[9.5pt] text-slate-900 uppercase">
          EXECUTIVE MAGISTRATE
        </div>
        <div className="font-bold text-[8.5pt] text-slate-800 uppercase">
          {placeUpper}
        </div>
      </div>

      {/* 2. Authentic Purple/Violet Rubber Stamp Block */}
      <div className="mt-1 text-center font-sans leading-tight border border-indigo-900/40 rounded px-2 py-0.5 bg-indigo-50/30 transform rotate-[-0.5deg]">
        <div className="font-bold text-[9pt] text-[#2c2378] tracking-tight">
          {tahasildarDesignation || 'Addl. Tahasildar & Executive Magistrate'}
        </div>
        <div className="font-semibold text-[8pt] text-[#2c2378] tracking-normal">
          {placeDetail}
        </div>
      </div>
    </div>
  );
};
