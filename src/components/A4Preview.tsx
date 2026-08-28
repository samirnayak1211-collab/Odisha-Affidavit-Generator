import React, { useMemo } from 'react';
import { 
  AffidavitFormData, 
  AffidavitTemplate, 
  StampSettings, 
  TypographySettings,
  QRCodeSettings,
  AttestationAuthority,
  DigitalSignatureSettings
} from '../types';
import { StampHeader } from './StampHeader';
import { AttestationBlock } from './AttestationBlock';
import { AffidavitQRCode } from './AffidavitQRCode';
import { ZoomIn, ZoomOut, Maximize2, Minimize2, Printer, Copy, Check, QrCode, PenTool, FileDown, Loader2 } from 'lucide-react';

interface A4PreviewProps {
  formData: AffidavitFormData;
  template: AffidavitTemplate;
  stampSettings: StampSettings;
  typography: TypographySettings;
  qrSettings: QRCodeSettings;
  digitalSignature?: DigitalSignatureSettings;
  onPrint: () => void;
  onExportPdf?: () => void;
  isExportingPdf?: boolean;
  onCopyText: () => void;
  copied: boolean;
  onOpenScanModal?: () => void;
  onOpenSignatureModal?: (target?: 'deponent' | 'advocate' | 'official') => void;
}

