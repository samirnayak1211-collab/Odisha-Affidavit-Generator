import React from 'react';
import { DigitalSignatureSettings, AdvocateSignatureMode } from '../types';
import { ShieldCheck, Scale, CheckCircle } from 'lucide-react';

interface AdvocateDigitalSignatureSealProps {
  settings: DigitalSignatureSettings;
  className?: string;
}

export const AdvocateDigitalSignatureSeal: React.FC<AdvocateDigitalSignatureSealProps> = ({
  settings,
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

  const advocateName = settings.advocateName || settings.identifierName || 'Adv. P. K. Patnaik, B.Sc., LL.B.';
  const enrolmentNo = settings.advocateEnrolment || settings.identifierEnrolment || 'O-1045/2012';
  const barAsscn = settings.advocateBarAssociation || 'High Court of Orissa & Dist Bar Asscn';
  const tokenSerial = settings.advocateTokenSerial || 'BAR-OD-DSC-84920-E';
  const mode: AdvocateSignatureMode = settings.advocateSignatureMode || 'advocate_dsc';

  // 1. DIGITAL ADVOCATE DSC TOKEN (IT Act 2000 & Evidence Act 65B Badge)
  if (mode === 'advocate_dsc') {
    return (
      <div className={`border border-blue-800/70 bg-blue-50/40 rounded p-1.5 text-left select-none relative shadow-2xs ${className}`}>
        <div className="flex items-start gap-1.5">
          {/* Badge Icon */}
          <div className="flex-shrink-0 flex flex-col items-center justify-center bg-blue-800 text-white rounded p-1 shadow-2xs mt-0.5">
            <Scale className="w-3.5 h-3.5" />
            <span className="text-[5.5pt] font-black uppercase tracking-tight mt-0.5 text-blue-100">
              ADVOCATE
            </span>
          </div>

          {/* Details */}
          <div className="flex-1 text-[7pt] leading-tight text-slate-900 font-sans">
            <div className="flex items-center justify-between border-b border-blue-300 pb-0.5 mb-1">
              <span className="font-extrabold text-[7.5pt] text-blue-950 uppercase tracking-tight flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-blue-700 inline" />
                DIGITAL ADVOCATE SIGNATURE
              </span>
              <span className="text-[6pt] font-mono font-bold text-blue-900 bg-blue-100/90 px-1 py-0.2 rounded border border-blue-200">
                e-Sign
              </span>
            </div>

            <div className="grid grid-cols-[auto_1fr] gap-x-1 gap-y-0.5 text-[6.5pt]">
              <span className="font-bold text-slate-700">Identified by:</span>
              <span className="font-extrabold text-blue-950">{advocateName}</span>

              <span className="font-bold text-slate-700">Enrolment No:</span>
              <span className="font-mono font-bold text-slate-900">{enrolmentNo} (Bar Council)</span>

              <span className="font-bold text-slate-700">Bar Asscn:</span>
              <span className="text-slate-800 font-medium truncate">{barAsscn}</span>

              <span className="font-bold text-slate-700">Signed Time:</span>
              <span className="font-mono text-slate-700">{currentTimestamp} IST</span>

              <span className="font-bold text-slate-700">Token ID:</span>
              <span className="font-mono text-[6pt] text-blue-900 font-bold">{tokenSerial}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. ADVOCATE CIRCULAR RUBBER STAMP & CURSIVE SIGNATURE
  if (mode === 'advocate_seal') {
    return (
      <div className={`flex flex-col items-start select-none ${className}`}>
        <div className="border border-blue-700/80 bg-blue-50/30 rounded p-1.5 max-w-[210px]">
          {/* Cursive Advocate Signature */}
          <div className="flex justify-center -mb-2">
            <svg viewBox="0 0 180 50" className="w-28 h-8" fill="none" stroke="#1e3a8a" strokeWidth="2">
              <path d="M 15,35 C 10,20 22,10 30,12 C 40,15 35,38 42,42 C 48,28 58,18 68,22 C 75,26 70,42 80,32 C 90,22 105,20 120,28 C 135,32 145,18 160,20" />
              <path d="M 20,44 C 50,47 100,40 160,35" strokeWidth="2" />
            </svg>
          </div>
          <div className="text-center font-serif leading-tight">
            <div className="font-bold text-[8pt] text-blue-950 uppercase tracking-wide">
              {advocateName}
            </div>
            <div className="text-[6.5pt] font-semibold text-blue-900">
              ADVOCATE & LEGAL IDENTIFIER
            </div>
            <div className="text-[6pt] font-mono text-slate-700">
              Enrolment No: {enrolmentNo}
            </div>
            <div className="text-[5.5pt] text-slate-600 truncate">
              {barAsscn}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. LIVE DRAWN ADVOCATE SIGNATURE
  if (mode === 'drawn_canvas' && settings.advocateSignatureDataUrl) {
    return (
      <div className={`flex flex-col items-start select-none ${className}`}>
        <img
          src={settings.advocateSignatureDataUrl}
          alt="Digital Advocate Signature"
          className="max-h-12 max-w-[160px] object-contain"
        />
        <div className="font-sans leading-tight mt-0.5 text-left">
          <div className="font-bold text-[7.5pt] text-blue-950 uppercase">
            {advocateName}
          </div>
          <div className="text-[6.5pt] font-mono text-slate-700">
            Advocate (Enrolment: {enrolmentNo})
          </div>
        </div>
      </div>
    );
  }

  // 4. CUSTOM UPLOADED ADVOCATE STAMP IMAGE
  if (mode === 'custom_image' && (settings.advocateCustomSealUrl || settings.advocateSignatureDataUrl)) {
    const src = settings.advocateCustomSealUrl || settings.advocateSignatureDataUrl;
    return (
      <div className={`flex flex-col items-start select-none ${className}`}>
        <img
          src={src || ''}
          alt="Advocate Official Seal"
          className="max-h-16 max-w-[180px] object-contain"
        />
      </div>
    );
  }

  // 5. BLANK PEN UNDERLINE (Standard Manual Signing)
  return (
    <div className={`text-left text-[8pt] ${className}`}>
      <div className="h-4"></div>
      <div className="font-mono text-slate-700">________________________</div>
      <div className="font-bold text-[8pt] text-slate-900 uppercase">
        ADVOCATE / IDENTIFIER
      </div>
      <div className="text-[7pt] text-slate-700">
        Name: <span className="font-semibold">{advocateName}</span>
      </div>
      <div className="text-[6.5pt] text-slate-600">
        Enrolment No: <span className="font-mono font-medium">{enrolmentNo}</span>
      </div>
    </div>
  );
};
