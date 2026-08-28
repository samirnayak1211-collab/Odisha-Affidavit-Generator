import React, { useState } from 'react';
import { WorkflowApplication } from '../../types/workflow';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileCheck, 
  Eye, 
  X, 
  PenTool, 
  UserCheck, 
  Award,
  AlertCircle,
  FileDown
} from 'lucide-react';
import { tahasildarApproveApplication, rejectApplication } from '../../utils/workflowStorage';
import { exportA4ToPDF } from '../../utils/pdfExport';

interface TahasildarPortalProps {
  applications: WorkflowApplication[];
  onRefreshApplications: () => void;
  onOpenPreview: (app: WorkflowApplication) => void;
  onNavigateToRole: (role: 'public' | 'advocate' | 'tahasildar') => void;
  onOpenSignatureModal: (target?: 'deponent' | 'advocate' | 'official') => void;
}

export const TahasildarPortal: React.FC<TahasildarPortalProps> = ({
  applications,
  onRefreshApplications,
  onOpenPreview,
  onNavigateToRole,
  onOpenSignatureModal,
}) => {
  const [selectedApp, setSelectedApp] = useState<WorkflowApplication | null>(() => {
    const ready = applications.find(a => a.status === 'advocate_verified');
    return ready || applications[0] || null;
  });

  // Tahasildar credentials
  const [officerName, setOfficerName] = useState('Sri D. K. Pradhan, OAS-I');
  const [designation, setDesignation] = useState('Addl. Tahasildar & Executive Magistrate');
  const [tahasilOffice, setTahasilOffice] = useState('Tahasil Office, Mohana, Gajapati, Odisha');
  const [attestationClause, setAttestationClause] = useState('Verified the advocate endorsement & deponent oath under Section 13(3) of RBD Act & Odisha Misc Rules. Attested with official Revenue DSC.');
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);
  const [newlyIssuedCertNo, setNewlyIssuedCertNo] = useState<string | null>(null);

  const pendingApps = applications.filter(a => a.status === 'advocate_verified');
  const approvedApps = applications.filter(a => a.status === 'tahasildar_approved');

  const handleApproveAndIssue = () => {
    if (!selectedApp) return;

    setIsProcessing(true);
    setTimeout(() => {
      const updated = tahasildarApproveApplication(selectedApp.id, {
        officerName,
        designation,
        tahasilOffice,
        comments: attestationClause,
        userId: 'TAH-2026-001',
        cadreId: 'OAS-2018-774',
      });

      setIsProcessing(false);
      if (updated) {
        setNewlyIssuedCertNo(updated.certificateNo || null);
        setActionSuccessMsg(`Official e-Affidavit Certificate (${updated.certificateNo}) has been successfully issued for ${selectedApp.applicantName}!`);
        onRefreshApplications();
        // Select remaining or the updated one
        const remaining = applications.filter(a => a.id !== selectedApp.id && a.status === 'advocate_verified');
        setSelectedApp(remaining[0] || updated);
      }
    }, 450);
  };

  const handleReject = () => {
    if (!selectedApp) return;
    const reason = prompt('Please enter the reason for rejection:');
    if (!reason) return;

    const updated = rejectApplication(selectedApp.id, 'tahasildar', reason, {
      actorName: officerName,
      userId: 'TAH-2026-001',
      cadreOrEnrolment: 'OAS-2018-774',
    });
    if (updated) {
      setActionSuccessMsg(`Application ${selectedApp.id} was rejected.`);
      onRefreshApplications();
      setSelectedApp(null);
    }
  };

  const handleDownloadPDF = async (app: WorkflowApplication) => {
    onOpenPreview(app);
    setTimeout(async () => {
      await exportA4ToPDF('printArea', {
        fileName: `eAffidavit_Certificate_${app.certificateNo || app.id}.pdf`,
      });
    }, 300);
  };

  return (
    <div className="flex-1 bg-slate-50 flex flex-col overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl w-full mx-auto space-y-6">
        
        {/* Tahasildar Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900">
                    Tahasildar & Executive Magistrate Attestation Desk
                  </h1>
                  <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                    Revenue & DM Dept. Odisha
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Designated Officer: <strong>{officerName}</strong> ({designation}) • {tahasilOffice}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 bg-amber-50/70 border border-amber-200 rounded-xl text-center">
                <p className="text-[10px] uppercase font-bold text-amber-700">Awaiting Attestation</p>
                <p className="text-lg font-black text-amber-900">{pendingApps.length}</p>
              </div>
              <div className="px-3.5 py-2 bg-emerald-50/70 border border-emerald-200 rounded-xl text-center">
                <p className="text-[10px] uppercase font-bold text-emerald-700">Certificates Issued</p>
                <p className="text-lg font-black text-emerald-900">{approvedApps.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Alert with Certificate Download */}
        {actionSuccessMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-emerald-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold">{actionSuccessMsg}</p>
                {newlyIssuedCertNo && (
                  <p className="text-xs text-emerald-700 mt-0.5">
                    Deponent and Citizen can now track and download this certificate from the portal.
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => setActionSuccessMsg(null)}
              className="text-emerald-700 hover:text-emerald-900 p-1 self-end sm:self-auto"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main Grid: Pending Queue & Attestation Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Applications Queue */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Advocate Forwarded Applications ({pendingApps.length} Ready for Approval)
              </h2>

              <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
                {pendingApps.map((app) => {
                  const isSelected = selectedApp?.id === app.id;
                  return (
                    <div
                      key={app.id}
                      onClick={() => {
                        setSelectedApp(app);
                        setActionSuccessMsg(null);
                      }}
                      className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${
                        isSelected
                          ? 'bg-emerald-50/80 border-emerald-400 shadow-sm ring-1 ring-emerald-400'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                            {app.id}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 mt-1.5 line-clamp-1">
                            {app.applicantName}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {app.templateTitle}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                          Advocate Signed
                        </span>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span className="truncate mr-2">
                          Endorsed by: <strong>{app.advocateVerification?.advocateName || 'Bar Advocate'}</strong>
                        </span>
                        <span>{new Date(app.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  );
                })}

                {pendingApps.length === 0 && (
                  <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-400 text-sm">
                    No pending applications awaiting Tahasildar attestation.
                  </div>
                )}
              </div>
            </div>

            {/* Issued Certificates List */}
            {approvedApps.length > 0 && (
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Issued e-Affidavits ({approvedApps.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {approvedApps.map(app => (
                    <div
                      key={app.id}
                      onClick={() => setSelectedApp(app)}
                      className={`p-2.5 rounded-lg border text-xs cursor-pointer flex items-center justify-between ${
                        selectedApp?.id === app.id ? 'bg-slate-100 border-slate-300 font-bold' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="truncate mr-2">
                        <span className="font-mono text-slate-600 mr-1.5">{app.certificateNo}</span>
                        <span className="text-slate-800">{app.applicantName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadPDF(app);
                        }}
                        className="text-[10px] text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-1.5 py-0.5 rounded border border-emerald-200 font-semibold flex items-center gap-1 shrink-0"
                      >
                        <FileDown className="w-3 h-3" />
                        <span>PDF</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Attestation Workspace */}
          <div className="lg:col-span-7 space-y-6">
            {selectedApp ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-300">
                        {selectedApp.id}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded-full border border-emerald-200">
                        {selectedApp.status === 'tahasildar_approved' ? 'Certificate Issued' : 'Ready for Tahasildar Sign'}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900 mt-2">
                      {selectedApp.templateTitle}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPreview(selectedApp)}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg border border-slate-300 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Live A4 Sheet</span>
                  </button>
                </div>

                {/* Scrutiny Check: Deponent + Advocate Endorsement */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-700 font-bold pb-1 border-b border-slate-200">
                      <UserCheck className="w-4 h-4 text-blue-600" />
                      <span>Deponent & Claim</span>
                    </div>
                    <p className="text-slate-600">Applicant: <strong className="text-slate-900">{selectedApp.applicantName}</strong></p>
                    <p className="text-slate-600">Guardian: {selectedApp.formData.guardianName}</p>
                    <p className="text-slate-600">Aadhaar: {selectedApp.formData.aadhaarNumber || 'Verified'}</p>
                    <p className="text-slate-600">Place: {selectedApp.formData.verifiedPlace}</p>
                  </div>

                  <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
                    <div className="flex items-center gap-1.5 text-amber-900 font-bold pb-1 border-b border-amber-200">
                      <Award className="w-4 h-4 text-amber-700" />
                      <span>Advocate Endorsement</span>
                    </div>
                    <p className="text-slate-700">Advocate: <strong>{selectedApp.advocateVerification?.advocateName || selectedApp.digitalSignature.advocateName}</strong></p>
                    <p className="text-slate-700">Enrolment: {selectedApp.advocateVerification?.enrolmentNo || selectedApp.digitalSignature.advocateEnrolment}</p>
                    <p className="text-slate-700">Bar: {selectedApp.advocateVerification?.barAssociation || 'High Court of Orissa'}</p>
                    <p className="text-slate-700 italic">"{selectedApp.advocateVerification?.comments || 'Identity verified'}"</p>
                  </div>
                </div>

                {/* Tahasildar Attestation Configuration */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-emerald-700" />
                    Official Attestation & Digital Signature Certificate (DSC)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Officer Name & Cadre</label>
                      <input
                        type="text"
                        value={officerName}
                        onChange={(e) => setOfficerName(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Magisterial Designation</label>
                      <input
                        type="text"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-600 font-semibold mb-1">Tahasil Office & Revenue Jurisdiction</label>
                      <input
                        type="text"
                        value={tahasilOffice}
                        onChange={(e) => setTahasilOffice(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-600 font-semibold mb-1">Official Attestation Order / Magisterial Note</label>
                      <textarea
                        rows={2}
                        value={attestationClause}
                        onChange={(e) => setAttestationClause(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                  </div>

                  {/* DSC Security Note */}
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-xs text-emerald-950">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div>
                      <p className="font-bold">Digital Signature Certificate (e-Mudhra / NIC CA)</p>
                      <p className="text-[11px] text-emerald-800">
                        Applies Section 65B Indian Evidence Act / IT Act 2000 compliant digital verification seal and cryptographic QR code.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions - Left Aligned */}
                <div className="flex flex-wrap items-center justify-start gap-2.5 pt-4 border-t border-slate-100">
                  {selectedApp.status === 'tahasildar_approved' ? (
                    <button
                      type="button"
                      onClick={() => handleDownloadPDF(selectedApp)}
                      className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download Issued Certificate</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleApproveAndIssue}
                      disabled={isProcessing}
                      className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <FileCheck className="w-4 h-4" />
                      <span>{isProcessing ? 'Issuing Certificate...' : 'Approve & Issue e-Affidavit'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenSignatureModal('official')}
                    className="px-3.5 py-2.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors flex items-center gap-1.5"
                    title="Draw official magistrate signature or customize seal"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Magistrate Sign</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReject}
                    className="px-4 py-2.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors"
                  >
                    Reject Application
                  </button>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
                <Building2 className="w-12 h-12 mx-auto text-slate-300" />
                <h3 className="text-base font-bold text-slate-700">No Application Selected</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Select an advocate-verified application from the left queue to perform official attestation.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
