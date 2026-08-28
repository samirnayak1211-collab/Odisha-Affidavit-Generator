import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Upload, 
  EyeOff, 
  Type, 
  Sliders, 
  Stamp, 
  Building2, 
  User, 
  FileText, 
  Calendar,
  X,
  Plus,
  Trash2,
  Users,
  QrCode,
  ShieldCheck,
  ExternalLink,
  Eye,
  PenTool,
  CheckCircle2,
  RotateCcw,
  Check,
  Send,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  AlertTriangle,
  ShieldAlert,
  Info,
  Bookmark,
  Save
} from 'lucide-react';
import { 
  AffidavitFormData, 
  AffidavitTemplate, 
  StampSettings, 
  TypographySettings, 
  QRCodeSettings,
  AttestationAuthority,
  LegalHeirItem,
  DigitalSignatureSettings,
  SignatureMode,
  AdvocateSignatureMode,
  CustomDraft
} from '../types';
import { AFFIDAVIT_TEMPLATES } from '../data/templates';
import { generateDocRefNumber } from '../utils/qrUtils';
import { 
  validateAffidavitFormData, 
  checkAadhaarStatus, 
  checkPanStatus, 
  getTabForField 
} from '../utils/validation';
import { Scale } from 'lucide-react';

export const STAMP_PAPERS = [
  { value: 10, label: '₹10 Stamp', sub: 'Cyan Blue (Classic)', hindi: 'दस रुपये' },
  { value: 20, label: '₹20 Stamp', sub: 'Cobalt Blue', hindi: 'बीस रुपये' },
  { value: 50, label: '₹50 Stamp', sub: 'Purple', hindi: 'पचास रुपये' },
  { value: 100, label: '₹100 Stamp', sub: 'Amber Bronze', hindi: 'सौ रुपये' },
  { value: 500, label: '₹500 Stamp', sub: 'Emerald Green', hindi: 'पाँच सौ रुपये' },
];

interface FormPanelProps {
  formData: AffidavitFormData;
  stampSettings: StampSettings;
  typography: TypographySettings;
  qrSettings: QRCodeSettings;
  digitalSignature: DigitalSignatureSettings;
  selectedTemplate: AffidavitTemplate;
  onFormChange: (data: Partial<AffidavitFormData>) => void;
  onStampChange: (data: Partial<StampSettings>) => void;
  onTypographyChange: (data: Partial<TypographySettings>) => void;
  onQRChange: (data: Partial<QRCodeSettings>) => void;
  onDigitalSignatureChange: (data: Partial<DigitalSignatureSettings>) => void;
  onSelectTemplate: (templateId: string) => void;
  onAutoFill: () => void;
  onOpenScanModal: () => void;
  onOpenSignatureModal: (target?: 'deponent' | 'advocate' | 'official') => void;
  onSubmitWorkflow?: () => void;
  onOpenMyCertificates?: () => void;
  approvedCertificateCount?: number;
}

