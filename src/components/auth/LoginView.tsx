import React, { useState, useEffect } from 'react';
import { UserRole, AdvocateRegistration, TahasildarRegistration } from '../../types/workflow';
import { 
  getStoredAdvocates, 
  getStoredTahasildars 
} from '../../utils/workflowStorage';
import { SelfRegistrationModal } from './SelfRegistrationModal';
import { 
  User, 
  Scale, 
  Building2, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  FileText, 
  Sparkles,
  Phone,
  Award,
  ChevronRight,
  Stamp,
  UserPlus,
  AlertTriangle,
  HelpCircle,
  KeyRound
} from 'lucide-react';

interface LoginViewProps {
  onLogin: (role: UserRole, userProfile?: { name: string; id: string; designation?: string }) => void;
  onTrackDirect: (appId: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin, onTrackDirect }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('public');
  const [searchTrackingId, setSearchTrackingId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSelfRegOpen, setIsSelfRegOpen] = useState(false);
  const [pendingApprovalAlert, setPendingApprovalAlert] = useState<{ title: string; message: string } | null>(null);

  // Dynamic Advocates & Tahasildars from storage
  const [advocatesList, setAdvocatesList] = useState<AdvocateRegistration[]>([]);
  const [tahasildarsList, setTahasildarsList] = useState<TahasildarRegistration[]>([]);
  
  const [selectedAdvocateId, setSelectedAdvocateId] = useState<string>('');
  const [selectedTahasildarId, setSelectedTahasildarId] = useState<string>('');

