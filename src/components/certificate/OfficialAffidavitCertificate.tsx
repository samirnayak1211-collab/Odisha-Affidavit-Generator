import React, { useMemo } from 'react';
import { 
  AffidavitFormData, 
  AffidavitTemplate, 
  StampSettings, 
  TypographySettings, 
  QRCodeSettings, 
  DigitalSignatureSettings 
} from '../../types';
import { WorkflowApplication } from '../../types/workflow';
import { StampHeader } from '../StampHeader';
import { AttestationBlock } from '../AttestationBlock';
import { AffidavitQRCode } from '../AffidavitQRCode';
import { ShieldCheck, CheckCircle2, Award, QrCode } from 'lucide-react';

interface OfficialAffidavitCertificateProps {
  application?: WorkflowApplication | null;
  formData: AffidavitFormData;
  template: AffidavitTemplate;
  stampSettings: StampSettings;
  typography: TypographySettings;
  qrSettings: QRCodeSettings;
  digitalSignature?: DigitalSignatureSettings;
  certificateNo?: string;
  id?: string;
  onOpenScanModal?: () => void;
  onOpenSignatureModal?: (target?: 'deponent' | 'advocate' | 'official') => void;
}

export const OfficialAffidavitCertificate: React.FC<OfficialAffidavitCertificateProps> = ({
  application,
  formData,
  template,
  stampSettings,
  typography,
  qrSettings,
  digitalSignature,
  certificateNo,
  id = 'certificatePrintArea',
  onOpenScanModal,
  onOpenSignatureModal,
}) => {
  const effectiveCertNo = 
    certificateNo || 
    application?.certificateNo || 
    formData.regNo || 
    `CERT-OD-REV-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  const effectiveAppId = application?.id || 'AFF-2026-1045';

  // Format verified date
  const verifiedDateFormatted = useMemo(() => {
    if (formData.verifiedDate) {
      const d = new Date(formData.verifiedDate);
      return d.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    return new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' });
  }, [formData.verifiedDate]);

  // Format DOB
  const dobFormatted = useMemo(() => {
    if (formData.dob) {
      const d = new Date(formData.dob);
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }
    return '';
  }, [formData.dob]);

  // Process and replace tags in clauses
  const parsedClauses = useMemo(() => {
    if (!formData.clausesText) return [];
    const lines = formData.clausesText
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 0);

    return lines.map((line) => {
      const cleanLine = line.replace(/^\(?\d+[\.\)]\s*/, '');
      return cleanLine;
    });
  }, [formData.clausesText]);

  const headingTitle = formData.customTitle || template.title;

  return (
    <div
      id={id}
      className={`a4-sheet-container bg-white shadow-2xl relative flex flex-col justify-between text-slate-950 print:shadow-none ${
        typography.fontFamily === 'serif' ? 'font-legal-serif' : 'font-legal-sans'
      }`}
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '10mm 15mm 10mm 15mm',
        boxSizing: 'border-box',
        fontSize: `${typography.fontSizePt || 10.5}pt`,
        lineHeight: typography.lineHeight || 1.5,
        backgroundColor: '#ffffff',
      }}
    >
      {/* 1. ORNATE GOVT SECURITY BORDER */}
      <div className="absolute inset-[6mm] border-[3px] border-slate-900 pointer-events-none rounded-xs">
        <div className="absolute inset-[1.5mm] border border-amber-600/70 border-dashed"></div>
        {/* Corner Ornaments */}
        <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-amber-600 bg-white flex items-center justify-center text-[7px] font-bold text-amber-800">◆</div>
        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-amber-600 bg-white flex items-center justify-center text-[7px] font-bold text-amber-800">◆</div>
        <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-amber-600 bg-white flex items-center justify-center text-[7px] font-bold text-amber-800">◆</div>
        <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-amber-600 bg-white flex items-center justify-center text-[7px] font-bold text-amber-800">◆</div>
      </div>

      {/* 2. SECURITY WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.035] rotate-[-35deg] z-0 overflow-hidden">
        <div className="text-center font-black tracking-widest text-slate-900 leading-tight">
          <div className="text-7xl uppercase">ODISHA e-AFFIDAVIT</div>
          <div className="text-4xl mt-2 uppercase">GOVERNMENT OF ODISHA • REVENUE DEPARTMENT</div>
          <div className="text-2xl mt-1 uppercase font-mono">DIGITALLY ATTESTED • SEC 65B EVIDENCE ACT</div>
        </div>
      </div>

      {/* 3. MAIN CERTIFICATE CONTENT AREA */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        
        {/* TOP SECTION */}
        <div>
          {/* A. Official State Header Band */}
          <div className="border-b-2 border-slate-900 pb-2 mb-2">
            <div className="flex items-center justify-between gap-3">
              
              {/* Left: State Emblem / Ashok Stambh representation */}
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full border-2 border-slate-800 bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col items-center justify-center text-center p-0.5 shadow-2xs">
                  <div className="text-[7px] font-black text-amber-900 leading-none">सत्यमेव जयते</div>
                  <div className="text-[14px] leading-none my-0.5">🏛️</div>
                  <div className="text-[6px] font-extrabold text-slate-800 tracking-tighter uppercase">ODISHA</div>
                </div>
                <div className="text-left leading-tight">
                  <div className="text-[8.5pt] font-black text-slate-900 tracking-wider uppercase font-serif">
                    GOVERNMENT OF ODISHA (ओडिशा सरकार)
                  </div>
                  <div className="text-[7.5pt] font-bold text-amber-900 uppercase">
                    Revenue & Disaster Management Department
                  </div>
                  <div className="text-[6.5pt] text-slate-600 font-mono">
                    e-District Portal • Digital Attestation Service
                  </div>
                </div>
              </div>

              {/* Right: Verified Certificate Badge */}
              <div className="text-right flex flex-col items-end">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-500 rounded text-[7.5pt] font-extrabold shadow-2xs">
                  <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                  <span>OFFICIALLY ATTESTED e-AFFIDAVIT</span>
                </div>
                <div className="text-[7pt] font-mono text-slate-700 mt-0.5">
                  Cert. No: <strong className="text-slate-900 font-bold">{effectiveCertNo}</strong>
                </div>
                <div className="text-[6.5pt] font-mono text-slate-500">
                  App ID: <strong>{effectiveAppId}</strong>
                </div>
              </div>

            </div>
          </div>

          {/* B. Non-Judicial Stamp Paper Simulation Header */}
          {stampSettings.showStampInPreview && (
            <div className="mb-2">
              <StampHeader
                stampValue={stampSettings.stampValue || 10}
                customStampUrl={stampSettings.customStampUrl}
                stampSerial={stampSettings.stampSerial || application?.certificateNo || `AA ${effectiveCertNo.slice(-6)}`}
                stampState={stampSettings.stampState || 'ODISHA'}
              />
            </div>
          )}

          {/* C. Physical Stamp Spacing if configured */}
          {stampSettings.topSpaceInches > 0 && (
            <div 
              className="w-full relative transition-all"
              style={{ height: `${stampSettings.topSpaceInches}in` }}
            >
              <div className="no-print absolute inset-x-0 bottom-0 border-b border-dashed border-blue-300 flex items-center justify-center opacity-70">
                <span className="bg-blue-50 text-blue-700 text-[9px] px-2 py-0.5 rounded font-mono font-bold">
                  ↑ {stampSettings.topSpaceInches} in Physical Stamp Clearance Margin ↑
                </span>
              </div>
            </div>
          )}

          {/* D. Document Title with Top QR Code */}
          <div className="relative mb-2 mt-1 flex items-start justify-between">
            {qrSettings.enabled && qrSettings.position === 'top_left' && (
              <div className="mr-2 flex-shrink-0 cursor-pointer" onClick={() => onOpenScanModal?.()}>
                <AffidavitQRCode
                  formData={formData}
                  qrSettings={qrSettings}
                  compact
                  onOpenScanModal={onOpenScanModal}
                />
              </div>
            )}
            <div className="flex-1 text-center font-bold text-[12pt] underline decoration-1 underline-offset-4 tracking-wide uppercase font-legal-heading">
              {headingTitle}
            </div>
            {qrSettings.enabled && qrSettings.position === 'top_right' && (
              <div className="ml-2 flex-shrink-0 cursor-pointer" onClick={() => onOpenScanModal?.()}>
                <AffidavitQRCode
                  formData={formData}
                  qrSettings={qrSettings}
                  compact
                  onOpenScanModal={onOpenScanModal}
                />
              </div>
            )}
          </div>

          {/* E. Deponent Formal Legal Introduction */}
          <div className="text-justify mb-2 leading-relaxed text-[10pt]">
            <p>
              I, <strong>{formData.deponentName || '________________________'}</strong>
              {formData.exactAge !== null ? (
                <span>, aged about <strong>{formData.exactAge} years</strong></span>
              ) : ''}
              {dobFormatted ? (
                <span> (DOB: <strong>{dobFormatted}</strong>)</span>
              ) : ''}
              {formData.aadhaarNumber ? (
                <span>, holding Aadhaar No. <strong className="font-mono font-bold text-slate-900">{formData.aadhaarNumber}</strong></span>
              ) : ''}
              , {formData.relationType} of <strong>{formData.guardianName || '________________________'}</strong>, residing at <strong>{formData.fullAddress || '________________________________________________'}</strong>, do hereby solemnly affirm and state on oath as under:-
            </p>
          </div>

          {/* F. Numbered Legal Clauses */}
          <div className="mb-2 text-[9.5pt]">
            <ol className="list-decimal list-outside ml-6 space-y-1.5 text-justify">
              {parsedClauses.map((clause, idx) => {
                if (clause.includes('[LEGAL_HEIRS_TABLE]')) {
                  const heirs = (formData.legalHeirs && formData.legalHeirs.length > 0)
                    ? formData.legalHeirs
                    : [
                        { id: '1', name: formData.deponentName || 'SABITA NAYAK', age: '48 Years', relation: 'Wife / Widow', maritalStatus: 'Married' }
                      ];

                  return (
                    <li key={idx} className="pl-1 list-none -ml-6 my-2">
                      <div className="border border-slate-800 rounded-xs overflow-hidden shadow-2xs">
                        <table className="w-full text-left border-collapse text-[8pt] leading-tight">
                          <thead>
                            <tr className="bg-slate-100 font-bold border-b border-slate-800 text-slate-900 uppercase">
                              <th className="border-r border-slate-700 px-2 py-1 text-center w-8">Sl.</th>
                              <th className="border-r border-slate-700 px-2 py-1">Name of Surviving Legal Heir</th>
                              <th className="border-r border-slate-700 px-2 py-1 text-center w-28">Relationship</th>
                              <th className="border-r border-slate-700 px-2 py-1 text-center w-16">Age</th>
                              <th className="px-2 py-1 text-center w-24">Marital Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {heirs.map((heir, hIdx) => (
                              <tr key={heir.id || hIdx} className={`border-b border-slate-300 ${hIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}`}>
                                <td className="border-r border-slate-700 px-2 py-1 text-center font-mono font-bold">{hIdx + 1}.</td>
                                <td className="border-r border-slate-700 px-2 py-1 font-bold text-slate-900">{heir.name || '—'}</td>
                                <td className="border-r border-slate-700 px-2 py-1 text-center font-medium">{heir.relation || '—'}</td>
                                <td className="border-r border-slate-700 px-2 py-1 text-center font-medium">{heir.age || '—'}</td>
                                <td className="px-2 py-1 text-center">{heir.maritalStatus || '—'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </li>
                  );
                }

                let rendered = clause
                  .replace(/\[NAME\]/g, formData.deponentName || '[NAME]')
                  .replace(/\[FATHER_NAME\]/g, formData.guardianName || '[FATHER_NAME]')
                  .replace(/\[DOB_DATE\]/g, dobFormatted || '[DATE]')
                  .replace(/\[AADHAAR_NO\]/g, formData.aadhaarNumber || '[AADHAAR]')
                  .replace(/\[FULL_ADDRESS\]/g, formData.fullAddress || '[ADDRESS]')
                  .replace(/\[REG_NO\]/g, formData.regNo || '[REG_NO]')
                  .replace(/\[DECEASED_NAME\]/g, `<strong class="font-bold underline text-slate-900">${formData.deceasedName || '[DECEASED_NAME]'}</strong>`)
                  .replace(/\[DATE_OF_DEATH\]/g, `<strong class="font-bold">${formData.dateOfDeath || '[DATE_OF_DEATH]'}</strong>`)
                  .replace(/\[PLACE_OF_DEATH\]/g, `<strong class="font-bold">${formData.placeOfDeath || '[PLACE_OF_DEATH]'}</strong>`)
                  .replace(/\[DEATH_CERT_NO\]/g, `<strong class="font-mono font-bold">${formData.deathCertNo || '[DEATH_CERT_NO]'}</strong>`)
                  .replace(/\[RELATION\]/g, formData.relationType || 'legal heir')
                  .replace(/\[WRONG_ENTRY\]/g, `<strong class="font-bold underline text-slate-900">"${formData.wrongEntry || '[WRONG_ENTRY]'}"</strong>`)
                  .replace(/\[CORRECT_ENTRY\]/g, `<strong class="font-bold underline text-slate-900">"${formData.correctEntry || '[CORRECT_ENTRY]'}"</strong>`);

                return (
                  <li 
                    key={idx}
                    className="pl-1 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: rendered }}
                  />
                );
              })}
            </ol>
          </div>

          {/* G. Verification Section */}
          <div className="mt-2 pt-1.5 border-t border-dashed border-slate-400 text-[9.5pt] leading-normal">
            <div className="font-bold uppercase tracking-wider text-[10.5pt] text-center mb-0.5">
              VERIFICATION
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 text-justify">
                <p className="mb-0.5">
                  I, the above named deponent, do hereby solemnly verify and declare that the contents of paragraphs 1 to {parsedClauses.length} of this affidavit are true and correct to the best of my personal knowledge and belief. No part of it is false and nothing material has been concealed therefrom.
                </p>
                <p className="mt-0.5 font-semibold">
                  Verified at <strong>{formData.verifiedPlace || '__________'}</strong> on this <strong>{verifiedDateFormatted}</strong>.
                </p>
              </div>
              {qrSettings.enabled && qrSettings.position === 'verification_block' && (
                <div className="flex-shrink-0 cursor-pointer" onClick={() => onOpenScanModal?.()}>
                  <AffidavitQRCode
                    formData={formData}
                    qrSettings={qrSettings}
                    onOpenScanModal={onOpenScanModal}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Two-Tier Attestation Block + Security Seals + Barcode Footer */}
        <div className="mt-2 pt-1 border-t-2 border-slate-900">
          
          {/* Attestation Block */}
          <AttestationBlock
            authType={formData.attestationType === 'auto' ? (template.authType || 'tahasildar') : formData.attestationType}
            deponentName={formData.deponentName}
            verifiedPlace={formData.verifiedPlace}
            verifiedDateFormatted={verifiedDateFormatted}
            tahasilPlace={formData.tahasilPlace}
            tahasildarDesignation={formData.tahasildarDesignation}
            showOfficialSignature={formData.showOfficialSignature}
            customSignatureUrl={formData.customSignatureUrl}
            digitalSignature={digitalSignature}
          />

          {/* Bottom Security Footer with Barcode & Legal Validity Notice */}
          <div className="mt-2 pt-1.5 border-t border-slate-300 flex items-center justify-between text-[6.5pt] text-slate-600 font-mono">
            <div>
              <span className="font-bold text-slate-800">SEC. 65B EVIDENCE ACT & IT ACT 2000 VALID</span>
              <p className="text-[6pt] text-slate-500">
                Digitally authenticated electronic record. Scan QR code or verify at: <strong>https://revenue.odisha.gov.in/verify</strong>
              </p>
            </div>

            {/* Document Barcode Simulation */}
            <div className="text-right">
              <div className="inline-block tracking-tighter font-mono font-bold text-[8pt] text-slate-900 bg-slate-100 px-2 py-0.5 border border-slate-300">
                ||| | ||||| || |||| ||| ||||| ||| || {effectiveCertNo.slice(-6)}
              </div>
              <div className="text-[5.5pt] text-slate-400">
                ODISHA REVENUE e-AFFIDAVIT SYSTEM • AUTH-OD-SECURE
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
