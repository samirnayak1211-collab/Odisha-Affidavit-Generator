import React, { useState, useMemo } from 'react';
import { 
  Send, 
  X, 
  CheckCircle2, 
  Scale, 
  Building2, 
  ShieldCheck, 
  Phone, 
  Mail, 
  FileText, 
  ArrowRight,
  User,
  AlertCircle
} from 'lucide-react';
import { AffidavitFormData, StampSettings, QRCodeSettings, TypographySettings, DigitalSignatureSettings } from '../../types';
import { createNewApplication } from '../../utils/workflowStorage';
import { WorkflowApplication } from '../../types/workflow';
import { validateAffidavitFormData } from '../../utils/validation';

interface CitizenSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: AffidavitFormData;
  stampSettings: StampSettings;
  qrSettings: QRCodeSettings;
  typography: TypographySettings;
  digitalSignature: DigitalSignatureSettings;
  onSubmitSuccess: (newApp: WorkflowApplication) => void;
  onNavigateToRole: (role: 'public' | 'advocate' | 'tahasildar') => void;
  onNavigateToTrack: (appId: string) => void;
}

export const CitizenSubmitModal: React.FC<CitizenSubmitModalProps> = ({
  isOpen,
  onClose,
  formData,
  stampSettings,
  qrSettings,
  typography,
  digitalSignature,
  onSubmitSuccess,
  onNavigateToRole,
  onNavigateToTrack,
}) => {
  const [phone, setPhone] = useState('9861234567');
  const [email, setEmail] = useState('applicant@example.com');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<WorkflowApplication | null>(null);

  const validation = useMemo(() => {
    return validateAffidavitFormData(formData);
  }, [formData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      alert('Please enter a valid 10-digit mobile number for status tracking notifications.');
      return;
    }
    if (!agreeTerms) {
      alert('Please accept the deponent declaration before submitting.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const newApp = createNewApplication(
        formData,
        stampSettings,
        qrSettings,
        typography,
        digitalSignature,
        phone,
        email
      );

      setIsSubmitting(false);
      setSubmittedApp(newApp);
      onSubmitSuccess(newApp);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-700 to-indigo-800 text-white">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-white/10 rounded-xl">
              <Send className="w-5 h-5 text-blue-200" />
            </span>
            <div>
              <h3 className="font-bold text-base">
                Submit Application for Legal Attestation
              </h3>
              <p className="text-xs text-blue-200">
                Direct submission to Advocate & Tahasildar revenue pipeline
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedApp ? (
          /* Submission Success View */
          <div className="p-6 space-y-5 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-900">
                Application Submitted Successfully!
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Your e-Affidavit has been generated and forwarded to the Advocate verification queue.
              </p>
            </div>

            {/* Tracking Reference Pill */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-left space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Application Reference No:</span>
                <span className="font-mono text-sm font-black text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded border border-blue-300">
                  {submittedApp.id}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Applicant:</span>
                <strong className="text-slate-900">{submittedApp.applicantName}</strong>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Current Status:</span>
                <span className="text-amber-800 font-bold bg-amber-100 px-2 py-0.5 rounded">
                  Pending Advocate Verification
                </span>
              </div>
            </div>

            {/* Workflow Next Steps Info */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-left text-xs space-y-1.5 text-blue-900">
              <p className="font-bold flex items-center gap-1">
                <Scale className="w-3.5 h-3.5 text-blue-700" />
                What happens next?
              </p>
              <p className="text-[11px] text-blue-800">
                1. Advocate verifies your deponent identity & signs with Bar seal.<br />
                2. Tahasildar / Magistrate examines & applies official Revenue DSC stamp.<br />
                3. Certificate is issued for instant PDF download.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToTrack(submittedApp.id);
                }}
                className="flex-1 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Track Status Live</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToRole('advocate');
                }}
                className="flex-1 py-2.5 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Test Advocate Portal</span>
              </button>
            </div>
          </div>
        ) : (
          /* Submission Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Deponent Preview Summary */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <User className="w-4 h-4 text-blue-600" />
                <span>Applicant & Document Details</span>
              </div>
              <p className="text-slate-600">Deponent: <strong className="text-slate-900">{formData.deponentName || 'Deponent User'}</strong></p>
              <p className="text-slate-600">Template: {formData.customTitle}</p>
              <p className="text-slate-600">Aadhaar: <strong className="font-mono text-slate-800">{formData.aadhaarNumber || 'Not provided'}</strong></p>
              {formData.panNumber && (
                <p className="text-slate-600">PAN: <strong className="font-mono text-slate-800">{formData.panNumber}</strong></p>
              )}
            </div>

            {/* Zod Validation Feedback in Modal */}
            {!validation.isValid && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-rose-800">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Pattern Warnings ({validation.errorList.length})</span>
                </div>
                <ul className="list-disc list-inside text-[11px] text-rose-700 space-y-0.5">
                  {validation.errorList.map((err, i) => (
                    <li key={i}>{err.message}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contact Details */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  Mobile Number (for SMS Tracking & OTP alerts) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9861234567"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  Email Address (for Digital Certificate Delivery)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. citizen@example.com"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* 3-Stage Process Card */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Attestation Pipeline:</span>
              <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                <div className="p-2 bg-blue-50 text-blue-800 rounded-lg border border-blue-200 font-medium">
                  <strong>1. Public</strong><br />Submit
                </div>
                <div className="p-2 bg-amber-50 text-amber-800 rounded-lg border border-amber-200 font-medium">
                  <strong>2. Advocate</strong><br />Bar e-Sign
                </div>
                <div className="p-2 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-200 font-medium">
                  <strong>3. Tahasildar</strong><br />DSC Certificate
                </div>
              </div>
            </div>

            {/* Declaration Checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span>
                I solemnly state that the contents of this affidavit are true to my personal knowledge and belief.
              </span>
            </label>

            {/* Submit Actions */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting Application...' : 'Confirm & Submit to Advocate'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
