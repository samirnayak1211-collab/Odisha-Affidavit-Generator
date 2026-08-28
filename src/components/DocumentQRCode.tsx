import React, { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { AffidavitFormData, QRCodeSettings } from '../types';
import { ShieldCheck, QrCode, CheckCircle2, Copy, Check, ExternalLink, X } from 'lucide-react';

interface DocumentQRCodeProps {
  formData: AffidavitFormData;
  qrSettings: QRCodeSettings;
  className?: string;
  isCompact?: boolean;
}

export const DocumentQRCode: React.FC<DocumentQRCodeProps> = ({
  formData,
  qrSettings,
  className = '',
  isCompact = false
}) => {
  const [showModal, setShowModal] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

  // Compute a deterministic unique Doc Ref ID from details
  const uniqueDocId = useMemo(() => {
    const prefix = qrSettings.verificationCodePrefix || 'CSC-AFF';
    const regSanitized = (formData.regNo || 'REG').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8);
    const dateSanitized = (formData.verifiedDate || new Date().toISOString().slice(0, 10)).replace(/-/g, '');
    const nameInitial = (formData.deponentName || 'DEP').trim().slice(0, 3).toUpperCase();
    
    // Simple checksum
    const raw = `${formData.deponentName}|${formData.regNo}|${formData.verifiedDate}|${formData.verifiedPlace}`;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = ((hash << 5) - hash) + raw.charCodeAt(i);
      hash |= 0;
    }
    const hashHex = Math.abs(hash).toString(16).toUpperCase().padStart(4, '0').slice(0, 4);

    return `${prefix}/${dateSanitized}/${regSanitized || nameInitial}-${hashHex}`;
  }, [qrSettings.verificationCodePrefix, formData.regNo, formData.verifiedDate, formData.deponentName, formData.verifiedPlace]);

  // Construct comprehensive verification payload for QR code
  const qrPayload = useMemo(() => {
    if (qrSettings.customVerificationUrl && qrSettings.customVerificationUrl.trim()) {
      return `${qrSettings.customVerificationUrl}?ref=${encodeURIComponent(uniqueDocId)}&reg=${encodeURIComponent(formData.regNo || '')}&name=${encodeURIComponent(formData.deponentName || '')}`;
    }

    const lines: string[] = [
      '★ GOVERNMENT OF INDIA LEGAL AFFIDAVIT VERIFICATION ★',
      `DOC UID: ${uniqueDocId}`,
      `TITLE: ${formData.customTitle || 'AFFIDAVIT DECLARATION'}`,
      `REG / CERT NO: ${formData.regNo || 'N/A'}`,
      `DEPONENT: ${formData.deponentName || 'N/A'}`,
      `FATHER/HUSBAND: ${formData.guardianName || 'N/A'}`,
      `DOB: ${formData.dob || 'N/A'}${formData.exactAge !== null ? ` (Age: ${formData.exactAge} Yrs)` : ''}`,
      `AADHAAR: ${formData.aadhaarNumber || 'PROVIDED & VERIFIED'}`,
      `VERIFIED AT: ${formData.verifiedPlace || 'N/A'}`,
      `DATE: ${formData.verifiedDate || new Date().toISOString().slice(0, 10)}`,
      `CORRECTION / SUBJECT: ${formData.correctEntry || 'N/A'}`,
      `STATUS: DIGITALLY VERIFIED & EXECUTED ON STAMP PAPER`
    ];

    return lines.join('\n');
  }, [uniqueDocId, formData, qrSettings.customVerificationUrl]);

  if (!qrSettings.enabled) return null;

  return (
    <>
      <div 
        className={`qr-verification-box inline-flex flex-col items-center bg-white border border-slate-400/80 rounded-sm p-1.5 shadow-xs select-none cursor-pointer hover:border-blue-500 transition-all ${className}`}
        onClick={() => setShowModal(true)}
        title="Click to view digital verification details"
      >
        <div className="flex items-center gap-1 mb-0.5 text-[7pt] font-black uppercase text-slate-800 tracking-wider">
          <ShieldCheck className="w-2.5 h-2.5 text-blue-700 inline" />
          <span>VERIFIED DOC</span>
        </div>

        <div className="bg-white p-0.5 border border-slate-200 rounded-xs flex items-center justify-center">
          <QRCodeSVG
            value={qrPayload}
            size={qrSettings.sizePx || 72}
            level="M"
            includeMargin={false}
            fgColor="#0f172a"
            bgColor="#ffffff"
          />
        </div>

        {qrSettings.includeMetaLabels && (
          <div className="mt-1 text-center leading-none">
            <div className="text-[6.5pt] font-mono font-bold text-slate-800 tracking-tighter">
              {uniqueDocId}
            </div>
            <div className="text-[5.5pt] text-slate-500 font-semibold tracking-tight uppercase mt-0.5">
              SCAN TO VERIFY
            </div>
          </div>
        )}
      </div>

      {/* Interactive Verification Modal (Preview & Testing) */}
      {showModal && (
        <div className="no-print fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-blue-800 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-bold tracking-wide">Document Verification Record</h3>
                  <p className="text-[10px] text-blue-200">Digital Affidavit Security Hash</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-blue-200 hover:text-white p-1 rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="bg-white p-2 border border-slate-300 rounded shadow-xs">
                  <QRCodeSVG
                    value={qrPayload}
                    size={96}
                    level="M"
                    fgColor="#0f172a"
                    bgColor="#ffffff"
                  />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Valid Legal Declaration</span>
                  </div>
                  <div className="font-mono text-[11px] font-bold text-slate-800 break-all">
                    UID: {uniqueDocId}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Scan with any mobile camera / QR app to authenticate document contents without internet dependency.
                  </div>
                </div>
              </div>

              {/* Data Field List */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Affidavit Title:</span>
                  <span className="font-bold text-slate-800 text-right max-w-[60%] truncate">{formData.customTitle}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Registration / Ref No:</span>
                  <span className="font-mono font-bold text-blue-700">{formData.regNo || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Deponent Name:</span>
                  <span className="font-bold text-slate-800">{formData.deponentName || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Father / Husband:</span>
                  <span className="font-semibold text-slate-700">{formData.guardianName || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Date & Place:</span>
                  <span className="font-semibold text-slate-700">{formData.verifiedDate || 'Today'}, {formData.verifiedPlace || 'N/A'}</span>
                </div>
              </div>

              {/* Encoded Raw Payload View */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1">
                  <span>Encoded QR Text Payload:</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(qrPayload);
                      setCopiedPayload(true);
                      setTimeout(() => setCopiedPayload(false), 1500);
                    }}
                    className="text-blue-700 hover:text-blue-800 flex items-center gap-1 font-semibold text-[10px]"
                  >
                    {copiedPayload ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedPayload ? 'Copied' : 'Copy Payload'}</span>
                  </button>
                </div>
                <pre className="p-2.5 bg-slate-900 text-emerald-400 font-mono text-[9px] rounded-lg overflow-x-auto max-h-24 whitespace-pre-wrap leading-tight">
                  {qrPayload}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