export const A4Preview: React.FC<A4PreviewProps> = ({
  formData,
  template,
  stampSettings,
  typography,
  qrSettings,
  digitalSignature,
  onPrint,
  onExportPdf,
  isExportingPdf = false,
  onCopyText,
  copied,
  onOpenScanModal,
  onOpenSignatureModal
}) => {
  const [zoomLevel, setZoomLevel] = React.useState<number>(0.85);

  // Format verified date
  const verifiedDateFormatted = useMemo(() => {
    if (formData.verifiedDate) {
      const d = new Date(formData.verifiedDate);
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }, [formData.verifiedDate]);

  // Format DOB
  const dobFormatted = useMemo(() => {
    if (formData.dob) {
      const d = new Date(formData.dob);
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    }
    return '';
  }, [formData.dob]);

  // Format Date of Death for Legal Heir
  const dateOfDeathFormatted = useMemo(() => {
    if (formData.dateOfDeath) {
      const d = new Date(formData.dateOfDeath);
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }
    return '';
  }, [formData.dateOfDeath]);

  // Process and replace tags in clauses
  const parsedClauses = useMemo(() => {
    if (!formData.clausesText) return [];
    const lines = formData.clausesText
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 0);

    return lines.map((line) => {
      // Remove existing leading numbering like "1.", "1)", "(1)"
      const cleanLine = line.replace(/^\(?\d+[\.\)]\s*/, '');
      return cleanLine;
    });
  }, [formData.clausesText]);

  // Determine effective attestation authority
  const effectiveAuth: AttestationAuthority = 
    formData.attestationType === 'auto' ? (template.authType || 'notary') : formData.attestationType;

  // Title
  const headingTitle = formData.customTitle || template.title;

  // Estimated Page Count Calculation
  const estimatedPages = useMemo(() => {
    const textLen = (formData.clausesText || '').length;
    const hasHeirsTable = formData.clausesText?.includes('[LEGAL_HEIRS_TABLE]') || false;
    const heirsCount = hasHeirsTable ? (formData.legalHeirs?.length || 1) : 0;
    const effectiveChars = textLen + (heirsCount * 140) + 400;
    // Standard A4 legal document capacity (~2200 characters per page with headings & attestation block)
    const pages = Math.ceil(effectiveChars / 2200);
    return Math.max(1, pages);
  }, [formData.clausesText, formData.legalHeirs]);

  return (
    <main className="flex-1 bg-slate-200/80 overflow-y-auto flex flex-col items-center relative print-area-wrapper p-4 md:p-8">
      {/* Zoom and Preview Toolbar (hidden on print) - All buttons placed on the left */}
      <div className="no-print sticky top-0 z-10 mb-4 bg-white/95 backdrop-blur-xs border border-slate-300 shadow-md rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-start gap-2 self-start">
        {/* Action Buttons First on the Left */}
        <button
          type="button"
          onClick={() => onPrint()}
          className="flex items-center gap-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 px-3 py-1.5 rounded-lg transition-colors shadow-xs"
          title="Print Exact A4 Sheet"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print A4</span>
        </button>

        {onExportPdf && (
          <button
            type="button"
            onClick={() => onExportPdf()}
            disabled={isExportingPdf}
            className="flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:text-rose-900 px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors disabled:opacity-50"
            title="Download high-resolution A4 PDF document directly"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        )}

        {onOpenSignatureModal && (
          <button
            type="button"
            onClick={() => onOpenSignatureModal('advocate')}
            className="flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 px-2.5 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors"
            title="Open Digital Signature Pad & e-Sign"
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>e-Sign / Pad</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onCopyText()}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>

        <div className="h-4 w-px bg-slate-200 hidden sm:block" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
          <span className="text-[11px] text-slate-500">Zoom:</span>
          <button
            type="button"
            onClick={() => setZoomLevel(prev => Math.max(0.4, prev - 0.1))}
            className="p-1 hover:bg-slate-100 rounded text-slate-700"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-xs font-bold text-slate-800 w-9 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoomLevel(prev => Math.min(1.3, prev + 0.1))}
            className="p-1 hover:bg-slate-100 rounded text-slate-700"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(0.85)}
            className="text-[11px] px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded"
          >
            Fit
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(1.0)}
            className="text-[11px] px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded"
          >
            100%
          </button>
        </div>
      </div>

      {/* True A4 Scaling Wrapper */}
      <div 
        className="transition-transform duration-150 origin-top"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <div 
          id="printArea"
          className={`a4-sheet-container shadow-2xl p-[10mm_18mm_10mm_18mm] flex flex-col justify-between text-slate-950 ${
            typography.fontFamily === 'serif' ? 'font-legal-serif' : 'font-legal-sans'
          } ${typography.includeBorder ? 'border-[3px] border-double border-slate-800' : ''}`}
          style={{
            fontSize: `${typography.fontSizePt}pt`,
            lineHeight: typography.lineHeight,
            ['--print-font-size' as any]: `${typography.printFontSizePt || 12.0}pt`,
          }}
        >
          {/* TOP SECTION: Stamp + Blank Gap + Heading + Body Content */}
          <div>
            {/* Optional Stamp Paper Header */}
            {stampSettings.showStampInPreview && (
              <div className="stamp-image-header mb-2 select-none">
                <StampHeader
                  stampValue={stampSettings.stampValue}
                  customStampUrl={stampSettings.customStampUrl}
                  stampSerial={stampSettings.stampSerial || `AA ${formData.regNo ? formData.regNo.replace(/[^0-9]/g, '').slice(-6) || '452918' : '452918'}`}
                  stampState={stampSettings.stampState || 'ODISHA'}
                />
              </div>
            )}

            {/* Top Physical Spacing (For inserting physical non-judicial stamp paper into printer) */}
            {stampSettings.topSpaceInches > 0 && (
              <div 
                className="w-full relative transition-all"
                style={{ height: `${stampSettings.topSpaceInches}in` }}
              >
                {/* Visual guide line in preview only (never prints) */}
                <div className="no-print absolute inset-x-0 bottom-0 border-b border-dashed border-blue-300 flex items-center justify-center opacity-70">
                  <span className="bg-blue-50 text-blue-700 text-[9px] px-2 py-0.5 rounded font-mono font-bold">
                    ↑ {stampSettings.topSpaceInches} in Physical Stamp Clearance Margin ↑
                  </span>
                </div>
              </div>
            )}

            {/* Document Title / Heading with optional Top QR Code */}
            <div className="relative mb-3 mt-1 flex items-start justify-between">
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
              <div className="flex-1 text-center font-bold text-[12.5pt] underline decoration-1 underline-offset-4 tracking-wide uppercase font-legal-heading">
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

            {/* Deponent Formal Introduction Paragraph */}
            <div className="text-justify mb-2 leading-relaxed">
              <p>
                I, <strong>{formData.deponentName || '________________________'}</strong>
                {formData.exactAge !== null ? (
                  <span>, aged about <strong>{formData.exactAge} years</strong></span>
                ) : ''}
                {dobFormatted ? (
                  <span> (DOB: <strong>{dobFormatted}</strong>)</span>
                ) : ''}
                {formData.aadhaarNumber ? (
                  <span>, holding Aadhaar No. <strong className="font-mono">{formData.aadhaarNumber}</strong></span>
                ) : ''}
                , {formData.relationType} of <strong>{formData.guardianName || '________________________'}</strong>, residing at <strong>{formData.fullAddress || '________________________________________________'}</strong>, do hereby solemnly affirm and state on oath as under:-
              </p>
            </div>

            {/* Numbered Legal Clauses */}
            <div className="mb-3">
              <ol className="list-decimal list-outside ml-6 space-y-1.5 text-justify">
                {parsedClauses.map((clause, idx) => {
                  // If clause is the Legal Heirs Table tag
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

                  // Replace tag placeholders
                  let rendered = clause
                    .replace(/\[NAME\]/g, formData.deponentName || '[NAME]')
                    .replace(/\[FATHER_NAME\]/g, formData.guardianName || '[FATHER_NAME]')
                    .replace(/\[DOB_DATE\]/g, dobFormatted || '[DATE]')
                    .replace(/\[AADHAAR_NO\]/g, formData.aadhaarNumber || '[AADHAAR]')
                    .replace(/\[FULL_ADDRESS\]/g, formData.fullAddress || '[ADDRESS]')
                    .replace(/\[REG_NO\]/g, formData.regNo || '[REG_NO]')
                    .replace(/\[DECEASED_NAME\]/g, `<strong class="font-bold underline text-slate-900">${formData.deceasedName || '[DECEASED_NAME]'}</strong>`)
                    .replace(/\[DATE_OF_DEATH\]/g, `<strong class="font-bold">${dateOfDeathFormatted || '[DATE_OF_DEATH]'}</strong>`)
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

            {/* Verification Section */}
            <div className="mt-3 pt-1.5 border-t border-dashed border-slate-400 text-[10.5pt] leading-normal">
              <div className="font-bold uppercase tracking-wider text-[11pt] text-center mb-1">
                VERIFICATION
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 text-justify">
                  <p className="mb-1">
                    I, the above named deponent, do hereby solemnly verify and declare that the contents of paragraphs 1 to {parsedClauses.length} of this affidavit are true and correct to the best of my personal knowledge and belief. No part of it is false and nothing material has been concealed therefrom.
                  </p>
                  <p className="mt-1 font-semibold">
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

          {/* BOTTOM SECTION: Attestation Authority Block, Bottom QR & Footer */}
          <div className="mt-2 relative">
            {qrSettings.enabled && (qrSettings.position === 'bottom_left' || qrSettings.position === 'bottom_right' || qrSettings.position === 'bottom_center') && (
              <div className={`mb-1 flex ${
                qrSettings.position === 'bottom_left' 
                  ? 'justify-start' 
                  : qrSettings.position === 'bottom_center' 
                    ? 'justify-center' 
                    : 'justify-end'
              } cursor-pointer`} onClick={() => onOpenScanModal?.()}>
                <AffidavitQRCode
                  formData={formData}
                  qrSettings={qrSettings}
                  onOpenScanModal={onOpenScanModal}
                />
              </div>
            )}

            <div className="relative">
              {qrSettings.enabled && qrSettings.position === 'attestation_side' && (
                <div className="absolute left-0 top-2 cursor-pointer z-10" onClick={() => onOpenScanModal?.()}>
                  <AffidavitQRCode
                    formData={formData}
                    qrSettings={qrSettings}
                    compact
                    onOpenScanModal={onOpenScanModal}
                  />
                </div>
              )}
              <AttestationBlock
                authType={effectiveAuth}
                deponentName={formData.deponentName}
                verifiedPlace={formData.verifiedPlace}
                verifiedDateFormatted={verifiedDateFormatted}
                tahasilPlace={formData.tahasilPlace}
                tahasildarDesignation={formData.tahasildarDesignation}
                showOfficialSignature={formData.showOfficialSignature}
                customSignatureUrl={formData.customSignatureUrl}
                digitalSignature={digitalSignature}
              />
            </div>

            {/* Subtle Print Disclaimer Footer */}
            <div className="text-center text-[7pt] text-slate-400 font-mono mt-2 tracking-wider flex items-center justify-between border-t border-slate-200 pt-1">
              <span>SMART CSC LEGAL SUITE • SECTION 15 RBD ACT 1969 & NOTARIAL RULES</span>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-bold">
                📄 Est. Total: {estimatedPages} {estimatedPages === 1 ? 'Page' : 'Pages'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