  // Password & Security State
  const [passwordModalRole, setPasswordModalRole] = useState<UserRole | null>(null);
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginPasswordError, setLoginPasswordError] = useState<string>('');

  const refreshRegisteredUsers = () => {
    const advs = getStoredAdvocates();
    const tahs = getStoredTahasildars();
    setAdvocatesList(advs);
    setTahasildarsList(tahs);

    if (advs.length > 0 && !selectedAdvocateId) {
      setSelectedAdvocateId(advs[0].id);
    }
    if (tahs.length > 0 && !selectedTahasildarId) {
      setSelectedTahasildarId(tahs[0].id);
    }
  };

  useEffect(() => {
    refreshRegisteredUsers();
  }, []);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleOpenPasswordModal = (role: UserRole) => {
    setPasswordModalRole(role);
    // Pre-fill default test password for convenience
    const defaultPw = role === 'public' ? 'citizen123' : role === 'advocate' ? 'advocate123' : role === 'tahasildar' ? 'tahasil123' : 'admin123';
    setLoginPassword(defaultPw);
    setLoginPasswordError('');
  };

  const handleVerifyPasswordAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordModalRole) return;

    const expectedPw = passwordModalRole === 'public' 
      ? 'citizen123' 
      : passwordModalRole === 'advocate' 
      ? 'advocate123' 
      : passwordModalRole === 'tahasildar' 
      ? 'tahasil123' 
      : 'admin123';

    if (loginPassword.trim() !== expectedPw) {
      setLoginPasswordError(`Incorrect password. Default test password for ${passwordModalRole} is: ${expectedPw}`);
      return;
    }

    const roleToLogin = passwordModalRole;
    setPasswordModalRole(null);
    setLoginPassword('');
    setLoginPasswordError('');
    handleQuickLogin(roleToLogin);
  };

  const handleQuickLogin = (role: UserRole) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      
      if (role === 'public') {
        onLogin('public', { name: 'Samir Nayak (Citizen/Deponent)', id: 'CIT-986123' });
      } 
      else if (role === 'advocate') {
        const adv = advocatesList.find(a => a.id === selectedAdvocateId) || advocatesList[0];
        if (adv && adv.status !== 'approved') {
          setPendingApprovalAlert({
            title: `Advocate Access ${adv.status.toUpperCase()}`,
            message: `The registration for ${adv.fullName} (${adv.enrolmentNo}) is currently ${adv.status.toUpperCase()}. It must be approved by the State Administrator (प्रशासक) before you can endorse affidavits.`
          });
          return;
        }
        if (adv) {
          onLogin('advocate', { 
            name: adv.fullName, 
            id: adv.enrolmentNo, 
            designation: `${adv.barAssociation} (${adv.district})` 
          });
        } else {
          onLogin('advocate', { name: 'Adv. P. K. Patnaik, B.Sc., LL.B.', id: 'O-1045/2012', designation: 'High Court & District Bar Association' });
        }
      } 
      else if (role === 'tahasildar') {
        const tah = tahasildarsList.find(t => t.id === selectedTahasildarId) || tahasildarsList[0];
        if (tah && tah.status !== 'approved') {
          setPendingApprovalAlert({
            title: `Tahasildar Access ${tah.status.toUpperCase()}`,
            message: `The official registration for ${tah.officerName} (${tah.cadreId}) is currently ${tah.status.toUpperCase()}. Please ask the State Administrator to grant magisterial DSC authorization.`
          });
          return;
        }
        if (tah) {
          onLogin('tahasildar', { 
            name: tah.officerName, 
            id: tah.cadreId, 
            designation: `${tah.designation}, ${tah.tahasilOffice}` 
          });
        } else {
          onLogin('tahasildar', { name: 'Sri D. K. Pradhan, OAS-I', id: 'OAS-2018-774', designation: 'Executive Magistrate & Addl. Tahasildar' });
        }
      }
      else if (role === 'admin') {
        onLogin('admin', { 
          name: 'Super Administrator (IG Registration & Revenue Dept)', 
          id: 'ADM-OD-GOV-001', 
          designation: 'State Head of e-Governance & Bar Scrutiny' 
        });
      }
    }, 250);
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTrackingId.trim()) {
      alert('Please enter Application ID (e.g. AFF-2026-1001) or Mobile Number.');
      return;
    }
    onTrackDirect(searchTrackingId.trim());
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-100 relative overflow-hidden">
      
      {/* Background Graphic Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header Banner */}
      <header className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-900/30">
            <Stamp className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Odisha e-Affidavit & Digital Attestation Portal
              </h1>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                4-Tier Control Workflow
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Citizen Submission ➔ Advocate Scrutiny ➔ Tahasildar Magisterial DSC ➔ Administrator Control
            </p>
          </div>
        </div>

        {/* New Self Registration Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsSelfRegOpen(true)}
            className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 border border-amber-400/30"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Advocate / Tahasildar Register</span>
            <span className="sm:hidden">Register</span>
          </button>
        </div>
      </header>

      {/* Main Center Login & Role Selection Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-center z-10">
        
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-400/20 rounded-full text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>लॉगिन करें और अपनी भूमिका का चयन करें (Select Your Role)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            e-Affidavit Single Sign-On Gateway
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Choose your role to open your dedicated step-by-step workflow with live A4 preview, Bar Council seals, Revenue DSC attestation, and Administrator registration controls.
          </p>
        </div>

        {/* 4 Role Selection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          
          {/* 1. Citizen / Public */}
          <div 
            onClick={() => handleRoleSelect('public')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative flex flex-col justify-between ${
              selectedRole === 'public'
                ? 'bg-blue-900/30 border-blue-500 ring-2 ring-blue-500/50 shadow-lg shadow-blue-950/60'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
            }`}
          >
            {selectedRole === 'public' && (
              <span className="absolute top-4 right-4 bg-blue-500 text-white p-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mb-3">
                <User className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                Step 1: Citizen
              </span>
              <h3 className="text-base font-bold text-white mt-1">1. Citizen / VLE</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Draft 50+ Odisha affidavits, configure stamp paper, e-Sign, and submit to Advocate Desk.
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-800 space-y-1 text-[10px] text-slate-400">
                <p className="text-slate-300">✓ 50+ Govt Schemed Formats</p>
                <p className="text-slate-300">✓ ₹10 to ₹100 e-Stamp Config</p>
                <p className="text-slate-300">✓ Instant Advocate Submission</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenPasswordModal('public');
              }}
              className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Login Citizen (नागरिक)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 2. Advocate / Notary */}
          <div 
            onClick={() => handleRoleSelect('advocate')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative flex flex-col justify-between ${
              selectedRole === 'advocate'
                ? 'bg-amber-900/30 border-amber-500 ring-2 ring-amber-500/50 shadow-lg shadow-amber-950/60'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
            }`}
          >
            {selectedRole === 'advocate' && (
              <span className="absolute top-4 right-4 bg-amber-500 text-white p-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mb-3">
                <Scale className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Step 2: Scrutiny
              </span>
              <h3 className="text-base font-bold text-white mt-1">2. Advocate Desk</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Review citizen drafts, verify Aadhaar deponent ID, sign with Bar seal, and forward.
              </p>

              {/* Advocate Selection Dropdown */}
              <div className="mt-3 pt-2.5 border-t border-slate-800" onClick={(e) => e.stopPropagation()}>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Select Registered Advocate:
                </label>
                <select
                  value={selectedAdvocateId}
                  onChange={(e) => setSelectedAdvocateId(e.target.value)}
                  className="w-full px-2 py-1 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-medium focus:border-amber-500"
                >
                  {advocatesList.map((adv) => (
                    <option key={adv.id} value={adv.id}>
                      {adv.fullName} ({adv.enrolmentNo}) {adv.status !== 'approved' ? `[${adv.status.toUpperCase()}]` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenPasswordModal('advocate');
              }}
              className="mt-4 w-full py-2 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Login Advocate (अधिवक्ता)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3. Tahasildar / Magistrate */}
          <div 
            onClick={() => handleRoleSelect('tahasildar')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative flex flex-col justify-between ${
              selectedRole === 'tahasildar'
                ? 'bg-emerald-900/30 border-emerald-500 ring-2 ring-emerald-500/50 shadow-lg shadow-emerald-950/60'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
            }`}
          >
            {selectedRole === 'tahasildar' && (
              <span className="absolute top-4 right-4 bg-emerald-500 text-white p-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Step 3: Revenue DSC
              </span>
              <h3 className="text-base font-bold text-white mt-1">3. Tahasildar Desk</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Review verified files, apply official Magisterial DSC, and issue final e-Affidavits.
              </p>

              {/* Tahasildar Selection Dropdown */}
              <div className="mt-3 pt-2.5 border-t border-slate-800" onClick={(e) => e.stopPropagation()}>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Select Registered Officer:
                </label>
                <select
                  value={selectedTahasildarId}
                  onChange={(e) => setSelectedTahasildarId(e.target.value)}
                  className="w-full px-2 py-1 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white font-medium focus:border-emerald-500"
                >
                  {tahasildarsList.map((tah) => (
                    <option key={tah.id} value={tah.id}>
                      {tah.officerName} ({tah.cadreId}) {tah.status !== 'approved' ? `[${tah.status.toUpperCase()}]` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenPasswordModal('tahasildar');
              }}
              className="mt-4 w-full py-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Login Tahasildar (तहसीलदार)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4. Administrator / Super Admin Control */}
          <div 
            onClick={() => handleRoleSelect('admin')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative flex flex-col justify-between ${
              selectedRole === 'admin'
                ? 'bg-purple-900/30 border-purple-500 ring-2 ring-purple-500/50 shadow-lg shadow-purple-950/60'
                : 'bg-slate-900/70 border-slate-800 hover:border-purple-900/50 hover:bg-slate-900'
            }`}
          >
            {selectedRole === 'admin' && (
              <span className="absolute top-4 right-4 bg-purple-500 text-white p-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                Super Admin Control
              </span>
              <h3 className="text-base font-bold text-white mt-1">4. Administrator Desk</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Manage advocate & tahasildar registrations, approve/reject enrolments, audit logs, and security controls.
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-800 space-y-1 text-[10px] text-slate-400">
                <p className="text-purple-300 font-semibold">✓ Approve / Reject Advocates</p>
                <p className="text-purple-300 font-semibold">✓ Map Tahasildar Magisterial DSC</p>
                <p className="text-purple-300 font-semibold">✓ View Full System Audit Trail</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenPasswordModal('admin');
              }}
              className="mt-4 w-full py-2 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Login as Admin (प्रशासक)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Direct Track Status Bar & Self Reg Shortcut */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Direct Application Status Tracking (आवेदनों की स्थिति जांचें)</h4>
              <p className="text-xs text-slate-400">Already applied? Track live endorsement status or download certificate without logging in.</p>
            </div>
          </div>

          <form onSubmit={handleTrackSubmit} className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              value={searchTrackingId}
              onChange={(e) => setSearchTrackingId(e.target.value)}
              placeholder="e.g. AFF-2026-1045 or 9861234567"
              className="px-3.5 py-2 text-xs bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono w-full sm:w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-colors whitespace-nowrap font-bold"
            >
              Track 🔍
            </button>
          </form>
        </div>

      </main>

      {/* Footer Info */}
      <footer className="px-6 py-4 border-t border-slate-900 bg-slate-950/80 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 z-10">
        <div>
          Government of Odisha • Law Department & Revenue & Disaster Management Portal
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span>✓ Bar Council Registration Control</span>
          <span>✓ Executive Magistrate OAS Cadre</span>
          <span>✓ Sec. 65B Evidence Act Logged</span>
        </div>
      </footer>

      {/* Self Registration Modal */}
      <SelfRegistrationModal
        isOpen={isSelfRegOpen}
        onClose={() => {
          setIsSelfRegOpen(false);
          refreshRegisteredUsers();
        }}
        onSuccessRegistered={() => {
          refreshRegisteredUsers();
        }}
      />

      {/* Password Prompt Modal */}
      {passwordModalRole && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full text-left space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white capitalize">
                    {passwordModalRole} Portal Login
                  </h3>
                  <p className="text-[11px] text-slate-400">Enter secure password to continue</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalRole(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleVerifyPasswordAndLogin} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                  Secure Password / Passcode:
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginPasswordError('');
                  }}
                  placeholder="Enter password..."
                  autoFocus
                  className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-xl text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              {loginPasswordError && (
                <div className="p-2.5 bg-rose-950/50 border border-rose-800 rounded-xl text-[11px] text-rose-300 leading-tight">
                  {loginPasswordError}
                </div>
              )}

              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800/80 text-[10px] text-slate-400 space-y-0.5">
                <div className="font-semibold text-slate-300">💡 Default Test Passwords:</div>
                <div>• Citizen / Public: <code className="text-indigo-300 font-mono">citizen123</code></div>
                <div>• Advocate: <code className="text-amber-300 font-mono">advocate123</code></div>
                <div>• Tahasildar: <code className="text-emerald-300 font-mono">tahasil123</code></div>
                <div>• Administrator: <code className="text-purple-300 font-mono">admin123</code></div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setPasswordModalRole(null)}
                  className="flex-1 py-2 text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-sm"
                >
                  Authenticate 🔐
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pending Approval Alert Modal */}
      {pendingApprovalAlert && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/50 rounded-2xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{pendingApprovalAlert.title}</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {pendingApprovalAlert.message}
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 text-left">
              💡 <strong>How to approve?</strong> Login as <strong>Administrator (प्रशासक)</strong> from the 4th card on the login screen, open the Advocate/Tahasildar tab, and click <strong>Approve</strong>.
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPendingApprovalAlert(null)}
                className="flex-1 py-2 text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setPendingApprovalAlert(null);
                  handleQuickLogin('admin');
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-colors"
              >
                Login as Admin 🛡️
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
