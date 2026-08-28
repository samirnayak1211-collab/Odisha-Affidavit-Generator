import React from 'react';
import { UserRole } from '../../types/workflow';
import { 
  User, 
  Scale, 
  Building2, 
  Search, 
  Send, 
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  LogOut,
  Sliders,
  Award,
  Edit3
} from 'lucide-react';

export type ActiveAppView = 'form_editor' | 'citizen_certificates' | 'advocate_portal' | 'tahasildar_portal' | 'track_portal' | 'admin_portal';

interface RoleWorkflowBarProps {
  currentRole: UserRole;
  activeView: ActiveAppView;
  onChangeView: (view: ActiveAppView) => void;
  onChangeRole: (role: UserRole) => void;
  pendingAdvocateCount: number;
  pendingTahasildarCount: number;
  approvedCount: number;
  pendingRegistrationCount?: number;
  onSubmitClick: () => void;
  onLogout?: () => void;
  onEditProfile?: () => void;
  userProfile?: { name: string; id: string; designation?: string } | null;
}

export const RoleWorkflowBar: React.FC<RoleWorkflowBarProps> = ({
  currentRole,
  activeView,
  onChangeView,
  onChangeRole,
  pendingAdvocateCount,
  pendingTahasildarCount,
  approvedCount,
  pendingRegistrationCount = 0,
  onSubmitClick,
  onLogout,
  onEditProfile,
  userProfile,
}) => {
  return (
    <div className="bg-slate-900 text-white px-3 sm:px-5 py-2 flex flex-wrap items-center justify-start gap-2 border-b border-slate-800 shrink-0 z-10 shadow-inner">
      {/* 4 Logins / Roles & Track Status Tab Bar */}
      <div className="flex items-center flex-wrap justify-start gap-1.5 py-0.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden lg:inline">
          Portals & Roles:
        </span>

        {/* 1. Public / Citizen Login */}
        <button
          type="button"
          onClick={() => {
            onChangeRole('public');
            onChangeView('form_editor');
          }}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'form_editor'
              ? 'bg-blue-600 text-white shadow-xs ring-1 ring-blue-400'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>1. Citizen / VLE 👤</span>
        </button>

        {/* Citizen My Issued Certificates Button */}
        <button
          type="button"
          onClick={() => {
            onChangeRole('public');
            onChangeView('citizen_certificates');
          }}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'citizen_certificates'
              ? 'bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-400'
              : 'bg-slate-800/80 text-emerald-300 hover:text-white hover:bg-slate-800 border border-emerald-500/30'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-emerald-400" />
          <span>My Certificates 🏆</span>
          {approvedCount > 0 && (
            <span className="bg-emerald-400 text-emerald-950 text-[10px] font-black px-1.5 py-0.2 rounded-full ml-0.5 animate-pulse">
              {approvedCount}
            </span>
          )}
        </button>

        {/* 2. Advocate Login */}
        <button
          type="button"
          onClick={() => {
            onChangeRole('advocate');
            onChangeView('advocate_portal');
          }}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'advocate_portal'
              ? 'bg-amber-600 text-white shadow-xs ring-1 ring-amber-400'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>2. Advocate Desk ⚖️</span>
          {pendingAdvocateCount > 0 && (
            <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-1.5 py-0.2 rounded-full ml-0.5">
              {pendingAdvocateCount}
            </span>
          )}
        </button>

        {/* 3. Tahasildar Login */}
        <button
          type="button"
          onClick={() => {
            onChangeRole('tahasildar');
            onChangeView('tahasildar_portal');
          }}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'tahasildar_portal'
              ? 'bg-emerald-600 text-white shadow-xs ring-1 ring-emerald-400'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>3. Tahasildar / OAS 🏛️</span>
          {pendingTahasildarCount > 0 && (
            <span className="bg-emerald-400 text-emerald-950 text-[10px] font-black px-1.5 py-0.2 rounded-full ml-0.5">
              {pendingTahasildarCount}
            </span>
          )}
        </button>

        {/* 4. Administrator Super Admin Portal */}
        <button
          type="button"
          onClick={() => {
            onChangeRole('admin');
            onChangeView('admin_portal');
          }}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'admin_portal'
              ? 'bg-purple-600 text-white shadow-xs ring-1 ring-purple-400'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
          <span>4. Administrator 🛡️</span>
          {pendingRegistrationCount > 0 && (
            <span className="bg-purple-300 text-purple-950 text-[10px] font-black px-1.5 py-0.2 rounded-full ml-0.5 animate-pulse">
              {pendingRegistrationCount} Reg
            </span>
          )}
        </button>

        {/* Track Status */}
        <button
          type="button"
          onClick={() => onChangeView('track_portal')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeView === 'track_portal'
              ? 'bg-indigo-600 text-white shadow-xs ring-1 ring-indigo-400'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Track Status 🔍</span>
          {approvedCount > 0 && (
            <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-0.5">
              {approvedCount}
            </span>
          )}
        </button>

        {/* Action: Quick Submit Button */}
        {activeView === 'form_editor' && (
          <button
            type="button"
            onClick={onSubmitClick}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm transition-all animate-pulse hover:animate-none shrink-0"
            title="Submit this affidavit for Advocate & Tahasildar attestation"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit to Advocate 🚀</span>
          </button>
        )}

        {/* Logout / Switch Role Button */}
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/50 rounded-lg transition-colors shrink-0"
            title="Logout and return to Portal Selection Screen"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        )}

        {/* Logged in User Badge & Profile Edit */}
        {userProfile && (
          <button
            type="button"
            onClick={onEditProfile}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-750 px-2.5 py-1 rounded-lg border border-slate-700 text-xs shrink-0 ml-1 transition-colors group cursor-pointer"
            title="Click to edit your user profile and credentials"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-semibold text-slate-200 truncate max-w-[130px]">{userProfile.name}</span>
            <Edit3 className="w-3 h-3 text-slate-400 group-hover:text-blue-400 transition-colors" />
          </button>
        )}
      </div>
    </div>
  );
};
