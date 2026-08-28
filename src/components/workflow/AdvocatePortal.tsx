import React, { useState } from 'react';
import { WorkflowApplication } from '../../types/workflow';
import { 
  Scale, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  UserCheck, 
  Send, 
  Eye, 
  X, 
  PenTool,
  AlertCircle,
  Building,
  Check
} from 'lucide-react';
import { advocateVerifyApplication, rejectApplication } from '../../utils/workflowStorage';

interface AdvocatePortalProps {
  applications: WorkflowApplication[];
  onRefreshApplications: () => void;
  onOpenPreview: (app: WorkflowApplication) => void;
  onNavigateToRole: (role: 'public' | 'advocate' | 'tahasildar') => void;
  onOpenSignatureModal: (target?: 'deponent' | 'advocate' | 'official') => void;
}

export const AdvocatePortal: React.FC<AdvocatePortalProps> = ({
  applications,
  onRefreshApplications,
  onOpenPreview,
  onNavigateToRole,
  onOpenSignatureModal,
}) => {
  const [selectedApp, setSelectedApp] = useState<WorkflowApplication | null>(() => {
    // Default to the first pending application
    const pending = applications.find(a => a.status === 'submitted');
    return pending || applications[0] || null;
  });

  // Advocate form state
  const [advocateName, setAdvocateName] = useState('Adv. P. K. Patnaik, B.Sc., LL.B.');
  const [enrolmentNo, setEnrolmentNo] = useState('O-1045/2012');
  const [barAssociation, setBarAssociation] = useState('High Court of Orissa & Dist Bar Asscn');
  const [comments, setComments] = useState('I know the deponent personally. Verified original Aadhaar & photo credentials. Endorsed for official attestation.');
  const [verifiedDeponentId, setVerifiedDeponentId] = useState(true);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const pendingApps = applications.filter(a => a.status === 'submitted');
  const verifiedApps = applications.filter(a => a.status === 'advocate_verified' || a.status === 'tahasildar_approved');

  const handleVerifyAndForward = () => {
    if (!selectedApp) return;
    if (!verifiedDeponentId) {
      alert('Please check the box confirming you have verified the Deponent’s identity.');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const updated = advocateVerifyApplication(selectedApp.id, {
        advocateName,
        enrolmentNo,
        barAssociation,
        comments,
        userId: enrolmentNo ? `ADV-${enrolmentNo}` : 'ADV-2026-001',
      });

      setIsProcessing(false);
      if (updated) {
        setActionSuccessMsg(`Application ${selectedApp.id} has been signed and forwarded to Tahasildar Desk successfully!`);
        onRefreshApplications();
        // select next pending if available
        const remaining = applications.filter(a => a.id !== selectedApp.id && a.status === 'submitted');
        setSelectedApp(remaining[0] || updated);
      }
    }, 400);
  };

  const handleReject = () => {
    if (!selectedApp) return;
    const reason = prompt('Please enter the reason for rejection / clarification:');
    if (!reason) return;

    const updated = rejectApplication(selectedApp.id, 'advocate', reason, {
      actorName: advocateName,
      userId: enrolmentNo ? `ADV-${enrolmentNo}` : 'ADV-2026-001',
      cadreOrEnrolment: enrolmentNo,
    });
    if (updated) {
      setActionSuccessMsg(`Application ${selectedApp.id} was returned to citizen with remarks.`);
      onRefreshApplications();
      setSelectedApp(null);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 flex flex-col overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl w-full mx-auto space-y-6">
        
        {/* Advocate Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-xl border border-amber-200">
                <Scale className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900">
                    Advocate & Notary Scrutiny Desk
                  </h1>
                  <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                    Bar Council Odisha
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Logged in as: <strong>{advocateName}</strong> (Enrolment: {enrolmentNo})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 bg-amber-50/70 border border-amber-200 rounded-xl text-center">
                <p className="text-[10px] uppercase font-bold text-amber-700">Pending Citizen Queue</p>
                <p className="text-lg font-black text-amber-900">{pendingApps.length}</p>
              </div>
              <div className="px-3.5 py-2 bg-emerald-50/70 border border-emerald-200 rounded-xl text-center">
                <p className="text-[10px] uppercase font-bold text-emerald-700">Endorsed by You</p>
                <p className="text-lg font-black text-emerald-900">{verifiedApps.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Alert */}
        {actionSuccessMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between gap-3 text-sm text-emerald-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{actionSuccessMsg}</span>
            </div>
            <button
              onClick={() => setActionSuccessMsg(null)}
              className="text-emerald-700 hover:text-emerald-900 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main Grid: Queue & Review Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Applications Queue */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Incoming Citizen Applications ({pendingApps.length} Pending)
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
                          ? 'bg-amber-50/80 border-amber-400 shadow-sm ring-1 ring-amber-400'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-200">
                            {app.id}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 mt-1.5 line-clamp-1">
                            {app.applicantName}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {app.templateTitle}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                          New
                        </span>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span>Deponent: {app.formData.deponentName}</span>
                        <span>{new Date(app.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  );
                })}

                {pendingApps.length === 0 && (
                  <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-400 text-sm">
                    No pending citizen applications right now. All caught up!
                  </div>
                )}
              </div>
            </div>

            {/* Previously Verified Section */}
            {verifiedApps.length > 0 && (
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Previously Endorsed ({verifiedApps.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {verifiedApps.map(app => (
                    <div
                      key={app.id}
                      onClick={() => setSelectedApp(app)}
                      className={`p-2.5 rounded-lg border text-xs cursor-pointer flex items-center justify-between ${
                        selectedApp?.id === app.id ? 'bg-slate-100 border-slate-300 font-bold' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="truncate mr-2">
                        <span className="font-mono text-slate-600 mr-1.5">{app.id}</span>
                        <span className="text-slate-800">{app.applicantName}</span>
                      </div>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-semibold shrink-0">
                        Forwarded
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Scrutiny & Endorsement Form */}
          <div className="lg:col-span-7 space-y-6">
            {selectedApp ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-lg border border-amber-300">
                        {selectedApp.id}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 bg-blue-100 text-blue-800 font-bold rounded-full">
                        {selectedApp.status === 'submitted' ? 'Awaiting Advocate Sign' : 'Advocate Endorsed'}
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
                    <span>View A4 Document</span>
                  </button>
                </div>

                {/* Deponent Summary */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-800 font-bold pb-2 border-b border-slate-200">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-blue-600" />
                      Deponent Identification
                    </span>
                    <span className="font-mono text-slate-500">Phone: {selectedApp.applicantPhone}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                    <p>Deponent: <strong className="text-slate-900">{selectedApp.formData.deponentName}</strong></p>
                    <p>Guardian: {selectedApp.formData.guardianName} ({selectedApp.formData.relationType})</p>
                    <p>Age / DOB: {selectedApp.formData.exactAge || '48'} Yrs ({selectedApp.formData.dob})</p>
                    <p>Aadhaar: <strong className="text-slate-800">{selectedApp.formData.aadhaarNumber || '4512 8963 7410'}</strong></p>
                    <p className="sm:col-span-2">Address: {selectedApp.formData.fullAddress}</p>
                    {selectedApp.formData.wrongEntry && (
                      <p className="sm:col-span-2 text-amber-900 bg-amber-50 p-1.5 rounded border border-amber-200">
                        Correction: Replace <em>"{selectedApp.formData.wrongEntry}"</em> with <strong>"{selectedApp.formData.correctEntry}"</strong>
                      </p>
                    )}
                  </div>
                </div>

                {/* Advocate Sign & Seal Credentials Form */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Scale className="w-4 h-4 text-amber-700" />
                    Advocate Identification & Bar Council Endorsement
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Advocate Name & Degree</label>
                      <input
                        type="text"
                        value={advocateName}
                        onChange={(e) => setAdvocateName(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Bar Enrolment Number</label>
                      <input
                        type="text"
                        value={enrolmentNo}
                        onChange={(e) => setEnrolmentNo(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium font-mono"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-600 font-semibold mb-1">Bar Association & Jurisdiction</label>
                      <input
                        type="text"
                        value={barAssociation}
                        onChange={(e) => setBarAssociation(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-600 font-semibold mb-1">Verification Remarks / Identification Clause</label>
                      <textarea
                        rows={2}
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white text-xs font-medium"
                      />
                    </div>
                  </div>

                  {/* Identification Checkbox */}
                  <label className="flex items-start gap-2.5 p-3 bg-amber-50/60 border border-amber-200 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifiedDeponentId}
                      onChange={(e) => setVerifiedDeponentId(e.target.checked)}
                      className="mt-0.5 h-4 w-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                    />
                    <span className="text-xs text-amber-950">
                      <strong>Solemn Declaration:</strong> I certify that the deponent has been identified by me, produced original Aadhaar/Government ID, and executed this affidavit in my presence.
                    </span>
                  </label>
                </div>

                {/* Action Buttons - Left Aligned */}
                <div className="flex flex-wrap items-center justify-start gap-2.5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleVerifyAndForward}
                    disabled={isProcessing}
                    className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isProcessing ? 'Signing & Forwarding...' : 'Endorse & Forward to Tahasildar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenSignatureModal('advocate')}
                    className="px-3.5 py-2.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-colors flex items-center gap-1.5"
                    title="Draw or customize digital signature seal"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Custom Sign</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReject}
                    className="px-4 py-2.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors"
                  >
                    Return for Correction
                  </button>
                </div>

              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
                <Scale className="w-12 h-12 mx-auto text-slate-300" />
                <h3 className="text-base font-bold text-slate-700">No Application Selected</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Select a pending citizen application from the left queue to review and attach your Bar Council endorsement.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
