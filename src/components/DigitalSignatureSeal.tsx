import React from 'react';
import { DigitalSignatureSettings, AttestationAuthority } from '../types';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

interface DigitalSignatureSealProps {
  settings: DigitalSignatureSettings;
  authType: AttestationAuthority;
  deponentName: string;
  verifiedPlace: string;
  verifiedDateFormatted: string;
  tahasilPlace?: string;
  tahasildarDesignation?: string;
  customSignatureUrl?: string | null;
  className?: string;
}

export const DigitalSignatureSeal: React.FC<DigitalSignatureSealProps> = ({
  settings,
  authType,
  deponentName,
  verifiedPlace,
  verifiedDateFormatted,
  tahasilPlace = 'Mohana, Gajapati',
  tahasildarDesignation = 'Addl. Tahasildar & Executive Magistrate',
  customSignatureUrl,
  className = ''
}) => {
  const currentTimestamp = new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const locationText = settings.location || (tahasilPlace ? `${tahasilPlace}, Odisha` : `${verifiedPlace || 'Mohana, Gajapati'}, Odisha`);
  const effectiveSignatory = settings.signatoryName || tahasildarDesignation || 'Addl. Tahasildar & Executive Magistrate';
  const certificateSerial = settings.certificateSerial || 'DSC-OD-REV-2026-94819';
  const issuerText = settings.issuerAuthority || 'NIC / e-District Odisha CA-2026';

  // 1. DIGITAL DSC MODE (e-District Odisha / Govt of Odisha Green Verified Box)
  if (settings.mode === 'digital_dsc') {
    return (
      <div className={`border-2 border-emerald-700/80 bg-emerald-50/40 rounded-xs p-2 text-left select-none relative shadow-2xs ${className}`}>
        <div className="flex items-start gap-2">
          {/* Green Checkmark Badge */}
          <div className="flex-shrink-0 flex flex-col items-center justify-center bg-emerald-600 text-white rounded p-1 shadow-2xs mt-0.5">
            <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
            <span className="text-[6.5pt] font-black uppercase tracking-tighter leading-none mt-0.5">
              VERIFIED
            </span>
          </div>

          {/* Certificate Metadata */}
          <div className="flex-1 text-[7.5pt] leading-tight text-slate-900 font-sans">
            <div className="flex items-center justify-between border-b border-emerald-600/30 pb-0.5 mb-1">
              <span className="font-extrabold text-[8.5pt] text-emerald-950 uppercase tracking-tight flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 inline" />
                DIGITALLY SIGNED DOCUMENT
              </span>
              <span className="text-[6.5pt] font-mono font-bold text-emerald-900 bg-emerald-100/90 px-1 py-0.2 rounded border border-emerald-300">
                IT ACT 2000 VALID
              </span>
            </div>

            <div className="grid grid-cols-[auto_1fr] gap-x-1 gap-y-0.5 text-[7pt]">
              <span className="font-bold text-slate-700">Digitally signed by:</span>
              <span className="font-extrabold text-slate-950">{effectiveSignatory}</span>

              <span className="font-bold text-slate-700">Designation:</span>
              <span className="font-medium text-slate-800">{settings.designation || 'Executive Magistrate & Addl. Tahasildar'}</span>

              <span className="font-bold text-slate-700">Date & Time:</span>
              <span className="font-mono text-slate-800">{currentTimestamp} IST</span>

              <span className="font-bold text-slate-700">Location:</span>
              <span className="text-slate-800 font-medium">{locationText}</span>

              <span className="font-bold text-slate-700">DSC Serial:</span>
              <span className="font-mono text-[6.5pt] text-emerald-900 font-bold">{certificateSerial} ({issuerText})</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. LIVE DRAWN CANVAS SIGNATURE
  if (settings.mode === 'drawn_canvas' && settings.officialSignatureDataUrl) {
    return (
      <div className={`flex flex-col items-center justify-center select-none ${className}`}>
        <img
          src={settings.officialSignatureDataUrl}
          alt="Digital Hand Signature"
          className="max-h-16 max-w-[200px] object-contain"
        />
        <div className="text-center font-sans leading-tight mt-1">
          <div className="font-bold text-[8.5pt] text-slate-900 uppercase">
            {effectiveSignatory}
          </div>
          <div className="text-[7.5pt] font-semibold text-slate-700">
            {locationText}
          </div>
        </div>
      </div>
    );
  }

  // 3. CUSTOM UPLOADED IMAGE / RUBBER SEAL
  if (settings.mode === 'custom_image' && (customSignatureUrl || settings.officialSignatureDataUrl)) {
    const src = customSignatureUrl || settings.officialSignatureDataUrl;
    return (
      <div className={`flex flex-col items-center justify-center select-none ${className}`}>
        <img
          src={src || ''}
          alt="Official Signature & Seal"
          className="max-h-20 max-w-[220px] object-contain"
        />
      </div>
    );
  }

  // 4. NOTARY EMBOSSED GOLDEN/RED BADGE
  if (settings.mode === 'notary_embossed' || authType === 'notary' || authType === 'witnesses_notary') {
    return (
      <div className={`border border-amber-800/60 bg-amber-50/40 rounded p-1.5 text-center select-none ${className}`}>
        {/* SVG Cursive Signature */}
        <div className="flex justify-center -mb-2">
          <svg viewBox="0 0 200 60" className="w-32 h-10" fill="none" stroke="#0f172a" strokeWidth="2">
            <path d="M 20,45 C 15,30 25,12 35,15 C 45,18 40,42 45,50 C 48,35 60,25 70,30 C 78,35 72,52 85,38 C 95,28 110,25 125,32 C 140,38 150,22 170,25" />
            <path d="M 25,52 C 60,55 120,48 180,40" strokeWidth="2.2" />
          </svg>
        </div>
        <div className="font-serif font-bold text-[9pt] text-amber-950 uppercase tracking-wide">
          ADVOCATE & NOTARY PUBLIC
        </div>
        <div className="text-[7.5pt] font-semibold text-amber-900">
          GOVT. OF ODISHA / INDIA • REGD NO. {settings.certificateSerial || 'ON-2024/918'}
        </div>
        <div className="text-[7pt] text-slate-600">
          {locationText} • Appointed under Notaries Act, 1952
        </div>
      </div>
    );
  }

  // 5. TAHASILDAR / EXECUTIVE MAGISTRATE CLASSIC RUBBER STAMP
  if (settings.mode === 'tahasildar_rubber' || authType === 'tahasildar' || authType === 'magistrate') {
    const placeUpper = (tahasilPlace || verifiedPlace || 'MOHANA, GAJAPATI').toUpperCase();
    const placeDetail = tahasilPlace.includes('Dist') 
      ? tahasilPlace 
      : `${tahasilPlace.split(',')[0]?.trim() || 'Mohana'}, Dist: ${tahasilPlace.split(',')[1]?.trim() || 'Gajapati'}`;

    return (
      <div className={`relative flex flex-col items-center justify-center select-none py-1 px-2 ${className}`}>
        {/* Hand-drawn Realistic SVG Signature Overlay */}
        <div className="relative -mb-4 z-10 opacity-95">
          <svg
            viewBox="0 0 240 90"
            className="w-36 h-14 transform -rotate-2"
            fill="none"
            stroke="#111827"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 25,60 C 20,40 32,15 45,18 C 55,20 48,55 52,65 C 55,45 68,32 78,38 C 88,44 80,68 95,50 C 105,38 120,35 135,42 C 145,47 150,60 162,45 C 172,32 185,25 200,28 C 215,31 220,52 230,48" />
            <path d="M 40,25 C 42,10 50,8 55,14 C 60,22 48,45 60,55" strokeWidth="2" />
            <path d="M 85,28 C 95,12 110,18 105,35" strokeWidth="1.8" />
            <path d="M 155,22 C 165,10 178,16 172,32" strokeWidth="1.8" />
            <path d="M 30,68 C 70,72 130,62 195,54 C 215,52 225,48 232,45" strokeWidth="2.4" />
          </svg>
        </div>

        {/* Typed Magistrate Header */}
        <div className="text-center font-sans tracking-wider leading-tight">
          <div className="font-extrabold text-[9pt] text-slate-900 uppercase">
            EXECUTIVE MAGISTRATE
          </div>
          <div className="font-bold text-[8pt] text-slate-800 uppercase">
            {placeUpper}
          </div>
        </div>

        {/* Authentic Violet Rubber Stamp Box */}
        <div className="mt-1 text-center font-sans leading-tight border border-indigo-900/50 rounded px-2 py-0.5 bg-indigo-50/40 transform rotate-[-0.5deg]">
          <div className="font-bold text-[8.5pt] text-[#2c2378] tracking-tight">
            {tahasildarDesignation || 'Addl. Tahasildar & Executive Magistrate'}
          </div>
          <div className="font-semibold text-[7.5pt] text-[#2c2378] tracking-normal">
            {placeDetail}
          </div>
        </div>
      </div>
    );
  }

  // 6. BLANK PHYSICAL PEN LINE
  return (
    <div className={`text-center text-[8.5pt] ${className}`}>
      <div className="h-6"></div>
      <div className="font-mono text-slate-700">__________________________________________</div>
      <div className="font-bold text-[8.5pt] uppercase text-slate-900">
        {effectiveSignatory}
      </div>
      <div className="text-[7.5pt] text-slate-600">
        {locationText}
      </div>
      <div className="text-[7pt] text-slate-400">(Official Judicial Seal & Manual Signature)</div>
    </div>
  );
};
