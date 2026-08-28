import React, { useState } from 'react';
import { WorkflowApplication } from '../../types/workflow';
import { 
  Award, 
  FileDown, 
  Eye, 
  Printer, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Plus, 
  ShieldCheck, 
  Building2, 
  Scale, 
  User, 
  ExternalLink,
  ChevronRight,
  FileText,
  Sparkles,
  Calendar,
  Phone,
  QrCode,
  ArrowUpRight
} from 'lucide-react';
import { exportA4ToPDF } from '../../utils/pdfExport';

interface CitizenCertificatesPanelProps {
  applications: WorkflowApplication[];
  onOpenDraftEditor: () => void;
  onOpenCertificateModal: (app: WorkflowApplication) => void;
  onSelectApplicationToEdit: (app: WorkflowApplication) => void;
  onNavigateToRole?: (role: 'advocate' | 'tahasildar' | 'admin') => void;
}

export const CitizenCertificatesPanel: React.FC<CitizenCertificatesPanelProps> = ({
  applications,
  onOpenDraftEditor,
  onOpenCertificateModal,
  onSelectApplicationToEdit,
  onNavigateToRole,
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'approved' | 'in_progress'>('approved');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingAppId, setDownloadingAppId] = useState<string | null>(null);

  const approvedApps = applications.filter(a => a.status === 'tahasildar_approved');
  const inProgressApps = applications.filter(a => a.status === 'submitted' || a.status === 'advocate_verified');

  const filteredList = applications.filter(app => {
    // Tab filter
    if (filterTab === 'approved' && app.status !== 'tahasildar_approved') return false;
    if (filterTab === 'in_progress' && app.status === 'tahasildar_approved') return false;

    // Search query
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;

    return (
      app.id.toLowerCase().includes(q) ||
      app.applicantName.toLowerCase().includes(q) ||
      app.templateTitle.toLowerCase().includes(q) ||
      (app.certificateNo && app.certificateNo.toLowerCase().includes(q))
    );
  });

  const handleQuickDownload = async (app: WorkflowApplication) => {
    setDownloadingAppId(app.id);
    try {
      onOpenCertificateModal(app);
    } catch (err) {
      console.error(err);
    } finally {
      setDownloadingAppId(null);
    }
  };

  return (
    <div className="flex-1 bg-slate-100/70 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col">
      <div className="max-w-6xl w-full mx-auto space-y-6">
        
        {/* HERO / WELCOME HEADER */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-blue-800/40 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
            <Award className="w-64 h-64 text-white" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-800/60 border border-blue-400/30 rounded-full text-xs font-semibold text-blue-200 mb-3 backdrop-blur-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Odisha e-Affidavit & Digital Attestation Citizen Desk</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              My e-Affidavits & Approved Certificates
            </h1>
            <p className="text-sm sm:text-base text-blue-200 mt-2 leading-relaxed">
              Track your affidavit submissions, review Advocate identification, and instantly view or download your official Tahasildar-attested e-Affidavit Certificates.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDraftEditor}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md flex items-center gap-2 transition-transform active:scale-95"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Create New Affidavit (नया शपथ पत्र)</span>
              </button>

              <button
                type="button"
                onClick={() => setFilterTab('approved')}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 flex items-center gap-2 backdrop-blur-xs transition-colors"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>View Approved Certificates ({approvedApps.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* SUMMARY STATS TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div 
            onClick={() => setFilterTab('approved')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === 'approved' 
                ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400/30' 
                : 'bg-white border-slate-200 hover:border-emerald-300 shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Approved & Ready to Download
              </span>
              <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {approvedApps.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Official e-Affidavits signed by Tahasildar & Advocate
            </p>
          </div>

          <div 
            onClick={() => setFilterTab('in_progress')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === 'in_progress' 
                ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30' 
                : 'bg-white border-slate-200 hover:border-amber-300 shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                In Review / Scrutiny
              </span>
              <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {inProgressApps.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Pending Advocate verification or Tahasildar attestation
            </p>
          </div>

          <div 
            onClick={() => setFilterTab('all')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterTab === 'all' 
                ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-400/30' 
                : 'bg-white border-slate-200 hover:border-blue-300 shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
                Total Submissions
              </span>
              <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {applications.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              All applications drafted and submitted in portal
            </p>
          </div>

        </div>

        {/* SEARCH & FILTER CONTROLS */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Tab buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setFilterTab('approved')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 flex-1 sm:flex-initial ${
                filterTab === 'approved' 
                  ? 'bg-emerald-600 text-white shadow-xs' 
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Approved Certificates ({approvedApps.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setFilterTab('in_progress')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 flex-1 sm:flex-initial ${
                filterTab === 'in_progress' 
                  ? 'bg-amber-600 text-white shadow-xs' 
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>In Progress ({inProgressApps.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 flex-1 sm:flex-initial ${
                filterTab === 'all' 
                  ? 'bg-blue-600 text-white shadow-xs' 
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>All ({applications.length})</span>
            </button>
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, name, or cert no..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

        </div>

        {/* APPLICATIONS / CERTIFICATES LIST */}
        <div className="space-y-4">
          {filteredList.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-3">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No applications match your filter</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                {filterTab === 'approved' 
                  ? 'You do not have any approved certificates yet. Once an application is reviewed by the Advocate and attested by the Tahasildar, your certificate will appear here.'
                  : 'Create a new affidavit draft to begin your attestation process.'}
              </p>
              <button
                type="button"
                onClick={onOpenDraftEditor}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create New Affidavit Now</span>
              </button>
            </div>
          ) : (
            filteredList.map((app) => {
              const isApproved = app.status === 'tahasildar_approved';
              const certNo = app.certificateNo || app.formData.regNo || 'CERT-OD-REV-2026-98124';

              return (
                <div
                  key={app.id}
                  className={`bg-white rounded-2xl border transition-all p-5 shadow-xs hover:shadow-md ${
                    isApproved 
                      ? 'border-emerald-300 bg-gradient-to-r from-white via-emerald-50/20 to-white' 
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    
                    {/* LEFT: Application & Certificate Details */}
                    <div className="space-y-2 flex-1">
                      
                      {/* Status Badges & Certificate Serial */}
                      <div className="flex flex-wrap items-center gap-2">
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-full text-xs font-extrabold shadow-2xs">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>APPROVED CERTIFICATE (प्रमाणपत्र जारी)</span>
                          </span>
                        ) : app.status === 'advocate_verified' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-xs font-bold">
                            <Scale className="w-3.5 h-3.5 text-amber-700" />
                            <span>Advocate Verified • Awaiting Tahasildar</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-100 text-blue-900 border border-blue-300 rounded-full text-xs font-bold">
                            <Clock className="w-3.5 h-3.5 text-blue-700" />
                            <span>Submitted • Under Scrutiny</span>
                          </span>
                        )}

                        <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          App ID: {app.id}
                        </span>

                        {isApproved && (
                          <span className="font-mono text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-300">
                            Cert No: {certNo}
                          </span>
                        )}
                      </div>

                      {/* Title & Deponent Information */}
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {app.templateTitle}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-1">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            <span>Deponent: <strong className="text-slate-800">{app.applicantName}</strong></span>
                          </span>
                          {app.formData.guardianName && (
                            <span>
                              Father/Husband: <strong className="text-slate-800">{app.formData.guardianName}</strong>
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>Submitted: {new Date(app.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                          </span>
                        </div>
                      </div>

                      {/* Officer & Advocate Endorsement note if approved */}
                      {isApproved && (
                        <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                            <div>
                              <span>Attested by: <strong>{app.tahasildarApproval?.officerName || 'Executive Magistrate & Addl. Tahasildar'}</strong></span>
                              <span className="text-emerald-800 text-[11px] ml-2">({app.tahasildarApproval?.tahasilOffice || 'Mohana, Gajapati'})</span>
                            </div>
                          </div>
                          {app.advocateVerification && (
                            <div className="text-[11px] text-emerald-800">
                              Identifier: <strong>{app.advocateVerification.advocateName}</strong> ({app.advocateVerification.enrolmentNo})
                            </div>
                          )}
                        </div>
                      )}

                    </div>

                    {/* RIGHT: Action Buttons */}
                    <div className="flex flex-wrap lg:flex-col items-center lg:items-end gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      
                      {isApproved ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenCertificateModal(app)}
                            className="flex-1 lg:flex-initial px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Certificate (प्रमाणपत्र देखें)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenCertificateModal(app)}
                            className="flex-1 lg:flex-initial px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <FileDown className="w-4 h-4" />
                            <span>Download PDF (डाउनलोड करें)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectApplicationToEdit(app)}
                            className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                          >
                            Open in Form Editor
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onSelectApplicationToEdit(app)}
                            className="flex-1 lg:flex-initial px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Draft / Edit</span>
                          </button>

                          {app.status === 'submitted' && onNavigateToRole && (
                            <button
                              type="button"
                              onClick={() => onNavigateToRole('advocate')}
                              className="text-xs text-blue-700 hover:text-blue-900 font-semibold flex items-center gap-1"
                            >
                              <span>Simulate Advocate Scrutiny</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {app.status === 'advocate_verified' && onNavigateToRole && (
                            <button
                              type="button"
                              onClick={() => onNavigateToRole('tahasildar')}
                              className="text-xs text-emerald-700 hover:text-emerald-900 font-semibold flex items-center gap-1"
                            >
                              <span>Simulate Tahasildar Attestation</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </>
                      )}

                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
