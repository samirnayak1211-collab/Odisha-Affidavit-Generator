import React, { useState } from 'react';
import { WorkflowApplication } from '../../types/workflow';
import { OfficialAffidavitCertificate } from './OfficialAffidavitCertificate';
import { AFFIDAVIT_TEMPLATES } from '../../data/templates';
import { exportA4ToPDF } from '../../utils/pdfExport';
import { 
  X, 
  FileDown, 
  Printer, 
  CheckCircle2, 
  ShieldCheck, 
  ZoomIn, 
  ZoomOut, 
  Copy, 
  Check, 
  QrCode, 
  ExternalLink, 
  Building2, 
  Scale, 
  Award,
  Loader2,
  Clock,
  Sparkles
} from 'lucide-react';

interface CertificateModalProps {
  application: WorkflowApplication;
  onClose: () => void;
  onOpenScanModal?: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  application,
  onClose,
  onOpenScanModal,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.85);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedCertNo, setCopiedCertNo] = useState(false);
  const [showTimelineTab, setShowTimelineTab] = useState(false);

  const template = 
    AFFIDAVIT_TEMPLATES.find(t => t.id === application.templateId) || 
    AFFIDAVIT_TEMPLATES[0];

  const certNo = application.certificateNo || application.formData.regNo || `CERT-OD-REV-2026-98124`;

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    try {
      const fileName = `Official_eAffidavit_Certificate_${certNo}_${application.applicantName.replace(/\s+/g, '_')}.pdf`;
      await exportA4ToPDF('certificateModalPrintArea', { fileName });
      setIsExporting(false);
    } catch (err) {
      console.error('Error downloading certificate:', err);
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyCertNo = () => {
    navigator.clipboard.writeText(certNo);
    setCopiedCertNo(true);
    setTimeout(() => setCopiedCertNo(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col max-h-[96vh] overflow-hidden">
        
        {/* MODAL HEADER */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-3 select-none">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
                  <span>Official e-Affidavit Certificate</span>
                  <span className="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full font-bold">
                    ✓ Verified & Issued
                  </span>
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mt-0.5">
                <span>Cert No: <strong className="text-emerald-400">{certNo}</strong></span>
                <button
                  type="button"
                  onClick={handleCopyCertNo}
                  className="hover:text-white transition-colors"
                  title="Copy Certificate Number"
                >
                  {copiedCertNo ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <span>• Deponent: <strong className="text-slate-200">{application.applicantName}</strong></span>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTimelineTab(!showTimelineTab)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 transition-colors ${
                showTimelineTab 
                  ? 'bg-blue-600 border-blue-500 text-white' 
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{showTimelineTab ? 'Hide Timeline' : 'Audit Timeline'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="text-xs px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>Download Certificate (PDF)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="text-xs px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print A4</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AUDIT TIMELINE DRAWER IF OPEN */}
        {showTimelineTab && (
          <div className="bg-slate-950 border-b border-slate-800 px-6 py-4">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Complete Official Attestation Audit Trail (डिजिटल सत्यापन टाइमलाइन)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {application.timeline.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`p-2.5 rounded-xl border text-xs ${
                      item.isCompleted 
                        ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200' 
                        : 'bg-slate-900 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold mb-1">
                      {item.isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                      )}
                      <span className="truncate">{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mt-1.5 pt-1 border-t border-slate-800/60 text-[10px] text-slate-400 font-mono">
                      {item.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ZOOM & CONTROLS TOOLBAR */}
        <div className="bg-slate-950/80 border-b border-slate-800 px-4 py-2 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Zoom:</span>
            <button
              type="button"
              onClick={() => setZoomLevel(prev => Math.max(0.4, prev - 0.1))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs font-bold text-slate-200 w-10 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel(prev => Math.min(1.3, prev + 0.1))}
              className="p-1 hover:bg-slate-800 rounded text-slate-300"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(0.85)}
              className="text-[11px] px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded ml-1"
            >
              Fit
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1.0)}
              className="text-[11px] px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded"
            >
              100%
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5 inline" />
            <span>Digital DSC & Bar Council Validated • Section 65B Certified</span>
          </div>
        </div>

        {/* CERTIFICATE DISPLAY CANVAS WRAPPER */}
        <div className="flex-1 bg-slate-950 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
          <div 
            className="transition-transform duration-150 origin-top shadow-2xl"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <OfficialAffidavitCertificate
              id="certificateModalPrintArea"
              application={application}
              formData={application.formData}
              template={template}
              stampSettings={application.stampSettings}
              typography={application.typography}
              qrSettings={application.qrSettings}
              digitalSignature={application.digitalSignature}
              certificateNo={certNo}
              onOpenScanModal={onOpenScanModal}
            />
          </div>
        </div>

        {/* FOOTER BAR */}
        <div className="bg-slate-900 border-t border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Issued by: <strong>{application.tahasildarApproval?.officerName || 'Sri D. K. Pradhan, OAS-I'}</strong> ({application.tahasildarApproval?.tahasilOffice || 'Mohana, Gajapati'})</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <span className="text-slate-700">•</span>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-300 hover:text-white font-semibold"
            >
              Close Viewer
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
