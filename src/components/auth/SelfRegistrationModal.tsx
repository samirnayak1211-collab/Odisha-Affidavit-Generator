import React, { useState } from 'react';
import { Scale, Building2, CheckCircle2, ShieldCheck, ArrowRight, X } from 'lucide-react';
import { registerNewAdvocate, registerNewTahasildar } from '../../utils/workflowStorage';

interface SelfRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: 'advocate' | 'tahasildar';
  onSuccessRegistered?: (role: 'advocate' | 'tahasildar', name: string) => void;
}

export const SelfRegistrationModal: React.FC<SelfRegistrationModalProps> = ({
  isOpen,
  onClose,
  defaultRole = 'advocate',
  onSuccessRegistered,
}) => {
  const [activeType, setActiveType] = useState<'advocate' | 'tahasildar'>(defaultRole);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{ id: string; name: string } | null>(null);

  // Advocate fields
  const [advFullName, setAdvFullName] = useState('');
  const [advEnrolmentNo, setAdvEnrolmentNo] = useState('');
  const [advBarAssociation, setAdvBarAssociation] = useState('District Bar Association');
  const [advDistrict, setAdvDistrict] = useState('Khurda');
  const [advMobile, setAdvMobile] = useState('');
  const [advEmail, setAdvEmail] = useState('');
  const [advIdProofType, setAdvIdProofType] = useState<'Bar Council ID Card' | 'Aadhaar'>('Bar Council ID Card');
  const [advIdProofNumber, setAdvIdProofNumber] = useState('');
  const [advExperience, setAdvExperience] = useState(3);

  // Tahasildar fields
  const [tahOfficerName, setTahOfficerName] = useState('');
  const [tahCadreId, setTahCadreId] = useState('');
  const [tahDesignation, setTahDesignation] = useState('Addl. Tahasildar & Executive Magistrate');
  const [tahOffice, setTahOffice] = useState('Tahasil Office');
  const [tahDistrict, setTahDistrict] = useState('Khurda');
  const [tahMobile, setTahMobile] = useState('');
  const [tahEmail, setTahEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmitAdvocate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advFullName || !advEnrolmentNo || !advMobile) {
      alert('Please fill in your Full Name, Enrolment Number, and Mobile.');
      return;
    }
    const created = registerNewAdvocate({
      fullName: advFullName,
      enrolmentNo: advEnrolmentNo,
      barAssociation: advBarAssociation,
      district: advDistrict,
      state: 'Odisha',
      mobile: advMobile,
      email: advEmail || `${advEnrolmentNo.replace(/[^a-zA-Z0-9]/g, '')}@barcouncil.od.gov.in`,
      idProofType: advIdProofType,
      idProofNumber: advIdProofNumber || 'ID-VERIFY-REQ',
      experienceYears: Number(advExperience),
      remarks: 'Self-registration from login gateway. Awaiting Bar Council & Admin scrutiny.',
    });

    setSuccessInfo({ id: created.id, name: created.fullName });
    setIsSuccess(true);
    if (onSuccessRegistered) onSuccessRegistered('advocate', created.fullName);
  };

  const handleSubmitTahasildar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tahOfficerName || !tahCadreId || !tahOffice) {
      alert('Please fill in Officer Name, OAS Cadre ID, and Tahasil Office.');
      return;
    }
    const created = registerNewTahasildar({
      officerName: tahOfficerName,
      cadreId: tahCadreId,
      designation: tahDesignation,
      tahasilOffice: tahOffice,
      district: tahDistrict,
      state: 'Odisha',
      mobile: tahMobile,
      email: tahEmail || `tahasildar.${tahDistrict.toLowerCase()}@odisha.gov.in`,
      dscCertSerial: `OD-REV-DSC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      remarks: 'Self-registration from revenue portal. Awaiting District Magistrate clearance.',
    });

    setSuccessInfo({ id: created.id, name: created.officerName });
    setIsSuccess(true);
    if (onSuccessRegistered) onSuccessRegistered('tahasildar', created.officerName);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm font-bold">New Registration & Enrolment Application</h3>
              <p className="text-[11px] text-slate-400">
                Government of Odisha • I.G. of Registration & Revenue Department
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">Application Submitted to Administrator!</h4>
              <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                Thank you, <strong>{successInfo?.name}</strong>. Your registration request (ID: <span className="font-mono font-bold text-blue-700">{successInfo?.id}</span>) has been securely forwarded to the State Administrator (I.G. Registration & Revenue Dept) for scrutiny and approval.
              </p>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-left space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <span>⚡ Admin Scrutiny & Approval Workflow:</span>
              </p>
              <p className="text-[11px]">
                1. Administrator logs into <strong>Admin Desk (प्रशासक नियंत्रण)</strong>.<br />
                2. Verifies your Bar Council ID / OAS Cadre credentials against government records.<br />
                3. Approves your profile for instant digital attestation access.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Close & Return to Login
            </button>
          </div>
        ) : (
          <div className="p-6">
            {/* Toggle Role Type */}
            <div className="flex bg-slate-100 p-1 rounded-xl mb-5 border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveType('advocate')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeType === 'advocate'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Scale className="w-4 h-4" />
                <span>1. Advocate / Notary (वकील पंजीकरण)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveType('tahasildar')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeType === 'tahasildar'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>2. Tahasildar / OAS (तहसीलदार पंजीकरण)</span>
              </button>
            </div>

            {/* Advocate Form */}
            {activeType === 'advocate' && (
              <form onSubmit={handleSubmitAdvocate} className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Legal Name (as on Bar Roll)</label>
                  <input
                    type="text"
                    value={advFullName}
                    onChange={(e) => setAdvFullName(e.target.value)}
                    placeholder="e.g. Adv. Soumya Ranjan Mohapatra, LL.B."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Bar Council Enrolment No.</label>
                    <input
                      type="text"
                      value={advEnrolmentNo}
                      onChange={(e) => setAdvEnrolmentNo(e.target.value)}
                      placeholder="e.g. O-2940/2018"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Years of Practice</label>
                    <input
                      type="number"
                      value={advExperience}
                      onChange={(e) => setAdvExperience(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Bar Association & Court</label>
                  <input
                    type="text"
                    value={advBarAssociation}
                    onChange={(e) => setAdvBarAssociation(e.target.value)}
                    placeholder="e.g. District & Sessions Bar Association, Berhampur / Cuttack"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">District</label>
                    <input
                      type="text"
                      value={advDistrict}
                      onChange={(e) => setAdvDistrict(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Mobile (for OTP & Verification)</label>
                    <input
                      type="tel"
                      value={advMobile}
                      onChange={(e) => setAdvMobile(e.target.value)}
                      placeholder="9861XXXXXX"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600">
                  ℹ️ <strong>Admin Approval Notice:</strong> After submission, your credentials will appear in the <strong>State Administrator Desk</strong> for Bar verification and e-Seal issuance.
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    <span>Submit Registration Application</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            {/* Tahasildar Form */}
            {activeType === 'tahasildar' && (
              <form onSubmit={handleSubmitTahasildar} className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Officer Name (with Title)</label>
                  <input
                    type="text"
                    value={tahOfficerName}
                    onChange={(e) => setTahOfficerName(e.target.value)}
                    placeholder="e.g. Sri Raghunath Behera, OAS-I"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">OAS Cadre ID</label>
                    <input
                      type="text"
                      value={tahCadreId}
                      onChange={(e) => setTahCadreId(e.target.value)}
                      placeholder="e.g. OAS-2020-562"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Designation</label>
                    <select
                      value={tahDesignation}
                      onChange={(e) => setTahDesignation(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="Tahasildar & Executive Magistrate">Tahasildar & Executive Magistrate</option>
                      <option value="Addl. Tahasildar & Executive Magistrate">Addl. Tahasildar & Executive Magistrate</option>
                      <option value="Sub-Collector & Sub-Divisional Magistrate">Sub-Collector & SDM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Tahasil Office Name & Jurisdiction</label>
                  <input
                    type="text"
                    value={tahOffice}
                    onChange={(e) => setTahOffice(e.target.value)}
                    placeholder="e.g. Tahasil Office Bhubaneswar, Dist - Khurda"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">District</label>
                    <input
                      type="text"
                      value={tahDistrict}
                      onChange={(e) => setTahDistrict(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Official Mobile (Govt. SIM)</label>
                    <input
                      type="tel"
                      value={tahMobile}
                      onChange={(e) => setTahMobile(e.target.value)}
                      placeholder="9437XXXXXX"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600">
                  🏛️ <strong>Revenue Clearance Notice:</strong> The State Administrator will map your OAS Cadre to the Tahasil jurisdiction and configure your Digital Signature Certificate (DSC).
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    <span>Submit Officer Enrolment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
