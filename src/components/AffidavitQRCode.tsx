import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { AffidavitFormData, QRCodeSettings } from '../types';
import { generateDocRefNumber, generateQRPayload } from '../utils/qrUtils';
import { QrCode, ShieldCheck } from 'lucide-react';

interface AffidavitQRCodeProps {
  formData: AffidavitFormData;
  qrSettings: QRCodeSettings;
  compact?: boolean;
  onOpenScanModal?: () => void;
}

export const AffidavitQRCode: React.FC<AffidavitQRCodeProps> = ({
  formData,
  qrSettings,
  compact = false,
  onOpenScanModal
}) => {
  if (!qrSettings.enabled) return null;

  const docRef = generateDocRefNumber(formData);
  const payload = generateQRPayload(formData, qrSettings);
  const size = qrSettings.sizePx || 76;

  return (
    <div 
      className={`border border-slate-300 rounded-sm bg-white p-1.5 flex flex-col items-center justify-center text-center shadow-2xs select-none transition-all ${
        compact ? 'max-w-[120px]' : 'max-w-[150px]'
      }`}
      title="Click to preview QR code verification payload"
      onClick={onOpenScanModal}
    >
      <div className="bg-white p-0.5 rounded">
        <QRCodeSVG
          value={payload}
          size={size}
          level="M"
          includeMargin={false}
          bgColor="#FFFFFF"
          fgColor="#0f172a"
        />
      </div>

      <div className="mt-1 leading-tight w-full">
        <div className="flex items-center justify-center gap-1 text-[6.5pt] font-black text-slate-800 uppercase tracking-tighter">
          <ShieldCheck className="w-2.5 h-2.5 text-blue-700 inline" />
          <span>DOC VERIFICATION</span>
        </div>
        <div className="font-mono text-[6pt] font-bold text-slate-600 truncate px-0.5 mt-0.5">
          {docRef}
        </div>
      </div>
    </div>
  );
};
