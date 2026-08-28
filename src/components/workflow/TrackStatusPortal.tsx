import React, { useState } from 'react';
import { WorkflowApplication } from '../../types/workflow';
import { 
  CheckCircle2, 
  Clock, 
  Search, 
  FileDown, 
  Printer, 
  ShieldCheck, 
  Scale, 
  Building2, 
  User, 
  AlertCircle,
  ExternalLink,
  Eye,
  ArrowRight
} from 'lucide-react';
import { exportA4ToPDF } from '../../utils/pdfExport';

interface TrackStatusPortalProps {
  applications?: WorkflowApplication[];
  selectedAppId?: string;
  onSelectApp?: (app: WorkflowApplication) => void;
  onOpenPreview: (app: WorkflowApplication) => void;
  onOpenCertificateModal?: (app: WorkflowApplication) => void;
  onNavigateToRole: (role: 'public' | 'advocate' | 'tahasildar' | 'admin') => void;
  onClose?: () => void;
}

export const TrackStatusPortal: React.FC<TrackStatusPortalProps> = ({
  applications = [],
  selectedAppId,
  onSelectApp,
  onOpenPreview,
  onOpenCertificateModal,
  onNavigateToRole,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState(selectedAppId || '');
  const [selectedApp, setSelectedApp] = useState<WorkflowApplication | null>(() => {
    if (selectedAppId) {
      return applications.find(a => a.id === selectedAppId) || applications[0] || null;
    }
    return applications[0] || null;
  });
  const [isExporting, setIsExporting] = useState(false);

  const filteredApps = applications.filter(app => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      app.id.toLowerCase().includes(q) ||
      app.applicantName.toLowerCase().includes(q) ||
      app.applicantPhone.includes(q) ||
      (app.certificateNo && app.certificateNo.toLowerCase().includes(q))
    );
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = applications.find(
      a => a.id.toLowerCase() === searchQuery.toLowerCase().trim() ||
           a.applicantName.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
           (a.certificateNo && a.certificateNo.toLowerCase() === searchQuery.toLowerCase().trim())
    );
    if (found) {
      setSelectedApp(found);
      onSelectApp?.(found);
    }
  };

  const handleDownloadCertificate = async (app: WorkflowApplication) => {
    setIsExporting(true);
    try {
      onOpenPreview(app);
      // Short delay to render preview
      setTimeout(async () => {
        const safeName = `eAffidavit_Certificate_${app.id}_${app.certificateNo || 'Verified'}.pdf`;
        await exportA4ToPDF('printArea', { fileName: safeName });
        setIsExporting(false);
      }, 300);
    } catch {
      setIsExporting(false);
    }
  };

  const getStatusBadge = (status: WorkflowApplication['status']) => {
    switch (status) {
      case 'tahasildar_approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Certificate Issued & Verified
          </span>
        );
      case 'advocate_verified':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full border border-amber-300">
            <Scale className="w-3.5 h-3.5 text-amber-600" />
            Advocate Verified • Pending Tahasildar
          </span>
        );
      case 'submitted':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full border border-blue-300">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            Submitted • Pending Advocate Review
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-full border border-rose-300">
            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
            Action Required / Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-full border border-slate-300">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="flex-1 bg-slate-50 flex flex-col overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl w-full mx-auto space-y-6">
        
        {/* Track Portal Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-blue-50 text-blue-700 rounded-xl border border-blue-200">
                  <ShieldCheck className="w-6 h-6" />
                </span>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Application Tracking & Certificate Portal
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Live end-to-end status of e-Affidavit across Citizen, Advocate, and Tahasildar desk
                  </p>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg border border-slate-200">
                Total Applications: <strong>{applications.length}</strong>
              </span>
            </div>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Application No. (e.g. AFF-2026-1045), Certificate No., or Applicant Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Track Application</span>
            </button>
          </form>
        </div>

        {/* Main Content Split: Application List + Detailed Live Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Applications List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                All Applications ({filteredApps.length})
              </h2>
              <span className="text-xs text-slate-400">Click to inspect progress</span>
            </div>

            <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
              {filteredApps.map((app) => {
                const isSelected = selectedApp?.id === app.id;
                return (
                  <div
                    key={app.id}
                    onClick={() => {
                      setSelectedApp(app);
                      onSelectApp?.(app);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-blue-50/70 border-blue-400 shadow-sm ring-1 ring-blue-400'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-blue-900 bg-blue-100/70 px-2 py-0.5 rounded border border-blue-200">
                            {app.id}
                          </span>
                          {app.certificateNo && (
                            <span className="font-mono text-[11px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              CERT: {app.certificateNo.replace('CERT-OD-REV-2026-', '')}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 mt-1.5 line-clamp-1">
                          {app.applicantName}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {app.templateTitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                      <div>{getStatusBadge(app.status)}</div>
                      <span className="text-[11px] text-slate-400">
                        {new Date(app.updatedAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredApps.length === 0 && (
                <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-400 text-sm">
                  No matching applications found.
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Active Application Detailed Timeline & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {selectedApp ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                
                {/* Application Header with Certificate Download Box */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-blue-900 bg-blue-100 px-2.5 py-1 rounded-lg border border-blue-300">
                        {selectedApp.id}
                      </span>
                      {getStatusBadge(selectedApp.status)}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 mt-2">
                      {selectedApp.applicantName}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {selectedApp.templateTitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPreview(selectedApp)}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-300 transition-colors flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View A4 Draft</span>
                    </button>
                    {selectedApp.status === 'tahasildar_approved' && (
                      <>
                        {onOpenCertificateModal && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificateModal(selectedApp)}
                            className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Certificate (प्रमाणपत्र देखें)</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (onOpenCertificateModal) {
                              onOpenCertificateModal(selectedApp);
                            } else {
                              handleDownloadCertificate(selectedApp);
                            }
                          }}
                          disabled={isExporting}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                        >
                          <FileDown className="w-4 h-4" />
                          <span>Download Certificate (PDF)</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Certificate Ready Banner (If approved) */}
                {selectedApp.status === 'tahasildar_approved' && (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex items-start gap-3.5">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-emerald-900">
                        Official e-Affidavit Certificate Ready for Download
                      </h4>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Attested with valid Digital Signature Certificate (DSC) and Bar Council verification.
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs">
                        <span className="font-mono bg-emerald-100/80 px-2 py-0.5 rounded text-emerald-900 font-bold border border-emerald-200">
                          Cert No: {selectedApp.certificateNo}
                        </span>
                        <span className="text-emerald-800">
                          Attested by: <strong>{selectedApp.tahasildarApproval?.officerName || 'Executive Magistrate'}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Next Action / Role Helper Links */}
                {selectedApp.status === 'submitted' && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Scale className="w-5 h-5 text-blue-700" />
                      <div>
                        <p className="text-xs font-bold text-blue-900">Waiting for Advocate Bar Verification</p>
                        <p className="text-[11px] text-blue-700">Switch to Advocate Portal to sign & forward this application.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateToRole('advocate')}
                      className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shrink-0"
                    >
                      <span>Go to Advocate Portal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {selectedApp.status === 'advocate_verified' && (
                  <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-5 h-5 text-amber-700" />
                      <div>
                        <p className="text-xs font-bold text-amber-900">Advocate Endorsed • Awaiting Tahasildar Attestation</p>
                        <p className="text-[11px] text-amber-700">Switch to Tahasildar Portal to approve & issue the certificate.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateToRole('tahasildar')}
                      className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shrink-0"
                    >
                      <span>Go to Tahasildar Portal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Step-by-Step Visual Timeline */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                    Live Progress Workflow (3-Stage Validation)
                  </h3>

                  <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                    {selectedApp.timeline.map((step, idx) => {
                      const isDone = step.isCompleted;
                      const isCurrent = step.isCurrent;

                      return (
                        <div key={idx} className="relative flex items-start gap-4 pl-2">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 z-10 transition-all ${
                              isDone
                                ? 'bg-emerald-600 text-white ring-4 ring-emerald-50'
                                : isCurrent
                                ? 'bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse'
                                : 'bg-slate-100 text-slate-400 border border-slate-300'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                          </div>

                          <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                              <h4 className="text-sm font-bold text-slate-900">
                                {step.title}
                              </h4>
                              <span className="text-[11px] font-mono text-slate-500">
                                {step.timestamp}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">
                              {step.description}
                            </p>
                            <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                              <span>Actor: <strong className="text-slate-700">{step.actorName}</strong></span>
                              <span className="bg-white px-2 py-0.5 rounded border border-slate-200 font-medium">
                                {step.actorRole}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Applicant & Officer Scrutiny Details Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                      <User className="w-4 h-4 text-blue-600" />
                      <span>Applicant Information</span>
                    </div>
                    <p className="text-slate-600">Name: <strong className="text-slate-900">{selectedApp.applicantName}</strong></p>
                    <p className="text-slate-600">Guardian: {selectedApp.formData.guardianName || 'N/A'}</p>
                    <p className="text-slate-600">Phone: {selectedApp.applicantPhone}</p>
                    <p className="text-slate-600">Aadhaar: {selectedApp.formData.aadhaarNumber || 'Verified'}</p>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                      <Scale className="w-4 h-4 text-amber-600" />
                      <span>Legal Endorsement</span>
                    </div>
                    <p className="text-slate-600">
                      Advocate: <strong className="text-slate-900">{selectedApp.advocateVerification?.advocateName || 'Pending'}</strong>
                    </p>
                    <p className="text-slate-600">
                      Enrolment: {selectedApp.advocateVerification?.enrolmentNo || 'Pending'}
                    </p>
                    <p className="text-slate-600">
                      Tahasildar: <strong className="text-slate-900">{selectedApp.tahasildarApproval?.officerName || 'Pending'}</strong>
                    </p>
                    <p className="text-slate-600">
                      Office: {selectedApp.tahasildarApproval?.tahasilOffice || selectedApp.formData.tahasilPlace || 'Odisha Revenue'}
                    </p>
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
                <Search className="w-12 h-12 mx-auto text-slate-300" />
                <h3 className="text-base font-bold text-slate-700">Select an Application to Track</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Search by Application Number or choose from the list on the left to see the step-by-step progress.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
