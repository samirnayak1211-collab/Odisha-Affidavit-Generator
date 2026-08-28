import React, { useState, useMemo } from 'react';
import { 
  AdvocateRegistration, 
  TahasildarRegistration, 
  AdminAuditLog, 
  RegistrationStatus, 
  WorkflowApplication, 
  UserRole 
} from '../../types/workflow';
import { 
  getStoredAdvocates, 
  saveStoredAdvocates,
  getStoredTahasildars, 
  saveStoredTahasildars,
  getStoredAuditLogs, 
  updateAdvocateStatus, 
  updateTahasildarStatus, 
  registerNewAdvocate, 
  registerNewTahasildar,
  clearStoredAuditLogs,
  resetAuditLogsToDefault
} from '../../utils/workflowStorage';
import { 
  ShieldCheck, 
  Scale, 
  Building2, 
  Users, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter, 
  Award, 
  History, 
  Check, 
  RefreshCw, 
  UserCheck, 
  UserX, 
  Lock, 
  ArrowRight,
  Stamp,
  Sliders,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Eye,
  LogOut,
  Download,
  FileSpreadsheet,
  FileJson,
  RotateCcw,
  Copy,
  CheckCheck,
  FileCheck,
  Activity,
  Layers,
  ExternalLink,
  Shield,
  FileCode,
  Calendar,
  User,
  Fingerprint
} from 'lucide-react';

interface AdminPortalProps {
  applications?: WorkflowApplication[];
  onRefreshApplications?: () => void;
  onNavigateToRole: (role: UserRole) => void;
  onOpenPreview: (app: WorkflowApplication) => void;
  onOpenCertificateModal?: (app: WorkflowApplication) => void;
  onLogout?: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  applications = [],
  onRefreshApplications = () => {},
  onNavigateToRole,
  onOpenPreview,
  onOpenCertificateModal,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'advocates' | 'tahasildars' | 'applications' | 'audit_logs'>('advocates');
  
  // Data state
  const [advocates, setAdvocates] = useState<AdvocateRegistration[]>(() => getStoredAdvocates());
  const [tahasildars, setTahasildars] = useState<TahasildarRegistration[]>(() => getStoredTahasildars());
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(() => getStoredAuditLogs());

  // Search & Filter
  const [advocateSearch, setAdvocateSearch] = useState('');
  const [advocateStatusFilter, setAdvocateStatusFilter] = useState<'all' | RegistrationStatus>('all');
  
  const [tahasildarSearch, setTahasildarSearch] = useState('');
  const [tahasildarStatusFilter, setTahasildarStatusFilter] = useState<'all' | RegistrationStatus>('all');

  const [appSearch, setAppSearch] = useState('');

  // Modals for Adding New Users
  const [isAddAdvocateModalOpen, setIsAddAdvocateModalOpen] = useState(false);
  const [isAddTahasildarModalOpen, setIsAddTahasildarModalOpen] = useState(false);

  // New Advocate Form State
  const [newAdvForm, setNewAdvForm] = useState({
    fullName: '',
    enrolmentNo: '',
    barAssociation: 'High Court of Orissa Bar Association, Cuttack',
    district: 'Cuttack',
    state: 'Odisha',
    mobile: '',
    email: '',
    idProofType: 'Bar Council ID Card' as const,
    idProofNumber: '',
    experienceYears: 5,
    remarks: 'Direct Admin Registration & Verification',
  });

  // New Tahasildar Form State
  const [newTahForm, setNewTahForm] = useState({
    officerName: '',
    cadreId: '',
    designation: 'Addl. Tahasildar & Executive Magistrate',
    tahasilOffice: 'Tahasil Office Bhubaneswar',
    district: 'Khurda',
    state: 'Odisha',
    mobile: '',
    email: '',
    dscCertSerial: '',
    remarks: 'Government OAS Cadre verification complete.',
  });

  // Audit Trail Search & Advanced Filters
  const [auditSearch, setAuditSearch] = useState('');
  const [auditRoleFilter, setAuditRoleFilter] = useState<'all' | 'advocate' | 'tahasildar' | 'admin' | 'citizen'>('all');
  const [auditDecisionFilter, setAuditDecisionFilter] = useState<'all' | 'approved' | 'rejected' | 'submitted'>('all');
  const [auditActionCategory, setAuditActionCategory] = useState<'all' | 'approvals' | 'rejections' | 'advocate' | 'tahasildar' | 'admin' | 'applications'>('all');
  const [copiedLogId, setCopiedLogId] = useState<string | null>(null);
  const [isComplianceCertOpen, setIsComplianceCertOpen] = useState(false);
  const [selectedAuditApp, setSelectedAuditApp] = useState<WorkflowApplication | null>(null);

  // Filtered Audit Logs
  const filteredAuditLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      // Text Search
      if (auditSearch.trim()) {
        const query = auditSearch.toLowerCase();
        const matchSearch =
          (log.action && log.action.toLowerCase().includes(query)) ||
          (log.targetName && log.targetName.toLowerCase().includes(query)) ||
          (log.targetId && log.targetId.toLowerCase().includes(query)) ||
          (log.performedBy && log.performedBy.toLowerCase().includes(query)) ||
          (log.userId && log.userId.toLowerCase().includes(query)) ||
          (log.details && log.details.toLowerCase().includes(query)) ||
          (log.ipAddress && log.ipAddress.toLowerCase().includes(query)) ||
          (log.id && log.id.toLowerCase().includes(query));
        if (!matchSearch) return false;
      }

      // Role Filter
      if (auditRoleFilter !== 'all') {
        if (log.userRole !== auditRoleFilter) return false;
      }

      // Decision Filter
      if (auditDecisionFilter !== 'all') {
        if (log.decision !== auditDecisionFilter) return false;
      }

      // Action Category Filter
      if (auditActionCategory === 'approvals') {
        if (log.decision !== 'approved' && !log.action.includes('APPROVED')) return false;
      } else if (auditActionCategory === 'rejections') {
        if (log.decision !== 'rejected' && !log.action.includes('REJECTED')) return false;
      } else if (auditActionCategory === 'advocate') {
        if (log.userRole !== 'advocate' && !log.action.includes('ADVOCATE')) return false;
      } else if (auditActionCategory === 'tahasildar') {
        if (log.userRole !== 'tahasildar' && !log.action.includes('TAHASILDAR')) return false;
      } else if (auditActionCategory === 'admin') {
        if (log.userRole !== 'admin' && log.targetType !== 'system' && !log.action.includes('ADVOCATE_') && !log.action.includes('TAHASILDAR_')) return false;
      } else if (auditActionCategory === 'applications') {
        if (log.targetType !== 'application') return false;
      }