export const FormPanel: React.FC<FormPanelProps> = ({
  formData,
  stampSettings,
  typography,
  qrSettings,
  digitalSignature,
  selectedTemplate,
  onFormChange,
  onStampChange,
  onTypographyChange,
  onQRChange,
  onDigitalSignatureChange,
  onSelectTemplate,
  onAutoFill,
  onOpenScanModal,
  onOpenSignatureModal,
  onSubmitWorkflow,
  onOpenMyCertificates,
  approvedCertificateCount = 0
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'content' | 'deponent' | 'digital_sign' | 'qr' | 'layout'>('content');

  // Custom Drafts in LocalStorage
  const [customDrafts, setCustomDrafts] = useState<CustomDraft[]>(() => {
    try {
      const stored = localStorage.getItem('odisha_custom_affidavit_drafts');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [saveDraftModalOpen, setSaveDraftModalOpen] = useState(false);
  const [draftTitleInput, setDraftTitleInput] = useState('');
  const [selectedDraftId, setSelectedDraftId] = useState('');

  const handleSaveCustomDraft = () => {
    const name = draftTitleInput.trim() || formData.customTitle || `${selectedTemplate.title} - Draft`;
    const newDraft: CustomDraft = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      formData: { ...formData },
      templateId: selectedTemplate.id
    };
    const updated = [newDraft, ...customDrafts];
    setCustomDrafts(updated);
    try {
      localStorage.setItem('odisha_custom_affidavit_drafts', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    setDraftTitleInput('');
    setSaveDraftModalOpen(false);
  };

  const handleLoadCustomDraft = (draftId: string) => {
    setSelectedDraftId(draftId);
    if (!draftId) return;
    const found = customDrafts.find(d => d.id === draftId);
    if (found) {
      onFormChange(found.formData);
      if (found.templateId) {
        onSelectTemplate(found.templateId);
      }
    }
  };

  const handleDeleteCustomDraft = (draftId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customDrafts.filter(d => d.id !== draftId);
    setCustomDrafts(updated);
    try {
      localStorage.setItem('odisha_custom_affidavit_drafts', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    if (selectedDraftId === draftId) {
      setSelectedDraftId('');
    }
  };

  // Extract all distinct categories
  const allCategories = useMemo(() => {
    const cats = Array.from(new Set(AFFIDAVIT_TEMPLATES.map(t => t.cat)));
    return cats;
  }, []);

  // Filter templates
  const filteredTemplates = useMemo(() => {
    let list = AFFIDAVIT_TEMPLATES;
    if (selectedCategoryFilter !== 'ALL') {
      list = list.filter(t => t.cat === selectedCategoryFilter);
    }
    const q = searchQuery.toLowerCase().trim();
    if (!q) return list;
    return list.filter(
      t => t.title.toLowerCase().includes(q) || 
           t.cat.toLowerCase().includes(q) || 
           (t.description && t.description.toLowerCase().includes(q))
    );
  }, [searchQuery, selectedCategoryFilter]);

  // Group templates by category
  const groupedTemplates = useMemo(() => {
    const map: Record<string, AffidavitTemplate[]> = {};
    filteredTemplates.forEach(t => {
      if (!map[t.cat]) map[t.cat] = [];
      map[t.cat].push(t);
    });
    return map;
  }, [filteredTemplates]);

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 12);
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    onFormChange({ aadhaarNumber: formatted });
  };

  const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dobVal = e.target.value;
    let exactAge: number | null = null;
    if (dobVal) {
      const birth = new Date(dobVal);
      const ref = formData.verifiedDate ? new Date(formData.verifiedDate) : new Date();
      let age = ref.getFullYear() - birth.getFullYear();
      const monthDiff = ref.getMonth() - birth.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && ref.getDate() < birth.getDate())) {
        age--;
      }
      exactAge = age >= 0 ? age : 0;
    }
    onFormChange({ dob: dobVal, exactAge });
  };

  const handleCustomStampUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        onStampChange({
          customStampUrl: ev.target?.result as string,
          showStampInPreview: true
        });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleCustomSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const url = ev.target?.result as string;
        onFormChange({
          customSignatureUrl: url,
          showOfficialSignature: true
        });
        onDigitalSignatureChange({
          officialSignatureDataUrl: url,
          mode: 'custom_image'
        });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleAddLegalHeir = () => {
    const current = formData.legalHeirs || [];
    const newHeir: LegalHeirItem = {
      id: Date.now().toString(),
      name: '',
      relation: 'Son',
      age: '25 Years',
      maritalStatus: 'Unmarried'
    };
    onFormChange({ legalHeirs: [...current, newHeir] });
  };

  const handleUpdateLegalHeir = (id: string, field: keyof LegalHeirItem, value: string) => {
    const current = formData.legalHeirs || [];
    const updated = current.map(h => h.id === id ? { ...h, [field]: value } : h);
    onFormChange({ legalHeirs: updated });
  };

  const handleDeleteLegalHeir = (id: string) => {
    const current = formData.legalHeirs || [];
    onFormChange({ legalHeirs: current.filter(h => h.id !== id) });
  };

  const isLegalHeirTemplate = selectedTemplate.cat === 'Legal Heir & Succession' || selectedTemplate.id.startsWith('legal_heir') || formData.clausesText.includes('[LEGAL_HEIRS_TABLE]');
  const docRef = generateDocRefNumber(formData);

  // Zod-based Form Validation
  const validation = useMemo(() => {
    return validateAffidavitFormData(formData);
  }, [formData]);

  const aadhaarStatus = useMemo(() => {
    return checkAadhaarStatus(formData.aadhaarNumber);
  }, [formData.aadhaarNumber]);

  const panStatus = useMemo(() => {
    return checkPanStatus(formData.panNumber);
  }, [formData.panNumber]);

  const tabErrorCounts = useMemo(() => {
    const counts = {
      content: 0,
      deponent: 0,
      digital_sign: 0,
      qr: 0,
      layout: 0,
    };
    validation.errorList.forEach((err) => {
      if (err.tab && counts[err.tab] !== undefined) {
        counts[err.tab]++;
      }
    });
    return counts;
  }, [validation]);

  const handleNextStep = () => {
    if (activeTab === 'content') {
      setActiveTab('deponent');
    } else if (activeTab === 'deponent') {
      setActiveTab('digital_sign');
    } else if (activeTab === 'digital_sign') {
      setActiveTab('qr');
    } else if (activeTab === 'qr') {
      setActiveTab('layout');
    } else if (activeTab === 'layout' && onSubmitWorkflow) {
      if (!validation.isValid && validation.errorList.length > 0) {
        const firstTab = validation.errorList[0]?.tab || 'deponent';
        setActiveTab(firstTab);
      }
      onSubmitWorkflow();
    }
  };

  const handlePrevStep = () => {
    if (activeTab === 'layout') setActiveTab('qr');
    else if (activeTab === 'qr') setActiveTab('digital_sign');
    else if (activeTab === 'digital_sign') setActiveTab('deponent');
    else if (activeTab === 'deponent') setActiveTab('content');
  };

  return (
    <aside className="w-full lg:w-[480px] xl:w-[510px] bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0 z-10 shadow-xs">
      {/* Search Header */}
      <div className="p-3.5 border-b border-slate-200 bg-slate-50/70 space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-blue-600" />
            Odisha & All India Affidavit Formats
          </label>
          <button
            type="button"
            onClick={onAutoFill}
            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Auto Sample
          </button>
        </div>

        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Subhadra, KALIA, Bank, Warisan, Odisha, Marksheet..."
            className="w-full pl-8 pr-8 py-2 text-xs font-semibold bg-white border border-blue-200 focus:border-blue-500 rounded-lg outline-none shadow-xs text-slate-800"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category quick filter tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[10px]">
          <button
            type="button"
            onClick={() => setSelectedCategoryFilter('ALL')}
            className={`px-2 py-0.5 rounded-full font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategoryFilter === 'ALL'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-slate-200/80 text-slate-700 hover:bg-slate-300'
            }`}
          >
            All Formats ({AFFIDAVIT_TEMPLATES.length})
          </button>
          {allCategories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategoryFilter(cat)}
              className={`px-2 py-0.5 rounded-full font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategoryFilter === cat
                  ? 'bg-blue-600 text-white shadow-2xs font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/60'
              }`}
            >
              {cat === 'Odisha Govt & Schemes' ? '🏛️ Odisha Govt' : cat === 'Banking & Financial' ? '🏦 Banking' : cat === 'Corrections & Rectifications' ? '✍️ Corrections' : cat}
            </button>
          ))}
        </div>

        {/* Approved Certificates Banner for Citizen */}
        {approvedCertificateCount > 0 && onOpenMyCertificates && (
          <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/90 border border-emerald-300 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold">
                ✓
              </span>
              <div>
                <div className="text-xs font-bold text-emerald-950 flex items-center gap-1">
                  <span>{approvedCertificateCount} Approved Certificate(s) Ready!</span>
                </div>
                <div className="text-[10px] text-emerald-800">
                  Signed by Tahasildar & Advocate with Magisterial DSC
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenMyCertificates}
              className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap shadow-2xs flex items-center gap-1"
            >
              <span>View & Download</span>
              <span>→</span>
            </button>
          </div>
        )}

        {/* Custom Drafts Management Bar */}
        <div className="bg-indigo-50/70 border border-indigo-200 rounded-lg p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-indigo-950 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-indigo-600" />
              Custom Drafts ({customDrafts.length})
            </span>
            <button
              type="button"
              onClick={() => {
                setDraftTitleInput(formData.customTitle || selectedTemplate.title);
                setSaveDraftModalOpen(true);
              }}
              className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10.5px] font-bold rounded-lg transition-colors flex items-center gap-1 shadow-2xs cursor-pointer"
            >
              <Save className="w-3 h-3" /> Save Current as Draft
            </button>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedDraftId}
              onChange={(e) => handleLoadCustomDraft(e.target.value)}
              className="flex-1 px-2.5 py-1.5 text-xs font-medium border border-indigo-200 rounded-lg bg-white text-slate-800 focus:border-indigo-500 outline-none cursor-pointer"
            >
              <option value="">📂 Load Saved Custom Draft...</option>
              {customDrafts.map((draft) => (
                <option key={draft.id} value={draft.id}>
                  {draft.name} ({draft.createdAt})
                </option>
              ))}
            </select>
            {selectedDraftId && (
              <button
                type="button"
                onClick={(e) => handleDeleteCustomDraft(selectedDraftId, e)}
                title="Delete Selected Draft"
                className="p-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Template Select Dropdown */}
        <div>
          <select
            value={formData.templateId}
            onChange={(e) => onSelectTemplate(e.target.value)}
            className="w-full py-2 px-2.5 text-xs font-semibold bg-blue-50/60 border border-blue-300 text-blue-900 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            {Object.keys(groupedTemplates).length === 0 ? (
              <option value="">No templates match search</option>
            ) : (
              Object.keys(groupedTemplates).map((cat) => (
                <optgroup key={cat} label={`📂 ${cat} (${groupedTemplates[cat].length})`}>
                  {groupedTemplates[cat].map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </optgroup>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Step-by-Step Progress & Nav Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 px-2 py-1.5 flex items-center justify-between gap-1">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar w-full">
          <button
            type="button"
            onClick={() => setActiveTab('content')}
            className={`flex-1 min-w-[76px] py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'content'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[9px] font-black">1</span>
            <span>Details</span>
            {tabErrorCounts.content > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center animate-pulse shrink-0 ml-0.5" title={`${tabErrorCounts.content} validation issue(s)`}>
                {tabErrorCounts.content}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('deponent')}
            className={`flex-1 min-w-[80px] py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'deponent'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[9px] font-black">2</span>
            <span>Deponent</span>
            {tabErrorCounts.deponent > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center animate-pulse shrink-0 ml-0.5" title={`${tabErrorCounts.deponent} validation issue(s)`}>
                {tabErrorCounts.deponent}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('digital_sign')}
            className={`flex-1 min-w-[88px] py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'digital_sign'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[9px] font-black">3</span>
            <span>e-Sign/Seal</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`flex-1 min-w-[76px] py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'qr'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-[9px] font-black">4</span>
            <span>QR/Stamp</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('layout')}
            className={`flex-1 min-w-[68px] py-1.5 px-2 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'layout'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Sliders className="w-3 h-3" />
            <span>Margins</span>
          </button>
        </div>
      </div>

      {/* Form Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Global Validation Status Notification Banner */}
        {!validation.isValid ? (
          <div className="bg-rose-50/90 border border-rose-200 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-2xs animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <span className="p-1 bg-rose-600 text-white rounded-lg">
                <AlertCircle className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-bold text-rose-950 flex items-center gap-1.5">
                  <span>Validation Warning: {validation.errorList.length} field{validation.errorList.length > 1 ? 's' : ''} need pattern correction</span>
                </div>
                <div className="text-[10.5px] text-rose-700 font-medium">
                  {validation.errorList[0]?.message}
                </div>
              </div>
            </div>
            {validation.errorList[0]?.tab && activeTab !== validation.errorList[0].tab && (
              <button
                type="button"
                onClick={() => setActiveTab(validation.errorList[0].tab!)}
                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white text-[10.5px] font-bold rounded-lg transition-colors whitespace-nowrap shadow-2xs flex items-center gap-1 shrink-0"
              >
                <span>Fix in {validation.errorList[0].tab === 'content' ? 'Details' : 'Deponent'}</span>
                <span>→</span>
              </button>
            )}
          </div>
        ) : (
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Zod Form Validation: All standard pattern requirements verified</span>
            </div>
            <span className="text-[9.5px] bg-emerald-100 text-emerald-800 font-mono font-bold px-1.5 py-0.5 rounded">
              Ready for e-Sign
            </span>
          </div>
        )}

        {/* =========================================
            TAB 1: CONTENT & CASE PARTICULARS
            ========================================= */}
        {activeTab === 'content' && (
          <div className="space-y-4">
            {/* Custom Title Override */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Affidavit Heading Title
              </label>
              <textarea
                rows={2}
                value={formData.customTitle}
                onChange={(e) => onFormChange({ customTitle: e.target.value })}
                className={`w-full px-2.5 py-1.5 text-xs font-bold border rounded bg-white outline-none text-slate-900 transition-colors ${
                  validation.errors.customTitle
                    ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                    : 'border-slate-300 focus:border-blue-500'
                }`}
              />
              {validation.errors.customTitle && (
                <p className="text-[10.5px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                  <span>{validation.errors.customTitle}</span>
                </p>
              )}
            </div>

            {/* Dynamic Particulars / Correction Box */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-blue-950 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-blue-700" />
                  Key Particulars / Application Fields
                </span>
                <span className="text-[10px] font-semibold text-blue-800 bg-blue-100 px-1.5 py-0.5 rounded">
                  {selectedTemplate.cat}
                </span>
              </div>

              {/* Registration / Account / Khata Number */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  {selectedTemplate.fields?.regNoLabel || 'Reference / Reg No. / Account No.'}:
                </label>
                <input
                  type="text"
                  value={formData.regNo}
                  onChange={(e) => onFormChange({ regNo: e.target.value })}
                  placeholder="e.g. B-2024/1045 / A/c 30981245901 / Khata 42/10"
                  className="w-full px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded bg-white focus:border-blue-500 outline-none"
                />
              </div>

              {/* Wrong Entry / Existing Record */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  {selectedTemplate.fields?.wrongEntryLabel || 'Previous / Mistaken Entry'}:
                </label>
                <input
                  type="text"
                  value={formData.wrongEntry}
                  onChange={(e) => onFormChange({ wrongEntry: e.target.value })}
                  placeholder="e.g. Samir Naik / Old Address / Wrong Hospital"
                  className="w-full px-2.5 py-1.5 text-xs font-medium border border-rose-200 bg-rose-50/40 rounded focus:border-rose-400 outline-none text-slate-900"
                />
              </div>

              {/* Correct Entry / Desired Value */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  {selectedTemplate.fields?.correctEntryLabel || 'Correct Authentic Record'}:
                </label>
                <input
                  type="text"
                  value={formData.correctEntry}
                  onChange={(e) => onFormChange({ correctEntry: e.target.value })}
                  placeholder="e.g. SAMIR KUMAR NAYAK / CHC Mohana, Gajapati"
                  className="w-full px-2.5 py-1.5 text-xs font-medium border border-emerald-300 bg-emerald-50/40 rounded focus:border-emerald-500 outline-none text-slate-900 font-semibold"
                />
              </div>
            </div>

            {/* Legal Heir Succession Table Builder */}
            {isLegalHeirTemplate && (
              <div className="bg-amber-50/60 border border-amber-300 rounded-lg p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-700" />
                    Surviving Legal Heirs Schedule
                  </label>
                  <button
                    type="button"
                    onClick={handleAddLegalHeir}
                    className="text-[10px] font-bold text-amber-900 bg-amber-200/80 hover:bg-amber-300 px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3 h-3" /> Add Heir
                  </button>
                </div>

                {/* Deceased particulars */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-700 block mb-0.5">Deceased Person Name:</label>
                    <input
                      type="text"
                      value={formData.deceasedName || ''}
                      onChange={(e) => onFormChange({ deceasedName: e.target.value })}
                      placeholder="LATE RAMESH CHANDRA NAYAK"
                      className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-700 block mb-0.5">Date of Death:</label>
                    <input
                      type="date"
                      value={formData.dateOfDeath || ''}
                      onChange={(e) => onFormChange({ dateOfDeath: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-700 block mb-0.5">Place of Demise:</label>
                    <input
                      type="text"
                      value={formData.placeOfDeath || ''}
                      onChange={(e) => onFormChange({ placeOfDeath: e.target.value })}
                      placeholder="At Residence, Mohana, Gajapati"
                      className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-slate-700 block mb-0.5">Death Certificate No:</label>
                    <input
                      type="text"
                      value={formData.deathCertNo || ''}
                      onChange={(e) => onFormChange({ deathCertNo: e.target.value })}
                      placeholder="D-2024-04-10293"
                      className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                    />
                  </div>
                </div>

                {/* Heirs list */}
                <div className="space-y-2 pt-1">
                  {(formData.legalHeirs || []).map((heir, idx) => (
                    <div key={heir.id} className="flex items-center gap-1.5 bg-white p-1.5 rounded border border-amber-200 text-xs">
                      <span className="font-mono font-bold text-slate-400 w-4 text-center">{idx + 1}.</span>
                      <input
                        type="text"
                        value={heir.name}
                        onChange={(e) => handleUpdateLegalHeir(heir.id, 'name', e.target.value)}
                        placeholder="Legal Heir Name"
                        className="flex-1 px-1.5 py-0.5 border border-slate-200 rounded text-xs font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        value={heir.relation}
                        onChange={(e) => handleUpdateLegalHeir(heir.id, 'relation', e.target.value)}
                        placeholder="Relation (Son/Wife)"
                        className="w-24 px-1.5 py-0.5 border border-slate-200 rounded text-xs"
                      />
                      <input
                        type="text"
                        value={heir.age}
                        onChange={(e) => handleUpdateLegalHeir(heir.id, 'age', e.target.value)}
                        placeholder="Age"
                        className="w-16 px-1.5 py-0.5 border border-slate-200 rounded text-xs text-center"
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteLegalHeir(heir.id)}
                        className="text-slate-400 hover:text-red-600 p-1"
                        title="Remove Heir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Editable Paragraph Clauses */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Affidavit Body Clauses (One paragraph per line)
              </label>
              <textarea
                rows={7}
                value={formData.clausesText}
                onChange={(e) => onFormChange({ clausesText: e.target.value })}
                className={`w-full px-2.5 py-2 text-xs font-mono border rounded bg-white outline-none leading-relaxed text-slate-900 transition-colors ${
                  validation.errors.clausesText
                    ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                    : 'border-slate-300 focus:border-blue-500'
                }`}
              />
              {validation.errors.clausesText && (
                <p className="text-[10.5px] font-semibold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                  <span>{validation.errors.clausesText}</span>
                </p>
              )}
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Available Tags: [NAME], [FATHER_NAME], [DOB_DATE], [REG_NO], [WRONG_ENTRY], [CORRECT_ENTRY]</span>
              </div>
            </div>
          </div>
        )}

        {/* =========================================
            TAB 2: DEPONENT PARTICULARS
            ========================================= */}
        {activeTab === 'deponent' && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  Deponent (Applicant) Identity Details
                </label>
                <span className="text-[10px] font-semibold text-slate-500">
                  Sec 13(3) RBD Act & Evidence Act Compliant
                </span>
              </div>

              {/* Deponent Name */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-slate-700">
                    Deponent Full Legal Name:
                  </label>
                  {validation.errors.deponentName ? (
                    <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                      <AlertCircle className="w-3 h-3" /> Required (Alphabetical)
                    </span>
                  ) : formData.deponentName && formData.deponentName.length >= 2 ? (
                    <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Valid
                    </span>
                  ) : null}
                </div>
                <input
                  type="text"
                  value={formData.deponentName}
                  onChange={(e) => onFormChange({ deponentName: e.target.value.toUpperCase() })}
                  placeholder="SAMIR KUMAR NAYAK"
                  className={`w-full px-2.5 py-1.5 text-xs font-bold uppercase border rounded bg-white outline-none text-slate-900 transition-colors ${
                    validation.errors.deponentName
                      ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                      : 'border-slate-300 focus:border-blue-500'
                  }`}
                />
                {validation.errors.deponentName && (
                  <p className="text-[10.5px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                    <span>{validation.errors.deponentName}</span>
                  </p>
                )}
              </div>

              {/* Guardian Name & Relation */}
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-700">
                      Father / Husband / Guardian:
                    </label>
                    {validation.errors.guardianName ? (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> Required
                      </span>
                    ) : formData.guardianName && formData.guardianName.length >= 2 ? (
                      <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Valid
                      </span>
                    ) : null}
                  </div>
                  <input
                    type="text"
                    value={formData.guardianName}
                    onChange={(e) => onFormChange({ guardianName: e.target.value.toUpperCase() })}
                    placeholder="NARAYAN NAYAK"
                    className={`w-full px-2.5 py-1.5 text-xs font-semibold uppercase border rounded bg-white outline-none transition-colors ${
                      validation.errors.guardianName
                        ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {validation.errors.guardianName && (
                    <p className="text-[10.5px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span>{validation.errors.guardianName}</span>
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Relationship:
                  </label>
                  <select
                    value={formData.relationType}
                    onChange={(e) => onFormChange({ relationType: e.target.value as any })}
                    className="w-full px-2 py-1.5 text-xs font-medium border border-slate-300 rounded bg-white focus:border-blue-500 outline-none cursor-pointer"
                  >
                    <option value="son">Son of</option>
                    <option value="daughter">Daughter of</option>
                    <option value="wife">Wife of</option>
                  </select>
                </div>
              </div>

              {/* Full Address */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-slate-700">
                    Full Permanent Address (Odisha / India):
                  </label>
                  {validation.errors.fullAddress ? (
                    <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                      <AlertCircle className="w-3 h-3" /> Min 5 chars
                    </span>
                  ) : formData.fullAddress && formData.fullAddress.length >= 5 ? (
                    <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Valid Address
                    </span>
                  ) : null}
                </div>
                <textarea
                  rows={2}
                  value={formData.fullAddress}
                  onChange={(e) => onFormChange({ fullAddress: e.target.value })}
                  placeholder="At/Po - Bandhaguda, Ps - Mohana, Dist - Gajapati, Odisha - 761015"
                  className={`w-full px-2.5 py-1.5 text-xs font-medium border rounded bg-white outline-none text-slate-900 transition-colors ${
                    validation.errors.fullAddress
                      ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                      : 'border-slate-300 focus:border-blue-500'
                  }`}
                />
                {validation.errors.fullAddress && (
                  <p className="text-[10.5px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                    <span>{validation.errors.fullAddress}</span>
                  </p>
                )}
              </div>

              {/* DOB & Age */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-700">
                      Date of Birth (DOB):
                    </label>
                    {validation.errors.dob && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> Invalid
                      </span>
                    )}
                  </div>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={handleDobChange}
                    className={`w-full px-2 py-1.5 text-xs font-medium border rounded bg-white outline-none transition-colors ${
                      validation.errors.dob
                        ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {validation.errors.dob && (
                    <p className="text-[10px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span>{validation.errors.dob}</span>
                    </p>
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-700">
                      Age (in Years):
                    </label>
                    {validation.errors.exactAge && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> 0-125 yrs
                      </span>
                    )}
                  </div>
                  <input
                    type="number"
                    value={formData.exactAge !== null ? formData.exactAge : ''}
                    onChange={(e) => onFormChange({ exactAge: e.target.value ? parseInt(e.target.value) : null })}
                    placeholder="e.g. 48"
                    className={`w-full px-2.5 py-1.5 text-xs font-medium border rounded bg-white outline-none font-mono transition-colors ${
                      validation.errors.exactAge
                        ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {validation.errors.exactAge && (
                    <p className="text-[10px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span>{validation.errors.exactAge}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Aadhaar & PAN with Zod Pattern Validation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {/* 1. AADHAAR CARD VALIDATION */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <span>Aadhaar Number:</span>
                    </label>
                    {aadhaarStatus.status === 'valid' && (
                      <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Valid 12-Digit
                      </span>
                    )}
                    {aadhaarStatus.status === 'invalid' && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3 text-rose-600" /> Invalid UIDAI
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={formData.aadhaarNumber}
                    onChange={handleAadhaarChange}
                    placeholder="4512 8963 7410"
                    maxLength={14}
                    className={`w-full px-2.5 py-1.5 text-xs font-mono font-bold border rounded outline-none tracking-wide transition-all ${
                      aadhaarStatus.status === 'invalid'
                        ? 'border-rose-400 bg-rose-50/30 text-rose-950 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : aadhaarStatus.status === 'incomplete'
                        ? 'border-amber-300 bg-amber-50/20 text-slate-900 focus:border-amber-500'
                        : aadhaarStatus.status === 'valid'
                        ? 'border-emerald-400 bg-emerald-50/20 text-slate-900 focus:border-emerald-600'
                        : 'border-slate-300 bg-white focus:border-blue-500'
                    }`}
                  />
                  {/* Aadhaar Pattern Feedback Indicators */}
                  {aadhaarStatus.status === 'invalid' && (
                    <div className="mt-1 p-1.5 bg-rose-50 border border-rose-200 rounded text-[10.5px] font-semibold text-rose-700 flex items-start gap-1.5 animate-in fade-in">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{validation.errors.aadhaarNumber || aadhaarStatus.message}</span>
                    </div>
                  )}
                  {aadhaarStatus.status === 'incomplete' && (
                    <div className="mt-1 px-2 py-0.5 bg-amber-50 border border-amber-200 rounded text-[10px] font-semibold text-amber-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      <span>{aadhaarStatus.message} (Standard 12 digits, cannot start with 0/1)</span>
                    </div>
                  )}
                  {aadhaarStatus.status === 'valid' && (
                    <div className="mt-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-[10px] font-semibold text-emerald-800 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> UIDAI Standard 12-Digit Pattern
                      </span>
                      <span className="font-mono text-[9px] font-bold bg-emerald-100 px-1 rounded text-emerald-800">
                        Passed
                      </span>
                    </div>
                  )}
                </div>

                {/* 2. PAN CARD VALIDATION */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <span>PAN Card (Optional):</span>
                    </label>
                    {panStatus.status === 'valid' && (
                      <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Valid NSDL PAN
                      </span>
                    )}
                    {panStatus.status === 'invalid' && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3 text-rose-600" /> Invalid Format
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={formData.panNumber}
                    onChange={(e) => onFormChange({ panNumber: e.target.value.toUpperCase() })}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    className={`w-full px-2.5 py-1.5 text-xs font-mono font-bold uppercase border rounded outline-none tracking-wide transition-all ${
                      panStatus.status === 'invalid'
                        ? 'border-rose-400 bg-rose-50/30 text-rose-950 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : panStatus.status === 'incomplete'
                        ? 'border-amber-300 bg-amber-50/20 text-slate-900 focus:border-amber-500'
                        : panStatus.status === 'valid'
                        ? 'border-emerald-400 bg-emerald-50/20 text-slate-900 focus:border-emerald-600'
                        : 'border-slate-300 bg-white focus:border-blue-500'
                    }`}
                  />
                  {/* PAN Pattern Feedback Indicators */}
                  {panStatus.status === 'invalid' && (
                    <div className="mt-1 p-1.5 bg-rose-50 border border-rose-200 rounded text-[10.5px] font-semibold text-rose-700 flex items-start gap-1.5 animate-in fade-in">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{validation.errors.panNumber || panStatus.message}</span>
                    </div>
                  )}
                  {panStatus.status === 'incomplete' && (
                    <div className="mt-1 px-2 py-0.5 bg-amber-50 border border-amber-200 rounded text-[10px] font-semibold text-amber-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      <span>{panStatus.message}</span>
                    </div>
                  )}
                  {panStatus.status === 'valid' && (
                    <div className="mt-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-[10px] font-semibold text-emerald-800 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> NSDL/ITD Format: 5 Letters + 4 Digits + 1 Letter
                      </span>
                      <span className="font-mono text-[9px] font-bold bg-emerald-100 px-1 rounded text-emerald-800">
                        Passed
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Verification Place & Date */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-700">
                      Place of Verification:
                    </label>
                    {validation.errors.verifiedPlace && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> Required
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={formData.verifiedPlace}
                    onChange={(e) => onFormChange({ verifiedPlace: e.target.value })}
                    placeholder="Gajapati / Bhubaneswar"
                    className={`w-full px-2.5 py-1.5 text-xs font-medium border rounded bg-white outline-none transition-colors ${
                      validation.errors.verifiedPlace
                        ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {validation.errors.verifiedPlace && (
                    <p className="text-[10px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span>{validation.errors.verifiedPlace}</span>
                    </p>
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-700">
                      Verification Date:
                    </label>
                    {validation.errors.verifiedDate && (
                      <span className="text-[10px] text-rose-600 font-bold flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3" /> Required
                      </span>
                    )}
                  </div>
                  <input
                    type="date"
                    value={formData.verifiedDate}
                    onChange={(e) => onFormChange({ verifiedDate: e.target.value })}
                    className={`w-full px-2 py-1.5 text-xs font-medium border rounded bg-white outline-none transition-colors ${
                      validation.errors.verifiedDate
                        ? 'border-rose-400 bg-rose-50/20 focus:border-rose-600 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-300 focus:border-blue-500'
                    }`}
                  />
                  {validation.errors.verifiedDate && (
                    <p className="text-[10px] font-semibold text-rose-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span>{validation.errors.verifiedDate}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================
            TAB 3: DIGITAL SIGNATURE & e-SIGN CENTER
            ========================================= */}
        {activeTab === 'digital_sign' && (
          <div className="space-y-4">
            {/* Quick Digital Sign Pad Triggers */}
            <div className="p-3 bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white rounded-xl shadow-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-extrabold flex items-center gap-1.5">
                    <PenTool className="w-4 h-4 text-blue-300" />
                    Digital Signature Pad & e-Sign Hub
                  </div>
                  <div className="text-[10.5px] text-blue-100 mt-0.5">
                    Live capture for Advocate Identifier, Deponent, & Court Authority
                  </div>
                </div>
                <span className="text-[9.5px] font-mono font-bold bg-blue-500/30 border border-blue-400/40 text-blue-100 px-2 py-0.5 rounded">
                  Sec 65B & IT Act
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenSignatureModal('advocate')}
                  className="py-1.5 px-2 bg-white hover:bg-blue-50 text-blue-900 font-bold text-[11px] rounded-lg shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  <Scale className="w-3.5 h-3.5 text-blue-700" />
                  <span>Advocate Sign ⚖️</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSignatureModal('deponent')}
                  className="py-1.5 px-2 bg-blue-600/90 hover:bg-blue-600 text-white font-bold text-[11px] rounded-lg border border-blue-400/40 shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  <PenTool className="w-3 h-3" />
                  <span>Deponent ✍️</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSignatureModal('official')}
                  className="py-1.5 px-2 bg-indigo-600/90 hover:bg-indigo-600 text-white font-bold text-[11px] rounded-lg border border-indigo-400/40 shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  <span>🏛️ Official Seal</span>
                </button>
              </div>
            </div>

            {/* 1. DIGITAL ADVOCATE / LEGAL IDENTIFIER SECTION */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-3.5 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-200/80 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-700 text-white flex items-center justify-center shadow-xs">
                    <Scale className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-blue-950 uppercase tracking-wide flex items-center gap-1">
                      Digital Advocate Sign (e-Sign)
                    </label>
                    <p className="text-[10px] text-blue-700">
                      "Identified by me" Bar Council verified digital signature
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {digitalSignature.advocateSignatureDataUrl && (
                    <button
                      type="button"
                      onClick={() => onDigitalSignatureChange({ advocateSignatureDataUrl: null })}
                      className="text-[10px] text-red-600 hover:text-red-800 flex items-center gap-0.5 bg-white px-2 py-0.5 rounded border border-red-200"
                    >
                      <RotateCcw className="w-3 h-3" /> Clear Sign
                    </button>
                  )}
                </div>
              </div>

              {/* Advocate Mode Selector */}
              <div className="space-y-1.5">
                <label className="text-[10.5px] font-bold text-slate-700 block">
                  Advocate Signature & Seal Mode:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    {
                      id: 'advocate_dsc' as AdvocateSignatureMode,
                      title: '⚖️ Digital DSC Token',
                      desc: 'IT Act 2000 & 65B Verified Token'
                    },
                    {
                      id: 'advocate_seal' as AdvocateSignatureMode,
                      title: '🏛️ Bar Seal & Cursive',
                      desc: 'Judicial Blue Stamp with Bar No'
                    },
                    {
                      id: 'drawn_canvas' as AdvocateSignatureMode,
                      title: '✍️ Live Drawn Advocate Sign',
                      desc: 'Interactive hand-drawn stylus/mouse'
                    },
                    {
                      id: 'blank_line' as AdvocateSignatureMode,
                      title: '🖋️ Manual Pen Line',
                      desc: 'Standard physical underline'
                    }
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        onDigitalSignatureChange({ advocateSignatureMode: mode.id });
                        if (mode.id === 'drawn_canvas' && !digitalSignature.advocateSignatureDataUrl) {
                          onOpenSignatureModal('advocate');
                        }
                      }}
                      className={`p-2 rounded-lg border text-left transition-all ${
                        (digitalSignature.advocateSignatureMode || 'advocate_dsc') === mode.id
                          ? 'bg-blue-100/70 border-blue-700 text-blue-950 ring-1 ring-blue-600 shadow-2xs font-semibold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="text-[11.5px] font-bold">{mode.title}</div>
                      <div className="text-[9.5px] text-slate-500 leading-tight mt-0.5">{mode.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advocate Live Drawn Sign Preview */}
              {digitalSignature.advocateSignatureDataUrl ? (
                <div className="bg-white border border-blue-300 rounded-lg p-2 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-2">
                    <img
                      src={digitalSignature.advocateSignatureDataUrl}
                      alt="Advocate Signature"
                      className="h-10 max-w-[150px] object-contain"
                    />
                    <div className="text-[10px] text-slate-700">
                      <div className="font-bold text-blue-950">{digitalSignature.advocateName || 'Adv. P. K. Patnaik'}</div>
                      <div className="font-mono text-[9px]">Regd: {digitalSignature.advocateEnrolment || 'O-1045/2012'}</div>
                    </div>
                  </div>
                  <span className="text-[9.5px] font-bold text-blue-900 bg-blue-100 px-2 py-1 rounded border border-blue-300">
                    ✔ Advocate e-Signed
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenSignatureModal('advocate')}
                  className="w-full py-2 px-3 bg-white hover:bg-blue-50 border border-blue-300 text-blue-900 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                >
                  <PenTool className="w-3.5 h-3.5 text-blue-700" />
                  <span>Click to Draw Advocate Digital Signature ✍️</span>
                </button>
              )}

              {/* Quick Advocate Profiles Auto-fill */}
              <div className="pt-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10.5px] font-bold text-slate-700">Quick Bar Profiles:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    {
                      name: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
                      enrolment: 'O-1045/2012',
                      bar: 'High Court of Orissa & Dist Bar Asscn, Gajapati',
                      chamber: 'Chamber No. 14, Civil Court Complex',
                      token: 'BAR-OD-DSC-84920-E'
                    },
                    {
                      name: 'Adv. Bijay Kumar Sahoo, LL.M.',
                      enrolment: 'O-582/2008',
                      bar: 'High Court Bar Asscn, Cuttack / BBSR',
                      chamber: 'Lawyers Chamber Block-B, Cuttack',
                      token: 'BAR-OD-DSC-91204-B'
                    },
                    {
                      name: 'Adv. Minati Mishra, M.A., LL.B.',
                      enrolment: 'O-1290/2016',
                      bar: 'District & Sessions Court Bar, Berhampur',
                      chamber: 'Court Road, Berhampur, Ganjam',
                      token: 'BAR-OD-DSC-40192-M'
                    }
                  ].map((adv, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        onDigitalSignatureChange({
                          advocateName: adv.name,
                          advocateEnrolment: adv.enrolment,
                          advocateBarAssociation: adv.bar,
                          advocateChamber: adv.chamber,
                          advocateTokenSerial: adv.token,
                          identifierName: adv.name,
                          identifierEnrolment: adv.enrolment
                        });
                      }}
                      className="text-[10.5px] font-semibold bg-white hover:bg-blue-100/70 border border-slate-300 text-slate-800 px-2 py-1 rounded transition-colors"
                    >
                      {adv.name.split(',')[0]} ({adv.enrolment})
                    </button>
                  ))}
                </div>
              </div>

              {/* Advocate Details Inputs */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-blue-200/60">
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Advocate Full Name:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.advocateName || digitalSignature.identifierName || ''}
                    onChange={(e) => onDigitalSignatureChange({ advocateName: e.target.value, identifierName: e.target.value })}
                    placeholder="Adv. P. K. Patnaik, B.Sc., LL.B."
                    className="w-full px-2 py-1.5 text-xs font-semibold border border-slate-300 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Bar Council Enrolment No:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.advocateEnrolment || digitalSignature.identifierEnrolment || ''}
                    onChange={(e) => onDigitalSignatureChange({ advocateEnrolment: e.target.value, identifierEnrolment: e.target.value })}
                    placeholder="O-1045/2012"
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Bar Association & Court:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.advocateBarAssociation || ''}
                    onChange={(e) => onDigitalSignatureChange({ advocateBarAssociation: e.target.value })}
                    placeholder="High Court of Orissa & Dist Bar"
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Advocate DSC Token ID:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.advocateTokenSerial || ''}
                    onChange={(e) => onDigitalSignatureChange({ advocateTokenSerial: e.target.value })}
                    placeholder="BAR-OD-DSC-84920-E"
                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 2. OFFICIAL AUTHORITY ATTESTATION (Tahasildar / Executive Magistrate / Notary) */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3">
              <label className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                Executive Magistrate / Tahasildar / Notary Seal
              </label>

              {/* Official Mode Selector */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: 'digital_dsc' as SignatureMode,
                    title: '✅ e-District DSC Seal',
                    desc: 'Green Verified DSC Badge with IT Act 2000 Hash'
                  },
                  {
                    id: 'tahasildar_rubber' as SignatureMode,
                    title: '🏛️ Court Ink & Stamp',
                    desc: 'Cursive Judicial Signature & Violet Rubber Seal'
                  },
                  {
                    id: 'drawn_canvas' as SignatureMode,
                    title: '✍️ Live Drawn Authority Sign',
                    desc: 'Digitally hand-signed on canvas'
                  },
                  {
                    id: 'notary_embossed' as SignatureMode,
                    title: '📜 Notary Public Stamp',
                    desc: 'Advocate & Notary Public Seal'
                  }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      onDigitalSignatureChange({ mode: mode.id, enabled: true });
                      if (mode.id === 'drawn_canvas' && !digitalSignature.officialSignatureDataUrl) {
                        onOpenSignatureModal('official');
                      }
                    }}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      digitalSignature.mode === mode.id
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-500 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-bold">{mode.title}</div>
                    <div className="text-[10px] text-slate-500 leading-tight mt-0.5">{mode.desc}</div>
                  </button>
                ))}
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Authority Designation / Title:
                </label>
                <input
                  type="text"
                  value={digitalSignature.signatoryName || formData.tahasildarDesignation || ''}
                  onChange={(e) => {
                    onDigitalSignatureChange({ signatoryName: e.target.value });
                    onFormChange({ tahasildarDesignation: e.target.value });
                  }}
                  placeholder="Addl. Tahasildar & Executive Magistrate"
                  className="w-full px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Tahasil / Office Location:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.location || formData.tahasilPlace || ''}
                    onChange={(e) => {
                      onDigitalSignatureChange({ location: e.target.value });
                      onFormChange({ tahasilPlace: e.target.value });
                    }}
                    placeholder="Mohana, Dist: Gajapati"
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white font-medium"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    DSC Serial / Seal No:
                  </label>
                  <input
                    type="text"
                    value={digitalSignature.certificateSerial || ''}
                    onChange={(e) => onDigitalSignatureChange({ certificateSerial: e.target.value })}
                    placeholder="DSC-OD-2026-98124"
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 3. DEPONENT DIGITAL SIGNATURE */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5 text-blue-600" />
                  Deponent Digital Signature ({formData.deponentName || 'Deponent'})
                </label>
                {digitalSignature.deponentSignatureDataUrl && (
                  <button
                    type="button"
                    onClick={() => onDigitalSignatureChange({ deponentSignatureDataUrl: null })}
                    className="text-[10px] text-red-600 hover:text-red-800 flex items-center gap-0.5"
                  >
                    <RotateCcw className="w-3 h-3" /> Clear Sign
                  </button>
                )}
              </div>

              {digitalSignature.deponentSignatureDataUrl ? (
                <div className="bg-white border border-emerald-300 rounded p-2 flex items-center justify-between shadow-2xs">
                  <img
                    src={digitalSignature.deponentSignatureDataUrl}
                    alt="Deponent Signature"
                    className="h-10 max-w-[150px] object-contain"
                  />
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                    ✔ e-Signed
                  </span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenSignatureModal('deponent')}
                    className="flex-1 py-2 px-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    Draw Deponent Signature ✍️
                  </button>
                </div>
              )}
            </div>

            {/* Upload Custom Stamp Image */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Upload Scanned Rubber Seal Stamp (PNG/JPG)
              </label>
              <label className="w-full py-2 px-3 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg text-center text-xs font-semibold text-slate-700 cursor-pointer flex items-center justify-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-blue-600" />
                <span>Upload Custom Seal / Signature File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomSignatureUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        {/* =========================================
            TAB 4: QR CODE & DIGITAL VERIFICATION
            ========================================= */}
        {activeTab === 'qr' && (
          <div className="space-y-4">
            {/* Enable Toggle */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex items-center justify-between">
              <div>
                <label className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-blue-600" />
                  Printable Security QR Code
                </label>
                <p className="text-[10px] text-slate-500">
                  Instant smartphone camera validation of affidavit authenticity
                </p>
              </div>
              <button
                type="button"
                onClick={() => onQRChange({ enabled: !qrSettings.enabled })}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                  qrSettings.enabled ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <div className="bg-white w-4 h-4 rounded-full shadow-md" />
              </button>
            </div>

            {/* Position Picker */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                QR Placement on A4 Sheet
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'top_left' as const, label: 'Top Left Header', desc: 'Left side of document title' },
                  { id: 'top_right' as const, label: 'Top Right Header', desc: 'Opposite to court header' },
                  { id: 'verification_block' as const, label: 'Verification Block', desc: 'Beside solemn declaration' },
                  { id: 'attestation_side' as const, label: 'Attestation Side', desc: 'Beside Tahasildar seal' },
                  { id: 'bottom_right' as const, label: 'Bottom Right', desc: 'Standard security footer' },
                  { id: 'bottom_center' as const, label: 'Bottom Center', desc: 'Centered footer' },
                  { id: 'bottom_left' as const, label: 'Bottom Left', desc: 'Left bottom corner' }
                ].map((pos) => (
                  <button
                    key={pos.id}
                    type="button"
                    onClick={() => onQRChange({ position: pos.id })}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      qrSettings.position === pos.id
                        ? 'bg-blue-50 border-blue-600 text-blue-900 ring-1 ring-blue-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-bold">{pos.label}</div>
                    <div className="text-[10px] text-slate-500 leading-tight">{pos.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Slider */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-700">
                <span>QR Code Dimension:</span>
                <span className="text-blue-700 bg-blue-100 px-2 py-0.5 rounded font-mono">
                  {qrSettings.sizePx} px ({Math.round(qrSettings.sizePx * 0.2645)} mm)
                </span>
              </div>
              <input
                type="range"
                min="56"
                max="112"
                step="4"
                value={qrSettings.sizePx}
                onChange={(e) => onQRChange({ sizePx: parseInt(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* =========================================
            TAB 5: STAMP & TYPOGRAPHY LAYOUT
            ========================================= */}
        {activeTab === 'layout' && (
          <div className="space-y-4">
            {/* 1. Printing & Stamp Paper Mode Selection */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/60 border-2 border-blue-300 rounded-xl p-3.5 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-blue-950 uppercase tracking-wide flex items-center gap-1.5">
                  <Stamp className="w-4 h-4 text-blue-700" />
                  Indian Non-Judicial Stamp Paper Mode
                </label>
                <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                  Authentic Govt. Layout
                </span>
              </div>

              {/* Two Primary Printing Modes */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onStampChange({ 
                    printStampOnA4: true, 
                    showStampInPreview: true, 
                    topSpaceInches: 0 
                  })}
                  className={`p-2.5 rounded-lg border-2 text-left transition-all ${
                    stampSettings.printStampOnA4 && stampSettings.showStampInPreview
                      ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-blue-50'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1">
                    <span>🖨️ Print With Stamp</span>
                  </div>
                  <div className={`text-[10px] mt-1 leading-tight ${stampSettings.printStampOnA4 ? 'text-blue-100' : 'text-slate-500'}`}>
                    Includes full authentic Non-Judicial Stamp Paper graphic directly on A4 printout.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onStampChange({ 
                    printStampOnA4: false, 
                    topSpaceInches: stampSettings.topSpaceInches > 0 ? stampSettings.topSpaceInches : 2.5 
                  })}
                  className={`p-2.5 rounded-lg border-2 text-left transition-all ${
                    !stampSettings.printStampOnA4
                      ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1">
                    <span>📜 Physical Stamp Paper</span>
                  </div>
                  <div className={`text-[10px] mt-1 leading-tight ${!stampSettings.printStampOnA4 ? 'text-amber-100' : 'text-slate-500'}`}>
                    Leaves top blank margin to print on pre-purchased treasury stamp paper.
                  </div>
                </button>
              </div>

              {/* Denomination Picker */}
              <div className="space-y-1.5 pt-1">
                <label className="text-[11px] font-bold text-slate-700 block">
                  Stamp Denomination (मूल्य वर्ग):
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {STAMP_PAPERS.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => onStampChange({ stampValue: s.value, customStampUrl: null, showStampInPreview: true })}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold border transition-all text-center flex flex-col items-center gap-0.5 ${
                        stampSettings.stampValue === s.value && !stampSettings.customStampUrl && stampSettings.showStampInPreview
                          ? 'border-blue-700 bg-blue-100/90 text-blue-950 ring-2 ring-blue-600 font-extrabold shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-[12px]">{s.label}</span>
                      <span className="text-[9px] text-slate-500 font-normal">{s.hindi}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Unique Stamp Serial & State */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-blue-200/80">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10.5px] font-bold text-slate-700">
                      Unique Stamp Serial No:
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const randomLetters = 'AB,AC,AD,AE,AF,AG,AH,AJ,AK'.split(',')[Math.floor(Math.random() * 9)];
                        const randomNum = Math.floor(100000 + Math.random() * 900000);
                        onStampChange({ stampSerial: `${randomLetters} ${randomNum}` });
                      }}
                      className="text-[9.5px] text-blue-700 hover:underline font-bold"
                    >
                      🎲 Generate Unique
                    </button>
                  </div>
                  <input
                    type="text"
                    value={stampSettings.stampSerial || 'AA 452918'}
                    onChange={(e) => onStampChange({ stampSerial: e.target.value })}
                    placeholder="AA 452918"
                    className="w-full px-2 py-1.5 text-xs font-mono font-bold text-red-700 border border-slate-300 rounded bg-white"
                  />
                </div>

                <div>
                  <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                    Jurisdiction / State:
                  </label>
                  <select
                    value={stampSettings.stampState || 'ODISHA'}
                    onChange={(e) => onStampChange({ stampState: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs font-semibold border border-slate-300 rounded bg-white text-slate-900"
                  >
                    <option value="ODISHA">ODISHA (ओडिशा)</option>
                    <option value="CENTRAL">CENTRAL / ALL INDIA</option>
                    <option value="DELHI">DELHI (दिल्ली)</option>
                    <option value="MAHARASHTRA">MAHARASHTRA</option>
                    <option value="WEST BENGAL">WEST BENGAL</option>
                    <option value="UTTAR PRADESH">UTTAR PRADESH</option>
                    <option value="BIHAR">BIHAR</option>
                    <option value="RAJASTHAN">RAJASTHAN</option>
                  </select>
                </div>
              </div>

              {/* Upload Custom Stamp Image or Toggle Visibility */}
              <div className="flex gap-2 pt-1">
                <label className="flex-1 py-1.5 px-2 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg text-center text-xs font-semibold text-slate-700 cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs">
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  <span>Upload Scanned Stamp Paper</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCustomStampUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => onStampChange({ showStampInPreview: !stampSettings.showStampInPreview })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 shadow-2xs ${
                    !stampSettings.showStampInPreview
                      ? 'bg-amber-50 border-amber-300 text-amber-900 font-bold'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>{stampSettings.showStampInPreview ? 'Hide Stamp' : 'Show Stamp'}</span>
                </button>
              </div>
            </div>

            {/* 2. Top Physical Stamp Clearance Spacing Slider */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <label className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
                    Top Margin / Physical Stamp Space
                  </label>
                  <span className="text-[10px] text-slate-500">
                    {stampSettings.topSpaceInches === 0 
                      ? 'No clearance margin (Affidavit starts below Stamp Graphic)' 
                      : `Leaves ${stampSettings.topSpaceInches.toFixed(1)} inches blank on top for pre-printed stamp`}
                  </span>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded font-mono">
                  {stampSettings.topSpaceInches.toFixed(1)} in ({Math.round(stampSettings.topSpaceInches * 25.4)} mm)
                </span>
              </div>
              <input
                type="range"
                min="0.0"
                max="5.5"
                step="0.1"
                value={stampSettings.topSpaceInches}
                onChange={(e) => onStampChange({ topSpaceInches: parseFloat(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                <span>0.0 in (e-Stamp)</span>
                <span>2.5 in (Standard 10₹ Stamp)</span>
                <span>3.5 in (Large Stamp)</span>
                <span>5.0 in</span>
              </div>
            </div>

            {/* 3. Typography & Page Layout Controls */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3">
              <label className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-blue-600" />
                Legal Typography & Page Fit
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <div className="flex justify-between text-[10.5px] font-semibold text-slate-700 mb-1">
                    <span>Screen Size:</span>
                    <span className="font-bold text-blue-700 font-mono">{typography.fontSizePt}pt</span>
                  </div>
                  <input
                    type="range"
                    min="9.5"
                    max="14.0"
                    step="0.5"
                    value={typography.fontSizePt}
                    onChange={(e) => onTypographyChange({ fontSizePt: parseFloat(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10.5px] font-semibold text-slate-700 mb-1">
                    <span>Print Size:</span>
                    <span className="font-bold text-indigo-700 font-mono">{typography.printFontSizePt || 12.0}pt</span>
                  </div>
                  <input
                    type="range"
                    min="9.5"
                    max="15.0"
                    step="0.5"
                    value={typography.printFontSizePt || 12.0}
                    onChange={(e) => onTypographyChange({ printFontSizePt: parseFloat(e.target.value) })}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10.5px] font-semibold text-slate-700 mb-1">
                    <span>Line Height:</span>
                    <span className="font-bold text-slate-700 font-mono">{typography.lineHeight}</span>
                  </div>
                  <input
                    type="range"
                    min="1.2"
                    max="1.8"
                    step="0.05"
                    value={typography.lineHeight}
                    onChange={(e) => onTypographyChange({ lineHeight: parseFloat(e.target.value) })}
                    className="w-full accent-slate-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Font Family & Alignment */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Font Typeface:
                  </label>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => onTypographyChange({ fontFamily: 'serif' })}
                      className={`py-1 text-xs font-serif rounded border text-center ${
                        typography.fontFamily === 'serif'
                          ? 'bg-blue-600 text-white font-bold border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Times / Serif
                    </button>
                    <button
                      type="button"
                      onClick={() => onTypographyChange({ fontFamily: 'sans' })}
                      className={`py-1 text-xs font-sans rounded border text-center ${
                        typography.fontFamily === 'sans'
                          ? 'bg-blue-600 text-white font-bold border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Modern / Sans
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-semibold text-slate-700 block mb-1">
                    Page Border:
                  </label>
                  <button
                    type="button"
                    onClick={() => onTypographyChange({ includeBorder: !typography.includeBorder })}
                    className={`w-full py-1 text-xs rounded border text-center transition-all ${
                      typography.includeBorder
                        ? 'bg-indigo-600 text-white font-bold border-indigo-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {typography.includeBorder ? 'Double Court Border (ON)' : 'No Court Border (OFF)'}
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Affidavit QR Code Position & Layout Settings */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-blue-600" />
                  Affidavit QR Code Position Toggle
                </label>
                <button
                  type="button"
                  onClick={() => onQRChange({ enabled: !qrSettings.enabled })}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    qrSettings.enabled ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {qrSettings.enabled ? 'QR Enabled' : 'QR Disabled'}
                </button>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                Select where the cryptographic verification QR code appears on the A4 document layout:
              </p>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {[
                  { id: 'top_left' as const, label: 'Top Left' },
                  { id: 'top_right' as const, label: 'Top Right' },
                  { id: 'verification_block' as const, label: 'Verification' },
                  { id: 'attestation_side' as const, label: 'Attestation' },
                  { id: 'bottom_right' as const, label: 'Bottom Right' },
                  { id: 'bottom_center' as const, label: 'Bottom Center' },
                  { id: 'bottom_left' as const, label: 'Bottom Left' }
                ].map((pos) => (
                  <button
                    key={pos.id}
                    type="button"
                    onClick={() => onQRChange({ position: pos.id, enabled: true })}
                    className={`py-1.5 px-2 rounded-lg border text-center transition-all ${
                      qrSettings.position === pos.id && qrSettings.enabled
                        ? 'bg-blue-600 text-white font-bold border-blue-700 shadow-2xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 text-[10.5px]'
                    }`}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Step-by-Step Navigator & Action Bar */}
      <div className="p-3 border-t border-slate-200 bg-slate-50 flex flex-col gap-2">
        {/* Step Prev / Next Buttons - Left Aligned */}
        <div className="flex items-center flex-wrap justify-start gap-2">
          {activeTab !== 'content' ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 active:bg-slate-200 border border-slate-300 rounded-lg transition-colors flex items-center gap-1 shadow-2xs"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back (पिछला)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onAutoFill}
              className="px-2.5 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors flex items-center gap-1"
              title="Auto-fill sample data"
            >
              <Sparkles className="w-3 h-3" /> Sample Data
            </button>
          )}

          {activeTab !== 'layout' && activeTab !== 'qr' ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <span>Next Step (अगला कदम)</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              {activeTab === 'qr' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('layout')}
                  className="px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center gap-1"
                >
                  <span>Margins</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
              {onSubmitWorkflow && (
                <button
                  type="button"
                  onClick={onSubmitWorkflow}
                  className="px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:from-blue-800 active:to-indigo-800 rounded-lg shadow-sm transition-all flex items-center gap-1.5 animate-pulse hover:animate-none"
                  title="Submit this affidavit for Advocate & Tahasildar attestation"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit to Advocate 🚀</span>
                </button>
              )}
            </>
          )}
        </div>

        {/* Ref Info Bar */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200/60">
          <div className="flex items-center gap-1 font-mono truncate max-w-[240px]">
            <span className="text-slate-400 font-sans uppercase font-bold">Ref:</span>
            <span className="font-bold text-slate-700">{docRef}</span>
          </div>
          <span className="text-emerald-700 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live True A4 Ready
          </span>
        </div>
      </div>

      {/* Save Draft Modal */}
      {saveDraftModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-indigo-600" /> Save Custom Affidavit Draft
              </h3>
              <button
                type="button"
                onClick={() => setSaveDraftModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-slate-700 block">
                Draft Name / Title:
              </label>
              <input
                type="text"
                value={draftTitleInput}
                onChange={(e) => setDraftTitleInput(e.target.value)}
                placeholder="e.g. Samir's Subhadra Draft 2026"
                autoFocus
                className="w-full px-3 py-2 text-xs font-bold border border-slate-300 rounded-xl bg-white text-slate-900 focus:border-indigo-500 outline-none"
              />
              <p className="text-[10px] text-slate-500">
                This will save your current form particulars, deponent details, and clauses into browser LocalStorage for instant future recall.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSaveDraftModalOpen(false)}
                className="flex-1 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveCustomDraft}
                className="flex-1 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors shadow-sm"
              >
                Save Draft 💾
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
