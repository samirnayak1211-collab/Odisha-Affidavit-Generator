import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { AffidavitFormData, QRCodeSettings } from '../types';
import { generateDocRefNumber, generateQRPayload } from '../utils/qrUtils';
import { 
  X, 
  ShieldCheck, 
  Copy, 
  Check, 
  QrCode, 
  FileCheck2, 
  Calendar, 
  User, 
  MapPin, 
  Hash, 
  Building2 
} from 'lucide-react';

interface QRScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: AffidavitFormData;
  qrSettings: QRCodeSettings;
}

export const QRScanModal: React.FC<QRScanModalProps> = ({
  isOpen,
  onClose,
  formData,
  qrSettings
}) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;

  const docRef = generateDocRefNumber(formData);
  const payload = generateQRPayload(formData, qrSettings);

  const handleCopy = () => {
    navigator.clipboard.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-blue-800 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-700/80 p-2 rounded-lg">
              <QrCode className="w-5 h-5 text-blue-100" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">QR Code Verification Inspector</h3>
              <p className="text-xs text-blue-200 font-mono">{docRef}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-200 hover:text-white p-1 rounded-lg hover:bg-blue-700/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* QR Code display & Quick stats */}
          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-200 flex-shrink-0">
              <QRCodeSVG
                value={payload}
                size={128}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#0f172a"
              />
            </div>

            <div className="space-y-1.5 text-xs text-slate-700 w-full">
              <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                <span>Legally Formatted Security Hash</span>
              </div>
              <div className="text-[11px] text-slate-500">
                This QR code is generated dynamically from the affidavit parameters (Registration No, Date, Deponent, Location).
              </div>
              <div className="pt-1 flex flex-wrap gap-1.5 font-mono text-[10px]">
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">
                  {formData.regNo || 'NO-REG'}
                </span>
                <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-bold">
                  {formData.verifiedDate || 'NO-DATE'}
                </span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                  VALIDATED
                </span>
              </div>
            </div>
          </div>

          {/* Decoded Data Preview */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              Decoded Verification Payload (Scanner Output)
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200 font-medium">
              <div className="flex items-start gap-1.5">
                <Hash className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Reg / Cert No.</span>
                  <span className="font-bold text-slate-800">{formData.regNo || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-start gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Affirmation Date</span>
                  <span className="font-bold text-slate-800">{formData.verifiedDate || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-start gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Deponent Name</span>
                  <span className="font-bold text-slate-800">{formData.deponentName || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Verification Place</span>
                  <span className="font-bold text-slate-800">{formData.verifiedPlace || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Raw Text Box */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Raw QR Code Data String
              </label>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied!' : 'Copy String'}</span>
              </button>
            </div>
            <pre className="p-3 bg-slate-900 text-emerald-400 rounded-lg text-[10.5px] font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto border border-slate-800 max-h-32">
              {payload}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-3 flex justify-between items-center">
          <span className="text-[11px] text-slate-500 font-medium">
            Standard ISO/IEC 18004 2D Barcode
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
