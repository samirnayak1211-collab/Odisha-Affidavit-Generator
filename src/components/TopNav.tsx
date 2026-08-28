import React from 'react';
import { 
  Stamp, 
  Printer, 
  Copy, 
  Check, 
  Sparkles, 
  RotateCcw, 
  FileDown,
  QrCode,
  Scale,
  Loader2,
  LogOut
} from 'lucide-react';

interface TopNavProps {
  onPrint: () => void;
  onExportPdf?: () => void;
  isExportingPdf?: boolean;
  onAutoFill: () => void;
  onReset: () => void;
  onCopyText: () => void;
  copied: boolean;
  onExportTxt: () => void;
  onOpenScanModal?: () => void;
  onOpenAdvocateSign?: () => void;
  onLogout?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  onPrint,
  onExportPdf,
  isExportingPdf = false,
  onAutoFill,
  onReset,
  onCopyText,
  copied,
  onExportTxt,
  onOpenScanModal,
  onOpenAdvocateSign,
  onLogout
}) => {
  return (
    <header className="bg-white border-b border-slate-200 min-h-16 px-3 sm:px-5 py-2 flex flex-wrap items-center justify-start gap-2.5 flex-shrink-0 shadow-xs z-20">
      {/* Left branding */}
      <div className="flex items-center gap-2.5 mr-2 shrink-0">
        <div className="bg-blue-700 text-white w-9 h-9 flex items-center justify-center rounded-lg shadow-sm">
          <Stamp className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              Smart CSC Affidavit Generator
            </h1>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
              True A4
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200" title="Your inputs and settings are automatically saved to your browser">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Auto-Saved
            </span>
          </div>
          <p className="text-[11px] text-slate-500 hidden sm:block">
            Odisha & All India Non-Judicial Stamp & E-Affidavit
          </p>
        </div>
      </div>

      {/* Left-Aligned Action Buttons Toolbar */}
      <div className="flex items-center flex-wrap justify-start gap-2">
        <button
          type="button"
          onClick={() => onPrint()}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          title="Print True A4 Document"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Exact A4</span>
        </button>

        {onExportPdf && (
          <button
            type="button"
            onClick={() => onExportPdf()}
            disabled={isExportingPdf}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 border border-rose-300 rounded-lg shadow-xs transition-all disabled:opacity-60"
            title="Export high-resolution True A4 PDF with seals & digital signatures"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-600" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5 text-rose-600" />
                <span>Export PDF</span>
              </>
            )}
          </button>
        )}

        {onOpenAdvocateSign && (
          <button
            type="button"
            onClick={() => onOpenAdvocateSign()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-300 rounded-lg transition-colors shadow-2xs"
            title="Digital Advocate Sign & Bar Council e-Sign"
          >
            <Scale className="w-3.5 h-3.5 text-blue-700" />
            <span>Advocate Sign ⚖️</span>
          </button>
        )}

        {onOpenScanModal && (
          <button
            type="button"
            onClick={() => onOpenScanModal()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
            title="Inspect QR verification code payload"
          >
            <QrCode className="w-3.5 h-3.5 text-slate-600" />
            <span>Inspect QR</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onAutoFill()}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
          title="Auto fill sample birth correction data"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Sample Data</span>
        </button>

        <button
          type="button"
          onClick={() => onCopyText()}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
          title="Copy plain text of affidavit"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy Text'}</span>
        </button>

        <button
          type="button"
          onClick={() => onExportTxt()}
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
          title="Download plain text file"
        >
          <FileDown className="w-3.5 h-3.5" />
          <span>Download .txt</span>
        </button>

        <button
          type="button"
          onClick={() => onReset()}
          className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
          title="Reset to default form values"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-lg transition-colors"
            title="Logout and change role"
          >
            <LogOut className="w-3.5 h-3.5 text-slate-500 hover:text-rose-600" />
            <span>Logout</span>
          </button>
        )}
      </div>
    </header>
  );
};