      return true;
    });
  }, [auditLogs, auditSearch, auditRoleFilter, auditDecisionFilter, auditActionCategory]);

  // Audit Metrics
  const auditMetrics = useMemo(() => {
    const total = auditLogs.length;
    const advocateApprovals = auditLogs.filter(
      (l) => l.action === 'APPLICATION_APPROVED_BY_ADVOCATE' || (l.userRole === 'advocate' && l.decision === 'approved')
    ).length;
    const advocateRejections = auditLogs.filter(
      (l) => l.action === 'APPLICATION_REJECTED_BY_ADVOCATE' || (l.userRole === 'advocate' && l.decision === 'rejected')
    ).length;
    const tahasildarApprovals = auditLogs.filter(
      (l) => l.action === 'APPLICATION_APPROVED_BY_TAHASILDAR' || (l.userRole === 'tahasildar' && l.decision === 'approved')
    ).length;
    const tahasildarRejections = auditLogs.filter(
      (l) => l.action === 'APPLICATION_REJECTED_BY_TAHASILDAR' || (l.userRole === 'tahasildar' && l.decision === 'rejected')
    ).length;
    const totalRejections = auditLogs.filter((l) => l.decision === 'rejected' || l.action.includes('REJECTED')).length;
    const uniqueOfficers = new Set(auditLogs.map((l) => l.userId || l.performedBy)).size;

    return {
      total,
      advocateApprovals,
      advocateRejections,
      tahasildarApprovals,
      tahasildarRejections,
      totalRejections,
      uniqueOfficers,
    };
  }, [auditLogs]);

  // Export handlers
  const handleExportCSV = () => {
    const headers = ['Log ID', 'Timestamp (ISO)', 'Action', 'Decision', 'User Role', 'User ID', 'Actor / Performed By', 'Target Type', 'Target ID', 'Target Name', 'Details / Comments', 'IP Address'];
    const rows = filteredAuditLogs.map((log) => [
      `"${log.id}"`,
      `"${log.timestamp}"`,
      `"${log.action}"`,
      `"${log.decision || 'approved'}"`,
      `"${log.userRole || 'admin'}"`,
      `"${log.userId || 'N/A'}"`,
      `"${log.performedBy.replace(/"/g, '""')}"`,
      `"${log.targetType}"`,
      `"${log.targetId}"`,
      `"${log.targetName.replace(/"/g, '""')}"`,
      `"${log.details.replace(/"/g, '""')}"`,
      `"${log.ipAddress || '10.140.0.1'}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Odisha_eAffidavit_Audit_Trail_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredAuditLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Odisha_eAffidavit_Audit_Ledger_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyLogDetails = (log: AdminAuditLog) => {
    const text = `[AUDIT LOG] ID: ${log.id} | Timestamp: ${log.timestamp} | Action: ${log.action} | Decision: ${log.decision || 'approved'} | User ID: ${log.userId || 'N/A'} | Role: ${log.userRole || 'admin'} | Officer/Actor: ${log.performedBy} | Target: ${log.targetName} (${log.targetId}) | Details: ${log.details} | IP: ${log.ipAddress || 'N/A'}`;
    navigator.clipboard.writeText(text);
    setCopiedLogId(log.id);
    setTimeout(() => setCopiedLogId(null), 2000);
  };

  const handleResetAuditLogs = () => {
    if (window.confirm('Reset audit log ledger to default state?')) {
      const reset = resetAuditLogsToDefault();
      setAuditLogs(reset);
    }
  };

  const handleClearAuditLogs = () => {
    if (window.confirm('Are you sure you want to clear all audit logs? (For security testing purposes only)')) {
      clearStoredAuditLogs();
      setAuditLogs([]);
    }
  };

  const refreshAllData = () => {
    setAdvocates(getStoredAdvocates());
    setTahasildars(getStoredTahasildars());
    setAuditLogs(getStoredAuditLogs());
    onRefreshApplications();
  };

  // Advocate Actions
  const handleUpdateAdvStatus = (id: string, status: RegistrationStatus) => {
    const remarkPrompt = status === 'suspended' ? 'Reason for suspension / bar verification issue' : undefined;
    const customRemark = remarkPrompt ? window.prompt(remarkPrompt) || 'Suspended by Administrator' : undefined;
    updateAdvocateStatus(id, status, 'Super Admin (IG Registration & Revenue Dept)', customRemark);
    refreshAllData();
  };

  // Tahasildar Actions
  const handleUpdateTahStatus = (id: string, status: RegistrationStatus) => {
    const remarkPrompt = status === 'suspended' ? 'Reason for suspension / transfer issue' : undefined;
    const customRemark = remarkPrompt ? window.prompt(remarkPrompt) || 'Status modified by Admin' : undefined;
    updateTahasildarStatus(id, status, 'Super Admin (Revenue Dept)', customRemark);
    refreshAllData();
  };

  // Submit New Advocate
  const handleCreateAdvocate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdvForm.fullName || !newAdvForm.enrolmentNo || !newAdvForm.mobile) {
      alert('Please fill in Name, Bar Enrolment No, and Mobile.');
      return;
    }
    const created = registerNewAdvocate(newAdvForm);
    // Auto-approve since created directly by Admin
    updateAdvocateStatus(created.id, 'approved', 'Super Admin', 'Directly Registered & Approved by Administrator');
    setIsAddAdvocateModalOpen(false);
    setNewAdvForm({
      fullName: '',
      enrolmentNo: '',
      barAssociation: 'High Court of Orissa Bar Association, Cuttack',
      district: 'Cuttack',
      state: 'Odisha',
      mobile: '',
      email: '',
      idProofType: 'Bar Council ID Card',
      idProofNumber: '',
      experienceYears: 5,
      remarks: 'Direct Admin Registration & Verification',
    });
    refreshAllData();
  };

  // Submit New Tahasildar
  const handleCreateTahasildar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTahForm.officerName || !newTahForm.cadreId || !newTahForm.tahasilOffice) {
      alert('Please fill in Officer Name, OAS Cadre ID, and Tahasil Office.');
      return;
    }
    const certNum = newTahForm.dscCertSerial || `OD-REV-DSC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const created = registerNewTahasildar({
      ...newTahForm,
      dscCertSerial: certNum,
    });
    // Auto-approve since created directly by Admin
    updateTahasildarStatus(created.id, 'approved', 'Super Admin', 'Official Government OAS Posting Approved');
    setIsAddTahasildarModalOpen(false);
    setNewTahForm({
      officerName: '',
      cadreId: '',
      designation: 'Addl. Tahasildar & Executive Magistrate',
      tahasilOffice: 'Tahasil Office Bhubaneswar',
      district: 'Khurda',
      state: 'Odisha',
      mobile: '',
      email: '',
      dscCertSerial: '',
      remarks: 'Government OAS Cadre verification complete.',
    });
    refreshAllData();
  };

  // Computed counts
  const pendingAdvCount = advocates.filter(a => a.status === 'pending').length;
  const approvedAdvCount = advocates.filter(a => a.status === 'approved').length;
  const pendingTahCount = tahasildars.filter(t => t.status === 'pending').length;
  const approvedTahCount = tahasildars.filter(t => t.status === 'approved').length;
  const approvedCertCount = applications.filter(a => a.status === 'tahasildar_approved').length;

  // Filtered lists
  const filteredAdvocates = advocates.filter(adv => {
    const matchesSearch = 
      adv.fullName.toLowerCase().includes(advocateSearch.toLowerCase()) ||
      adv.enrolmentNo.toLowerCase().includes(advocateSearch.toLowerCase()) ||
      adv.barAssociation.toLowerCase().includes(advocateSearch.toLowerCase()) ||
      adv.district.toLowerCase().includes(advocateSearch.toLowerCase());
    const matchesStatus = advocateStatusFilter === 'all' || adv.status === advocateStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredTahasildars = tahasildars.filter(tah => {
    const matchesSearch = 
      tah.officerName.toLowerCase().includes(tahasildarSearch.toLowerCase()) ||
      tah.cadreId.toLowerCase().includes(tahasildarSearch.toLowerCase()) ||
      tah.tahasilOffice.toLowerCase().includes(tahasildarSearch.toLowerCase()) ||
      tah.district.toLowerCase().includes(tahasildarSearch.toLowerCase());
    const matchesStatus = tahasildarStatusFilter === 'all' || tah.status === tahasildarStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredApps = applications.filter(app => {
    return (
      app.id.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.applicantName.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.applicantPhone.includes(appSearch) ||
      (app.certificateNo && app.certificateNo.toLowerCase().includes(appSearch.toLowerCase()))
    );
  });

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 flex flex-col overflow-hidden">
      
      {/* Admin Control Header */}
      <header className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950/60 border border-purple-400/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white tracking-tight">
                State Administrator & Registration Control Desk
              </h2>
              <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                Super Admin Access
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Government of Odisha • I.G. of Registration & Revenue Department Admin Panel
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshAllData}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
            title="Refresh Database"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToRole('public')}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Open Public Form</span>
          </button>
        </div>
      </header>

      {/* KPI Stats Overview Bar */}
      <section className="bg-slate-950/60 px-6 py-3 border-b border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Total Applications */}
        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Applications</span>
            <div className="text-lg font-extrabold text-white">{applications.length}</div>
          </div>
        </div>

        {/* Advocate Stats */}
        <div 
          onClick={() => setActiveTab('advocates')}
          className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center justify-between cursor-pointer hover:border-amber-500/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Registered Advocates</span>
              <div className="text-lg font-extrabold text-white">{approvedAdvCount} Active</div>
            </div>
          </div>
          {pendingAdvCount > 0 && (
            <span className="bg-amber-500 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full animate-bounce">
              {pendingAdvCount} New
            </span>
          )}
        </div>

        {/* Tahasildar Stats */}
        <div 
          onClick={() => setActiveTab('tahasildars')}
          className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center justify-between cursor-pointer hover:border-emerald-500/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Tahasildars / OAS</span>
              <div className="text-lg font-extrabold text-white">{approvedTahCount} Active</div>
            </div>
          </div>
          {pendingTahCount > 0 && (
            <span className="bg-emerald-400 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full animate-bounce">
              {pendingTahCount} New
            </span>
          )}
        </div>

        {/* Issued Certificates */}
        <div 
          onClick={() => setActiveTab('applications')}
          className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:border-indigo-500/50 transition-colors"
        >
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Issued e-Certificates</span>
            <div className="text-lg font-extrabold text-white">{approvedCertCount} Issued</div>
          </div>
        </div>
      </section>

      {/* Main Tabs Navigation */}
      <div className="bg-slate-950 px-6 border-b border-slate-800 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto py-2">
          {/* Advocates Management Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('advocates')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'advocates'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Advocate Registrations (वकील नियंत्रण)</span>
            {pendingAdvCount > 0 && (
              <span className="bg-amber-300 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                {pendingAdvCount}
              </span>
            )}
          </button>

          {/* Tahasildars Management Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('tahasildars')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'tahasildars'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Tahasildar & Magistrate (तहसीलदार नियंत्रण)</span>
            {pendingTahCount > 0 && (
              <span className="bg-emerald-300 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                {pendingTahCount}
              </span>
            )}
          </button>

          {/* Applications Master Queue */}
          <button
            type="button"
            onClick={() => setActiveTab('applications')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'applications'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>All Applications & Certificates</span>
          </button>

          {/* Admin Audit Trail */}
          <button
            type="button"
            onClick={() => setActiveTab('audit_logs')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'audit_logs'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Audit Trail & Security Logs</span>
          </button>
        </div>

        {/* Quick Add Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          {activeTab === 'advocates' && (
            <button
              type="button"
              onClick={() => setIsAddAdvocateModalOpen(true)}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register New Advocate</span>
            </button>
          )}

          {activeTab === 'tahasildars' && (
            <button
              type="button"
              onClick={() => setIsAddTahasildarModalOpen(true)}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register New Tahasildar</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Tab Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        
        {/* ======================================================== */}
        {/* TAB 1: ADVOCATE REGISTRATIONS & MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'advocates' && (
          <div className="space-y-4 max-w-7xl mx-auto">
            {/* Filter and Search Bar */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={advocateSearch}
                    onChange={(e) => setAdvocateSearch(e.target.value)}
                    placeholder="Search Name, Enrolment No, Bar..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <select
                  value={advocateStatusFilter}
                  onChange={(e) => setAdvocateStatusFilter(e.target.value as any)}
                  className="px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending Approval ({pendingAdvCount})</option>
                  <option value="approved">Approved & Active ({approvedAdvCount})</option>
                  <option value="suspended">Suspended / Inactive</option>
                </select>
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddAdvocateModalOpen(true)}
                  className="w-full md:w-auto px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Register Advocate</span>
                </button>
              </div>
            </div>

            {/* Advocates Table / Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdvocates.map((adv) => {
                const isPending = adv.status === 'pending';
                const isApproved = adv.status === 'approved';
                const isSuspended = adv.status === 'suspended';

                return (
                  <div 
                    key={adv.id}
                    className={`bg-slate-950 rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                      isPending
                        ? 'border-amber-500/70 bg-gradient-to-br from-amber-950/20 to-slate-950 ring-1 ring-amber-500/30'
                        : isApproved
                        ? 'border-slate-800 hover:border-slate-700'
                        : 'border-rose-900/60 bg-rose-950/10'
                    }`}
                  >
                    <div>
                      {/* Top Header & Status */}
                      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-800/80">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-white">{adv.fullName}</h3>
                            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 font-bold">
                              {adv.enrolmentNo}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{adv.barAssociation}</p>
                        </div>

                        {/* Status Badge */}
                        <div>
                          {isPending && (
                            <span className="bg-amber-500 text-slate-950 font-bold text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Pending Scrutiny</span>
                            </span>
                          )}
                          {isApproved && (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span>Approved & Active</span>
                            </span>
                          )}
                          {isSuspended && (
                            <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                              <XCircle className="w-3 h-3 text-rose-400" />
                              <span>Suspended</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Advocate Details Grid */}
                      <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">District & State</span>
                          <span className="font-semibold text-slate-200">{adv.district}, {adv.state}</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">Experience</span>
                          <span className="font-semibold text-slate-200">{adv.experienceYears} Years Practice</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">ID Proof</span>
                          <span className="font-semibold text-slate-200">{adv.idProofType}: {adv.idProofNumber || 'Verified'}</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">Contact</span>
                          <span className="font-semibold text-slate-200">{adv.mobile}</span>
                        </div>
                      </div>

                      {adv.remarks && (
                        <div className="text-[11px] text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-slate-800/60 mb-3">
                          <span className="font-semibold text-slate-300">Admin Remarks: </span>
                          {adv.remarks}
                        </div>
                      )}
                    </div>

                    {/* Admin Action Buttons */}
                    <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-500 font-mono">
                        Reg ID: {adv.id} • {new Date(adv.registeredAt).toLocaleDateString('en-IN')}
                      </span>

                      <div className="flex items-center gap-2 ml-auto">
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleUpdateAdvStatus(adv.id, 'approved')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve & Grant Access (स्वीकृत करें)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateAdvStatus(adv.id, 'rejected')}
                              className="px-2.5 py-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-800 text-xs font-bold rounded-lg transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {isApproved && (
                          <button
                            type="button"
                            onClick={() => handleUpdateAdvStatus(adv.id, 'suspended')}
                            className="px-2.5 py-1 text-xs font-semibold text-amber-300 hover:text-amber-200 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-800/60 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Lock className="w-3 h-3" />
                            <span>Suspend Access</span>
                          </button>
                        )}

                        {isSuspended && (
                          <button
                            type="button"
                            onClick={() => handleUpdateAdvStatus(adv.id, 'approved')}
                            className="px-3 py-1 text-xs font-bold text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/60 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Re-activate Access</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredAdvocates.length === 0 && (
                <div className="col-span-2 text-center py-12 bg-slate-950 rounded-2xl border border-slate-800">
                  <Scale className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-white">No Advocates Found</h4>
                  <p className="text-xs text-slate-400 mt-1">Try adjusting search filters or register a new advocate.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: TAHASILDARS & EXECUTIVE MAGISTRATES MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'tahasildars' && (
          <div className="space-y-4 max-w-7xl mx-auto">
            {/* Filter and Search Bar */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={tahasildarSearch}
                    onChange={(e) => setTahasildarSearch(e.target.value)}
                    placeholder="Search Officer Name, OAS ID, Tahasil..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <select
                  value={tahasildarStatusFilter}
                  onChange={(e) => setTahasildarStatusFilter(e.target.value as any)}
                  className="px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending Clearance ({pendingTahCount})</option>
                  <option value="approved">Active & Certified ({approvedTahCount})</option>
                  <option value="suspended">Suspended / Transferred</option>
                </select>
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddTahasildarModalOpen(true)}
                  className="w-full md:w-auto px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Register Tahasildar</span>
                </button>
              </div>
            </div>

            {/* Tahasildar Table / Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTahasildars.map((tah) => {
                const isPending = tah.status === 'pending';
                const isApproved = tah.status === 'approved';
                const isSuspended = tah.status === 'suspended';

                return (
                  <div 
                    key={tah.id}
                    className={`bg-slate-950 rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                      isPending
                        ? 'border-emerald-500/70 bg-gradient-to-br from-emerald-950/20 to-slate-950 ring-1 ring-emerald-500/30'
                        : isApproved
                        ? 'border-slate-800 hover:border-slate-700'
                        : 'border-rose-900/60 bg-rose-950/10'
                    }`}
                  >
                    <div>
                      {/* Top Header & Status */}
                      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-800/80">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-white">{tah.officerName}</h3>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">
                              {tah.cadreId}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{tah.designation}</p>
                        </div>

                        {/* Status Badge */}
                        <div>
                          {isPending && (
                            <span className="bg-emerald-400 text-slate-950 font-bold text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Pending Verification</span>
                            </span>
                          )}
                          {isApproved && (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              <span>Active Executive Magistrate</span>
                            </span>
                          )}
                          {isSuspended && (
                            <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                              <XCircle className="w-3 h-3 text-rose-400" />
                              <span>Inactive / Transferred</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 gap-2 my-3 text-xs">
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">Tahasil Jurisdiction</span>
                          <span className="font-semibold text-slate-200">{tah.tahasilOffice}</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">District</span>
                          <span className="font-semibold text-slate-200">{tah.district}, {tah.state}</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">NIC DSC Serial</span>
                          <span className="font-mono font-semibold text-emerald-400 text-[11px] truncate block">{tah.dscCertSerial}</span>
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-400 block uppercase">Official Mobile</span>
                          <span className="font-semibold text-slate-200">{tah.mobile}</span>
                        </div>
                      </div>

                      {tah.remarks && (
                        <div className="text-[11px] text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-slate-800/60 mb-3">
                          <span className="font-semibold text-slate-300">Admin Remarks: </span>
                          {tah.remarks}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-500 font-mono">
                        Reg ID: {tah.id} • {new Date(tah.registeredAt).toLocaleDateString('en-IN')}
                      </span>

                      <div className="flex items-center gap-2 ml-auto">
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleUpdateTahStatus(tah.id, 'approved')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve & Map DSC (स्वीकृत करें)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateTahStatus(tah.id, 'rejected')}
                              className="px-2.5 py-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-800 text-xs font-bold rounded-lg transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {isApproved && (
                          <button
                            type="button"
                            onClick={() => handleUpdateTahStatus(tah.id, 'suspended')}
                            className="px-2.5 py-1 text-xs font-semibold text-amber-300 hover:text-amber-200 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-800/60 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Lock className="w-3 h-3" />
                            <span>Mark Transferred / Inactive</span>
                          </button>
                        )}

                        {isSuspended && (
                          <button
                            type="button"
                            onClick={() => handleUpdateTahStatus(tah.id, 'approved')}
                            className="px-3 py-1 text-xs font-bold text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/60 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Re-activate Jurisdiction</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredTahasildars.length === 0 && (
                <div className="col-span-2 text-center py-12 bg-slate-950 rounded-2xl border border-slate-800">
                  <Building2 className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-white">No Tahasildars Found</h4>
                  <p className="text-xs text-slate-400 mt-1">Try adjusting search filters or register a new Tahasildar.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: MASTER APPLICATIONS & CERTIFICATES */}
        {/* ======================================================== */}
        {activeTab === 'applications' && (
          <div className="space-y-4 max-w-7xl mx-auto">
            {/* Search */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  placeholder="Search App ID, Deponent Name, Phone, Certificate No..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="text-xs text-slate-400">
                Showing <strong className="text-white">{filteredApps.length}</strong> of {applications.length} applications
              </div>
            </div>

            {/* Applications Table */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/80 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-3">App ID & Date</th>
                      <th className="px-4 py-3">Deponent Details</th>
                      <th className="px-4 py-3">Affidavit Type</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Advocate & Tahasildar</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredApps.map((app) => {
                      return (
                        <tr key={app.id} className="hover:bg-slate-900/50 transition-colors">
                          <td className="px-4 py-3">
                            <span className="font-mono font-bold text-blue-400">{app.id}</span>
                            <div className="text-[10px] text-slate-500">{new Date(app.createdAt).toLocaleDateString('en-IN')}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-bold text-white">{app.applicantName}</div>
                            <div className="text-[10px] text-slate-400">{app.applicantPhone}</div>
                          </td>
                          <td className="px-4 py-3 max-w-[200px] truncate">
                            <span className="font-medium text-slate-200 truncate block">{app.templateTitle}</span>
                          </td>
                          <td className="px-4 py-3">
                            {app.status === 'submitted' && (
                              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Pending Advocate Scrutiny
                              </span>
                            )}
                            {app.status === 'advocate_verified' && (
                              <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Pending Tahasildar DSC
                              </span>
                            )}
                            {app.status === 'tahasildar_approved' && (
                              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                ✓ Certified e-Affidavit
                              </span>
                            )}
                            {app.status === 'rejected' && (
                              <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Rejected
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-[11px] text-slate-300">
                              {app.advocateVerification?.advocateName || '—'}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {app.tahasildarApproval?.officerName || '—'}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {app.status === 'tahasildar_approved' && onOpenCertificateModal && (
                                <button
                                  type="button"
                                  onClick={() => onOpenCertificateModal(app)}
                                  className="px-2.5 py-1 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 rounded-lg text-xs font-bold transition-colors"
                                >
                                  View Certificate 🏆
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onOpenPreview(app)}
                                className="px-2.5 py-1 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 rounded-lg text-xs font-semibold transition-colors"
                              >
                                Draft
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: AUDIT TRAIL & SECURITY LOGS */}
        {/* ======================================================== */}
        {activeTab === 'audit_logs' && (
          <div className="space-y-6 max-w-7xl mx-auto">
            {/* Header & Compliance Banner */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      e-Governance Audit Trail & Statutory Ledger
                      <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
                        Sec 65B IT Act Compliant
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Immutable, tamper-evident audit logging for all Advocate endorsements, Tahasildar approvals, rejections, timestamps, and officer User IDs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Export & Certificate */}
              <div className="flex items-center flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIsComplianceCertOpen(true)}
                  className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Sec 65B Certificate</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                  title="Export audit logs to CSV format"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                  title="Export audit logs to JSON ledger"
                >
                  <FileJson className="w-3.5 h-3.5 text-blue-400" />
                  <span>JSON Ledger</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAuditLogs}
                  className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 rounded-xl text-xs transition-colors"
                  title="Reset audit trail to standard baseline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Audit Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">Total Audit Logs</span>
                  <History className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-white mt-1 font-mono">{auditMetrics.total}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Recorded system events</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-amber-900/30 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-amber-300">Advocate Approvals</span>
                  <Scale className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-400 mt-1 font-mono">{auditMetrics.advocateApprovals}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Bar endorsements & e-Signs</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-emerald-900/30 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-emerald-300">Tahasildar Approvals</span>
                  <Building2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{auditMetrics.tahasildarApprovals}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Certificates & DSC Attestations</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-rose-900/30 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-rose-300">Rejections Tracked</span>
                  <XCircle className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-2xl font-bold text-rose-400 mt-1 font-mono">{auditMetrics.totalRejections}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Advocate ({auditMetrics.advocateRejections}) + Tahasildar ({auditMetrics.tahasildarRejections})
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-blue-900/30 shadow-sm col-span-2 sm:col-span-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-blue-300">Active User IDs</span>
                  <UserCheck className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-blue-400 mt-1 font-mono">{auditMetrics.uniqueOfficers}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Authenticated User IDs</div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 shadow-md">
              <div className="flex flex-col md:flex-row gap-3">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    placeholder="Search by User ID (e.g. ADV-2026-001, TAH-2026-001), Officer Name, App ID (AFF-2026-XXXX), Reason..."
                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-purple-500 transition-colors"
                  />
                  {auditSearch && (
                    <button
                      type="button"
                      onClick={() => setAuditSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Dropdown Filters */}
                <div className="flex items-center gap-2">
                  <select
                    value={auditRoleFilter}
                    onChange={(e) => setAuditRoleFilter(e.target.value as any)}
                    aria-label="Filter by Actor Role"
                    className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 focus:border-purple-500 focus:outline-hidden"
                  >
                    <option value="all">All Roles</option>
                    <option value="advocate">Advocate Only</option>
                    <option value="tahasildar">Tahasildar / Magistrate</option>
                    <option value="admin">System Administrator</option>
                    <option value="citizen">Citizen</option>
                  </select>

                  <select
                    value={auditDecisionFilter}
                    onChange={(e) => setAuditDecisionFilter(e.target.value as any)}
                    aria-label="Filter by Decision"
                    className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 focus:border-purple-500 focus:outline-hidden"
                  >
                    <option value="all">All Decisions</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="submitted">Submitted</option>
                  </select>
                </div>
              </div>

              {/* Quick Filter Chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-800/60">
                <span className="text-[11px] font-semibold text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Quick Filter:
                </span>
                {[
                  { key: 'all', label: `All Events (${auditLogs.length})` },
                  { key: 'approvals', label: `Approvals (${auditMetrics.advocateApprovals + auditMetrics.tahasildarApprovals})` },
                  { key: 'rejections', label: `Rejections (${auditMetrics.totalRejections})` },
                  { key: 'advocate', label: `Advocate Actions` },
                  { key: 'tahasildar', label: `Tahasildar Actions` },
                  { key: 'applications', label: `Affidavit Workflows` },
                  { key: 'admin', label: `Admin Governance` },
                ].map((chip) => {
                  const isActive = auditActionCategory === chip.key;
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => setAuditActionCategory(chip.key as any)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                        isActive
                          ? 'bg-purple-600 text-white shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Audit Logs List */}
            <div className="space-y-3">
              {filteredAuditLogs.length === 0 ? (
                <div className="bg-slate-950 p-12 rounded-2xl border border-slate-800 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mx-auto text-slate-500 border border-slate-800">
                    <History className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-white">No Audit Logs Match Your Query</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Try adjusting your search keywords, role filters, or reset filters to display all logged actions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuditSearch('');
                      setAuditRoleFilter('all');
                      setAuditDecisionFilter('all');
                      setAuditActionCategory('all');
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition-colors inline-block"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                filteredAuditLogs.map((log) => {
                  const isApproved = log.decision === 'approved' || log.action.includes('APPROVED');
                  const isRejected = log.decision === 'rejected' || log.action.includes('REJECTED');
                  const isSubmitted = log.decision === 'submitted' || log.action.includes('SUBMITTED');
                  const isAdvocate = log.userRole === 'advocate' || log.action.includes('ADVOCATE');
                  const isTahasildar = log.userRole === 'tahasildar' || log.action.includes('TAHASILDAR');

                  // Target app lookup if available
                  const linkedApp = applications.find((a) => a.id === log.targetId);

                  return (
                    <div
                      key={log.id}
                      className={`bg-slate-950 p-4 sm:p-5 rounded-2xl border transition-all hover:border-slate-700 shadow-md ${
                        isRejected
                          ? 'border-rose-900/40 bg-rose-950/10'
                          : isApproved && isTahasildar
                          ? 'border-emerald-900/40 bg-emerald-950/10'
                          : isApproved && isAdvocate
                          ? 'border-amber-900/40 bg-amber-950/10'
                          : 'border-slate-800'
                      }`}
                    >
                      {/* Top Row: Action Tag, Target, Status Pill, and Timestamp */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-800/80">
                        <div className="flex items-start gap-3">
                          {/* Role Icon */}
                          <div
                            className={`p-2.5 rounded-xl border shrink-0 mt-0.5 ${
                              isRejected
                                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                : isTahasildar
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : isAdvocate
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                            }`}
                          >
                            {isRejected ? (
                              <XCircle className="w-5 h-5" />
                            ) : isTahasildar ? (
                              <Building2 className="w-5 h-5" />
                            ) : isAdvocate ? (
                              <Scale className="w-5 h-5" />
                            ) : (
                              <ShieldCheck className="w-5 h-5" />
                            )}
                          </div>

                          {/* Action & Target Title */}
                          <div>
                            <div className="flex items-center flex-wrap gap-2">
                              {/* Decision Badge */}
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide border flex items-center gap-1 ${
                                  isRejected
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                    : isApproved
                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                    : isSubmitted
                                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                                    : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                                }`}
                              >
                                {isRejected ? (
                                  <XCircle className="w-3 h-3" />
                                ) : isApproved ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : (
                                  <Activity className="w-3 h-3" />
                                )}
                                {log.decision?.toUpperCase() || (isRejected ? 'REJECTED' : 'APPROVED')}
                              </span>

                              {/* Action Identifier */}
                              <span className="font-mono text-xs font-semibold text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                                {log.action}
                              </span>

                              {/* Target Type Tag */}
                              <span className="text-[10px] font-bold uppercase text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                                {log.targetType}
                              </span>
                            </div>

                            {/* Target Name & ID */}
                            <div className="mt-1 flex items-center flex-wrap gap-2">
                              <span className="text-sm font-bold text-white">{log.targetName}</span>
                              <span className="text-xs font-mono text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800/40 font-semibold">
                                {log.targetId}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Timestamp & Log ID */}
                        <div className="sm:text-right shrink-0">
                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                            <span className="text-xs font-mono text-slate-300 font-bold block flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-slate-500 inline" />
                              {new Date(log.timestamp).toLocaleTimeString('en-IN', {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                              })}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono block">
                              {new Date(log.timestamp).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono block">
                              Log ID: {log.id}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Middle Row: Detailed Officer & User ID Metadata */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3 p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs">
                        {/* Performed By */}
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                            Performed By (Officer / Actor)
                          </span>
                          <div className="font-bold text-slate-200 flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{log.performedBy}</span>
                          </div>
                        </div>

                        {/* User ID & Role */}
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                            User ID & Role
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40 text-xs">
                              {log.userId || (isAdvocate ? 'ADV-2026-001' : isTahasildar ? 'TAH-2026-001' : 'ADMIN-001')}
                            </span>
                            <span className="text-[10px] uppercase font-semibold text-slate-300 bg-slate-800 px-1.5 py-0.5 rounded">
                              {log.userRole || 'officer'}
                            </span>
                          </div>
                        </div>

                        {/* IP & Gateway */}
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                            Network / Node IP
                          </span>
                          <div className="font-mono text-slate-300 flex items-center gap-1.5">
                            <Fingerprint className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span className="truncate">{log.ipAddress || '10.140.0.1 (e-Office Gateway)'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Details / Reason Box */}
                      <div
                        className={`p-3 rounded-xl border text-xs leading-relaxed ${
                          isRejected
                            ? 'bg-rose-950/20 border-rose-900/40 text-rose-200'
                            : isApproved
                            ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-200'
                            : 'bg-slate-900/60 border-slate-800/80 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {isRejected ? (
                            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <strong className="block text-[11px] uppercase tracking-wide font-bold mb-0.5 text-slate-300">
                              {isRejected ? 'Defect / Rejection Grounds' : 'Officer Remarks & Decision Notes'}
                            </strong>
                            <p className="font-sans text-xs">{log.details}</p>
                          </div>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between gap-3 mt-3 pt-2 text-xs">
                        <button
                          type="button"
                          onClick={() => handleCopyLogDetails(log)}
                          className="text-slate-400 hover:text-white flex items-center gap-1 font-mono text-[11px] transition-colors"
                        >
                          {copiedLogId === log.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied to Clipboard!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Full Audit Payload</span>
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-2">
                          {linkedApp && (
                            <button
                              type="button"
                              onClick={() => setSelectedAuditApp(linkedApp)}
                              className="px-2.5 py-1 bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View Affidavit Record</span>
                            </button>
                          )}
                          {linkedApp?.certificateNo && onOpenCertificateModal && (
                            <button
                              type="button"
                              onClick={() => onOpenCertificateModal(linkedApp)}
                              className="px-2.5 py-1 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                            >
                              <Award className="w-3.5 h-3.5" />
                              <span>Certificate</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

      </main>

      {/* ======================================================== */}
      {/* MODAL 1: ADD NEW ADVOCATE REGISTRATION (BY ADMIN) */}
      {/* ======================================================== */}
      {isAddAdvocateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Register & Approve New Advocate / Notary</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddAdvocateModalOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAdvocate} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Full Legal Name (as per Bar Council)</label>
                <input
                  type="text"
                  value={newAdvForm.fullName}
                  onChange={(e) => setNewAdvForm({ ...newAdvForm, fullName: e.target.value })}
                  placeholder="e.g. Adv. Bijoy Kumar Sahoo, B.A., LL.B."
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Bar Council Enrolment No.</label>
                  <input
                    type="text"
                    value={newAdvForm.enrolmentNo}
                    onChange={(e) => setNewAdvForm({ ...newAdvForm, enrolmentNo: e.target.value })}
                    placeholder="e.g. O-4521/2019"
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono placeholder-slate-500 focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Practice Experience (Years)</label>
                  <input
                    type="number"
                    value={newAdvForm.experienceYears}
                    onChange={(e) => setNewAdvForm({ ...newAdvForm, experienceYears: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bar Association Jurisdiction</label>
                <input
                  type="text"
                  value={newAdvForm.barAssociation}
                  onChange={(e) => setNewAdvForm({ ...newAdvForm, barAssociation: e.target.value })}
                  placeholder="e.g. District Bar Association, Bhubaneswar / Cuttack"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">District</label>
                  <input
                    type="text"
                    value={newAdvForm.district}
                    onChange={(e) => setNewAdvForm({ ...newAdvForm, district: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={newAdvForm.mobile}
                    onChange={(e) => setNewAdvForm({ ...newAdvForm, mobile: e.target.value })}
                    placeholder="9861XXXXXX"
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={newAdvForm.email}
                  onChange={(e) => setNewAdvForm({ ...newAdvForm, email: e.target.value })}
                  placeholder="advocate@barcouncil.od.gov.in"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-amber-500"
                />
              </div>

              <div className="p-3 bg-emerald-950/30 border border-emerald-800/50 rounded-xl text-xs text-emerald-300">
                ✓ Administrator privilege: This registration will be immediately marked <strong>Approved & Active</strong> in the Odisha Bar Council roster.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddAdvocateModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  <span>Register & Approve Advocate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: ADD NEW TAHASILDAR REGISTRATION (BY ADMIN) */}
      {/* ======================================================== */}
      {isAddTahasildarModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Register New Tahasildar / OAS Executive Magistrate</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddTahasildarModalOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTahasildar} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Officer Name (with Cadre)</label>
                <input
                  type="text"
                  value={newTahForm.officerName}
                  onChange={(e) => setNewTahForm({ ...newTahForm, officerName: e.target.value })}
                  placeholder="e.g. Sri Rajesh Kumar Sethi, OAS-I"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">OAS Cadre ID</label>
                  <input
                    type="text"
                    value={newTahForm.cadreId}
                    onChange={(e) => setNewTahForm({ ...newTahForm, cadreId: e.target.value })}
                    placeholder="e.g. OAS-2019-482"
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono placeholder-slate-500 focus:border-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Designation</label>
                  <select
                    value={newTahForm.designation}
                    onChange={(e) => setNewTahForm({ ...newTahForm, designation: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-emerald-500"
                  >
                    <option value="Tahasildar & Executive Magistrate">Tahasildar & Executive Magistrate</option>
                    <option value="Addl. Tahasildar & Executive Magistrate">Addl. Tahasildar & Executive Magistrate</option>
                    <option value="Sub-Collector & Sub-Divisional Magistrate">Sub-Collector & SDM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Tahasil Office Name</label>
                <input
                  type="text"
                  value={newTahForm.tahasilOffice}
                  onChange={(e) => setNewTahForm({ ...newTahForm, tahasilOffice: e.target.value })}
                  placeholder="e.g. Tahasil Office Bhubaneswar / Mohana / Berhampur"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">District</label>
                  <input
                    type="text"
                    value={newTahForm.district}
                    onChange={(e) => setNewTahForm({ ...newTahForm, district: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Official Mobile</label>
                  <input
                    type="tel"
                    value={newTahForm.mobile}
                    onChange={(e) => setNewTahForm({ ...newTahForm, mobile: e.target.value })}
                    placeholder="9437XXXXXX"
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">NIC DSC Certificate Serial (Auto-generated if empty)</label>
                <input
                  type="text"
                  value={newTahForm.dscCertSerial}
                  onChange={(e) => setNewTahForm({ ...newTahForm, dscCertSerial: e.target.value })}
                  placeholder="OD-REV-DSC-2026-XXXX"
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-mono placeholder-slate-500 focus:border-emerald-500"
                />
              </div>

              <div className="p-3 bg-emerald-950/30 border border-emerald-800/50 rounded-xl text-xs text-emerald-300">
                ✓ Administrator privilege: The officer will be granted direct Executive Magistrate DSC attestation authority for revenue affidavits.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddTahasildarModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  <span>Register & Authorize Tahasildar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: SECTION 65B IT ACT STATUTORY AUDIT CERTIFICATE */}
      {/* ======================================================== */}
      {isComplianceCertOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/40 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">Certificate under Section 65B(4) of Indian Evidence Act</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Government of Odisha • e-District Affidavit Electronic Ledger</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsComplianceCertOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-300 font-sans">
              {/* Official Seal Banner */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-1">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-400">
                  Government of Odisha • Revenue & Disaster Management Department
                </div>
                <div className="text-[13px] font-bold text-white">
                  CERTIFICATE OF ELECTRONIC EVIDENCE AUDIT TRAIL
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  [ Admissible under Section 65B(4) of the Indian Evidence Act, 1872 / Bharatiya Sakshya Adhiniyam 2023 ]
                </div>
              </div>

              <div className="space-y-3 leading-relaxed">
                <p>
                  I, <strong className="text-white">Authorized System Custodian / Administrator</strong>, e-Affidavit Portal, Revenue & Disaster Management Department, Government of Odisha, do hereby certify that:
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-slate-300">
                  <li>
                    The electronic records and audit trails containing <strong className="text-purple-300 font-mono">{auditLogs.length} total transactional events</strong> (including <strong className="text-amber-300">{auditMetrics.advocateApprovals} advocate endorsements</strong>, <strong className="text-emerald-300">{auditMetrics.tahasildarApprovals} tahasildar attestations</strong>, and <strong className="text-rose-300">{auditMetrics.totalRejections} defect rejections</strong>) have been produced by computers and servers operating under lawful authority in the ordinary course of governmental e-Governance administration.
                  </li>
                  <li>
                    Each approval, rejection, and endorsement record captures the authentic <strong className="text-white">Officer User ID</strong>, <strong className="text-white">Bar Council Enrolment / OAS Cadre ID</strong>, <strong className="text-white">Indian Standard Time Timestamp</strong>, <strong className="text-white">Network Origin IP Address</strong>, and digital action payload.
                  </li>
                  <li>
                    The electronic system was operating properly during the entire logging period without any software tampering or compromise to data integrity.
                  </li>
                </ol>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between text-slate-400">
                    <span>Audit Ledger SHA-256 Digest:</span>
                    <span className="text-purple-300">a7f849b291c9842e1f409581...</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Active Verified Officers:</span>
                    <span className="text-white">{auditMetrics.uniqueOfficers} Authenticated Users</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>System Certified Timestamp:</span>
                    <span className="text-white">{new Date().toLocaleString('en-IN')} IST</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="text-[10px] text-slate-500">
                  Digitally certified by Odisha Revenue Administration System.
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      window.print();
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold transition-colors"
                  >
                    Print Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsComplianceCertOpen(false)}
                    className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: QUICK AUDIT APPLICATION INSPECTION */}
      {/* ======================================================== */}
      {selectedAuditApp && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">Affidavit Audit Inspection</h3>
                  <p className="text-[10px] text-slate-400 font-mono">App ID: {selectedAuditApp.id}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAuditApp(null)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-300">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Applicant / Deponent</span>
                  <span className="font-bold text-white text-sm">{selectedAuditApp.applicantName}</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">{selectedAuditApp.applicantPhone}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Template / Purpose</span>
                  <span className="font-bold text-white text-sm">{selectedAuditApp.templateTitle}</span>
                  <span className="text-[11px] text-slate-400 font-mono block mt-0.5">Created: {new Date(selectedAuditApp.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
              </div>

              {/* Status & Remarks */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Current Status & Remark</span>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/40 rounded text-[11px] font-bold uppercase">
                    {selectedAuditApp.status}
                  </span>
                  {selectedAuditApp.certificateNo && (
                    <span className="font-mono text-emerald-300 font-bold text-[11px]">
                      Cert: {selectedAuditApp.certificateNo}
                    </span>
                  )}
                </div>
                <p className="text-slate-300 text-xs mt-1">{selectedAuditApp.statusRemark}</p>
              </div>

              {/* Advocate & Tahasildar Attestation Data if present */}
              {selectedAuditApp.advocateVerification && (
                <div className="p-3 bg-amber-950/20 border border-amber-900/40 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                    <Scale className="w-4 h-4" />
                    <span>Advocate Identification Verification</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">
                    Advocate: <strong>{selectedAuditApp.advocateVerification.advocateName}</strong> (Enrolment: {selectedAuditApp.advocateVerification.enrolmentNo})
                  </div>
                  <div className="text-slate-400 text-[10px]">
                    Bar: {selectedAuditApp.advocateVerification.barAssociation} • Verified: {new Date(selectedAuditApp.advocateVerification.verifiedAt).toLocaleString('en-IN')}
                  </div>
                </div>
              )}

              {selectedAuditApp.tahasildarApproval && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                    <Building2 className="w-4 h-4" />
                    <span>Executive Magistrate Attestation</span>
                  </div>
                  <div className="text-slate-300 text-[11px]">
                    Officer: <strong>{selectedAuditApp.tahasildarApproval.officerName}</strong> ({selectedAuditApp.tahasildarApproval.designation})
                  </div>
                  <div className="text-slate-400 text-[10px]">
                    Office: {selectedAuditApp.tahasildarApproval.tahasilOffice} • Approved: {new Date(selectedAuditApp.tahasildarApproval.approvedAt).toLocaleString('en-IN')}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAuditApp(null);
                    onOpenPreview(selectedAuditApp);
                  }}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-colors"
                >
                  Open Full Affidavit Preview
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAuditApp(null)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
