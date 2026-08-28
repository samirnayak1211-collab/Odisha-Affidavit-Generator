import React, { useState, useEffect, useCallback } from 'react';
import { TopNav } from './components/TopNav';
import { FormPanel } from './components/FormPanel';
import { A4Preview } from './components/A4Preview';
import { 
  AffidavitFormData, 
  AffidavitTemplate, 
  StampSettings, 
  TypographySettings, 
  QRCodeSettings, 
  DigitalSignatureSettings 
} from './types';
import { AFFIDAVIT_TEMPLATES } from './data/templates';
import { QRScanModal } from './components/QRScanModal';
import { SignaturePadModal } from './components/SignaturePadModal';
import { exportA4ToPDF } from './utils/pdfExport';
import { UserRole, WorkflowApplication } from './types/workflow';
import { 
  getStoredApplications, 
  advocateVerifyApplication, 
  tahasildarApproveApplication 
} from './utils/workflowStorage';
import { RoleWorkflowBar, ActiveAppView } from './components/workflow/RoleWorkflowBar';
import { CitizenCertificatesPanel } from './components/workflow/CitizenCertificatesPanel';
import { CertificateModal } from './components/certificate/CertificateModal';
import { AdvocatePortal } from './components/workflow/AdvocatePortal';
import { TahasildarPortal } from './components/workflow/TahasildarPortal';
import { TrackStatusPortal } from './components/workflow/TrackStatusPortal';
import { CitizenSubmitModal } from './components/workflow/CitizenSubmitModal';
import { AdminPortal } from './components/admin/AdminPortal';
import { LoginView } from './components/auth/LoginView';
import { ProfileEditModal } from './components/auth/ProfileEditModal';
import {
  getStoredAdvocates,
  getStoredTahasildars
} from './utils/workflowStorage';
import {
  STORAGE_KEYS,
  DEFAULT_FORM_DATA,
  DEFAULT_STAMP_SETTINGS,
  DEFAULT_QR_SETTINGS,
  DEFAULT_TYPOGRAPHY,
  DEFAULT_DIGITAL_SIGNATURE,
  loadFromLocalStorage,
  saveToLocalStorage,
  clearAffidavitStorage
} from './utils/storage';

export default function App() {
  const [formData, setFormData] = useState<AffidavitFormData>(() => {
    return loadFromLocalStorage<AffidavitFormData>(STORAGE_KEYS.FORM_DATA, DEFAULT_FORM_DATA);
  });

  const [selectedTemplate, setSelectedTemplate] = useState<AffidavitTemplate>(() => {
    const savedTemplateId = loadFromLocalStorage<string>(
      STORAGE_KEYS.SELECTED_TEMPLATE_ID, 
      formData.templateId || AFFIDAVIT_TEMPLATES[0].id
    );
    return AFFIDAVIT_TEMPLATES.find(t => t.id === savedTemplateId) || AFFIDAVIT_TEMPLATES[0];
  });

  const [copied, setCopied] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false);
  const [signatureModalTarget, setSignatureModalTarget] = useState<'deponent' | 'advocate' | 'official'>('advocate');

  // Multi-Role & Workflow State
  const [currentRole, setCurrentRole] = useState<UserRole>('public');
  const [activeView, setActiveView] = useState<ActiveAppView>('form_editor');
  const [isCitizenSubmitOpen, setIsCitizenSubmitOpen] = useState(false);
  const [applications, setApplications] = useState<WorkflowApplication[]>(() => getStoredApplications());
  const [selectedCertificateApp, setSelectedCertificateApp] = useState<WorkflowApplication | null>(null);

  // Authentication & Login State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return loadFromLocalStorage<boolean>('APP_IS_AUTHENTICATED', true);
  });
  const [userProfile, setUserProfile] = useState<{ name: string; id: string; designation?: string } | null>(() => {
    return loadFromLocalStorage<{ name: string; id: string; designation?: string } | null>('APP_USER_PROFILE', {
      name: 'Samir Nayak (Citizen)',
      id: 'CIT-986123'
    });
  });
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);

  const handleSaveProfile = (updated: { name: string; id: string; designation?: string }) => {
    setUserProfile(updated);
    saveToLocalStorage('APP_USER_PROFILE', updated);
  };

  const handleLogin = (role: UserRole, profile?: { name: string; id: string; designation?: string }) => {
    setCurrentRole(role);
    setIsAuthenticated(true);
    saveToLocalStorage('APP_IS_AUTHENTICATED', true);
    if (profile) {
      setUserProfile(profile);
      saveToLocalStorage('APP_USER_PROFILE', profile);
    } else {
      const defaultProf = role === 'public' 
        ? { name: 'Samir Nayak (Citizen)', id: 'CIT-986123' }
        : role === 'advocate' 
        ? { name: 'Adv. P. K. Patnaik, LL.B.', id: 'O-1045/2012', designation: 'Bar Council' }
        : role === 'tahasildar'
        ? { name: 'Sri D. K. Pradhan, OAS-I', id: 'OAS-2018-774', designation: 'Executive Magistrate' }
        : { name: 'Super Administrator', id: 'ADM-OD-GOV-001', designation: 'State I.G. Registration' };
      setUserProfile(defaultProf);
      saveToLocalStorage('APP_USER_PROFILE', defaultProf);
    }
    
    if (role === 'public') setActiveView('form_editor');
    else if (role === 'advocate') setActiveView('advocate_portal');
    else if (role === 'tahasildar') setActiveView('tahasildar_portal');
    else if (role === 'admin') setActiveView('admin_portal');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserProfile(null);
    saveToLocalStorage('APP_IS_AUTHENTICATED', false);
    saveToLocalStorage('APP_USER_PROFILE', null);
  };

  const handleTrackDirect = (trackingId: string) => {
    setActiveView('track_portal');
  };

  const refreshApplications = useCallback(() => {
    setApplications(getStoredApplications());
  }, []);

  const [pendingRegistrationCount, setPendingRegistrationCount] = useState<number>(() => {
    const advPending = getStoredAdvocates().filter(a => a.status === 'pending').length;
    const tahPending = getStoredTahasildars().filter(t => t.status === 'pending').length;
    return advPending + tahPending;
  });

  const refreshRegistrations = useCallback(() => {
    const advPending = getStoredAdvocates().filter(a => a.status === 'pending').length;
    const tahPending = getStoredTahasildars().filter(t => t.status === 'pending').length;
    setPendingRegistrationCount(advPending + tahPending);
  }, []);

  const [digitalSignature, setDigitalSignature] = useState<DigitalSignatureSettings>(() => {
    return loadFromLocalStorage<DigitalSignatureSettings>(STORAGE_KEYS.DIGITAL_SIGNATURE, DEFAULT_DIGITAL_SIGNATURE);
  });

  const [stampSettings, setStampSettings] = useState<StampSettings>(() => {
    return loadFromLocalStorage<StampSettings>(STORAGE_KEYS.STAMP_SETTINGS, DEFAULT_STAMP_SETTINGS);
  });

  const [qrSettings, setQrSettings] = useState<QRCodeSettings>(() => {
    return loadFromLocalStorage<QRCodeSettings>(STORAGE_KEYS.QR_SETTINGS, DEFAULT_QR_SETTINGS);
  });

  const [typography, setTypography] = useState<TypographySettings>(() => {
    return loadFromLocalStorage<TypographySettings>(STORAGE_KEYS.TYPOGRAPHY, DEFAULT_TYPOGRAPHY);
  });

  // Auto-persist form data to localStorage
  useEffect(() => {
    saveToLocalStorage(STORAGE_KEYS.FORM_DATA, formData);
  }, [formData]);

  // Auto-persist template choice
  useEffect(() => {
    if (selectedTemplate?.id) {
      saveToLocalStorage(STORAGE_KEYS.SELECTED_TEMPLATE_ID, selectedTemplate.id);
    }
  }, [selectedTemplate]);

  // Auto-persist stamp settings
  useEffect(() => {
    saveToLocalStorage(STORAGE_KEYS.STAMP_SETTINGS, stampSettings);
  }, [stampSettings]);

  // Auto-persist QR settings
  useEffect(() => {
    saveToLocalStorage(STORAGE_KEYS.QR_SETTINGS, qrSettings);
  }, [qrSettings]);

  // Auto-persist typography settings
  useEffect(() => {
    saveToLocalStorage(STORAGE_KEYS.TYPOGRAPHY, typography);
  }, [typography]);

  // Auto-persist digital signature settings
  useEffect(() => {
    saveToLocalStorage(STORAGE_KEYS.DIGITAL_SIGNATURE, digitalSignature);
  }, [digitalSignature]);

  // Keep body class in sync for print media queries
  useEffect(() => {
    if (stampSettings.printStampOnA4) {
      document.body.classList.add('print-with-stamp');
    } else {
      document.body.classList.remove('print-with-stamp');
    }
  }, [stampSettings.printStampOnA4]);

  // Handle template selection
  const handleSelectTemplate = (templateId: string) => {
    const found = AFFIDAVIT_TEMPLATES.find(t => t.id === templateId) || AFFIDAVIT_TEMPLATES[0];
    setSelectedTemplate(found);
    setFormData(prev => ({
      ...prev,
      templateId: found.id,
      customTitle: found.title,
      clausesText: found.body.join('\n'),
    }));
  };

  const handleFormChange = (updated: Partial<AffidavitFormData>) => {
    setFormData(prev => ({ ...prev, ...updated }));
  };

  const handleStampChange = (updated: Partial<StampSettings>) => {
    setStampSettings(prev => ({ ...prev, ...updated }));
  };

  const handleQrChange = (updated: Partial<QRCodeSettings>) => {
    setQrSettings(prev => ({ ...prev, ...updated }));
  };

  const handleTypographyChange = (updated: Partial<TypographySettings>) => {
    setTypography(prev => ({ ...prev, ...updated }));
  };

  const handleDigitalSignatureChange = (updated: Partial<DigitalSignatureSettings>) => {
    setDigitalSignature(prev => ({ ...prev, ...updated }));
  };

  // Auto fill sample data
  const handleAutoFill = () => {
    const defaultTmpl = AFFIDAVIT_TEMPLATES[0];
    setSelectedTemplate(defaultTmpl);
    setFormData({
      ...DEFAULT_FORM_DATA,
      templateId: defaultTmpl.id,
      customTitle: defaultTmpl.title,
      clausesText: defaultTmpl.body.join('\n'),
    });
    setStampSettings(DEFAULT_STAMP_SETTINGS);
    setQrSettings(DEFAULT_QR_SETTINGS);
    setTypography(DEFAULT_TYPOGRAPHY);
    setDigitalSignature(DEFAULT_DIGITAL_SIGNATURE);
  };

  // Reset to default blank form
  const handleReset = () => {
    clearAffidavitStorage();
    const t = AFFIDAVIT_TEMPLATES[0];
    setSelectedTemplate(t);
    setFormData({
      ...DEFAULT_FORM_DATA,
      templateId: t.id,
      customTitle: t.title,
      deponentName: '',
      guardianName: '',
      relationType: 'son',
      fullAddress: '',
      dob: '',
      exactAge: null,
      aadhaarNumber: '',
      panNumber: '',
      verifiedPlace: '',
      verifiedDate: new Date().toISOString().split('T')[0],
      regNo: '',
      wrongEntry: '',
      correctEntry: '',
      extraFieldValues: {},
      clausesText: t.body.join('\n'),
      attestationType: 'tahasildar',
      deceasedName: '',
      deceasedGuardianName: '',
      dateOfDeath: '',
      placeOfDeath: '',
      deathCertNo: '',
      legalHeirs: []
    });
    setStampSettings(DEFAULT_STAMP_SETTINGS);
    setQrSettings(DEFAULT_QR_SETTINGS);
    setTypography(DEFAULT_TYPOGRAPHY);
    setDigitalSignature(DEFAULT_DIGITAL_SIGNATURE);
  };

  // Export PDF handler
  const handleExportPdf = useCallback(async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      const sanitizedName = formData.deponentName
        ? formData.deponentName.trim().replace(/[^a-zA-Z0-9_-]/g, '_')
        : 'Deponent';
      const sanitizedTitle = selectedTemplate.title
        ? selectedTemplate.title.trim().slice(0, 25).replace(/[^a-zA-Z0-9_-]/g, '_')
        : 'Affidavit';
      const fileName = `Affidavit_${sanitizedName}_${sanitizedTitle}.pdf`;

      await exportA4ToPDF('printArea', {
        fileName,
      });
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setIsExportingPdf(false);
    }
  }, [isExportingPdf, formData.deponentName, selectedTemplate.title]);

  // Trigger Print with robust PDF fallback for iframe
  const handlePrint = useCallback(() => {
    try {
      window.print();
    } catch (e) {
      console.warn('Print in iframe:', e);
    }
    // Also trigger PDF export as a reliable print alternative
    setTimeout(() => {
      handleExportPdf();
    }, 500);
  }, [handleExportPdf]);

  // Keyboard shortcut Ctrl+P / Cmd+P
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        handlePrint();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrint]);

  // Generate plain text version for copying or downloading
  const generatePlainText = () => {
    const ageStr = formData.exactAge !== null ? `, aged about ${formData.exactAge} years` : '';
    const dobStr = formData.dob ? ` (DOB: ${formData.dob})` : '';
    const aadhaarStr = formData.aadhaarNumber ? `, holding Aadhaar No. ${formData.aadhaarNumber}` : '';
    
    let text = `${formData.customTitle || selectedTemplate.title}\n\n`;
    text += `I, ${formData.deponentName || '________________________'}${ageStr}${dobStr}${aadhaarStr}, ${formData.relationType} of ${formData.guardianName || '________________________'}, residing at ${formData.fullAddress || '________________________'}, do hereby solemnly affirm and declare on oath as under:-\n\n`;

    const lines = formData.clausesText.split('\n').filter(l => l.trim().length > 0);
    lines.forEach((line, idx) => {
      const clean = line.replace(/^\(?\d+[\.\)]\s*/, '')
        .replace(/\[NAME\]/g, formData.deponentName || '[NAME]')
        .replace(/\[FATHER_NAME\]/g, formData.guardianName || '[FATHER_NAME]')
        .replace(/\[DOB_DATE\]/g, formData.dob || '[DATE]')
        .replace(/\[AADHAAR_NO\]/g, formData.aadhaarNumber || '[AADHAAR]')
        .replace(/\[REG_NO\]/g, formData.regNo || '[REG_NO]')
        .replace(/\[WRONG_ENTRY\]/g, `"${formData.wrongEntry || '[WRONG_ENTRY]'}"`)
        .replace(/\[CORRECT_ENTRY\]/g, `"${formData.correctEntry || '[CORRECT_ENTRY]'}"`);
      text += `${idx + 1}. ${clean}\n`;
    });

    text += `\nVERIFICATION\n`;
    text += `I, the above named deponent, do hereby solemnly verify that the contents of this affidavit are true and correct to the best of my knowledge and belief. No part of it is false and nothing material has been concealed therefrom.\n\n`;
    text += `Verified at ${formData.verifiedPlace || '__________'} on this ${formData.verifiedDate || '__________'}.\n\n`;
    text += `\n\n___________________________\nDEPONENT SIGNATURE\n`;

    return text;
  };

  const handleCopyText = async () => {
    const text = generatePlainText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // safe fallback in iframe
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportTxt = () => {
    const text = generatePlainText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Affidavit_${formData.deponentName.replace(/\s+/g, '_') || 'Legal'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenSignatureModal = (target?: 'deponent' | 'advocate' | 'official' | unknown) => {
    const validTarget: 'deponent' | 'advocate' | 'official' =
      target === 'deponent' ? 'deponent' : target === 'official' ? 'official' : 'advocate';
    setSignatureModalTarget(validTarget);
    setIsSignatureModalOpen(true);
  };

  const handleOpenApplicationInEditor = (app: WorkflowApplication) => {
    setFormData(app.formData);
    setStampSettings(app.stampSettings);
    setQrSettings(app.qrSettings);
    setTypography(app.typography);
    setDigitalSignature(app.digitalSignature);
    const tmpl = AFFIDAVIT_TEMPLATES.find(t => t.id === app.templateId) || AFFIDAVIT_TEMPLATES[0];
    setSelectedTemplate(tmpl);
    setActiveView('form_editor');
  };

  const pendingAdvocateCount = applications.filter(a => a.status === 'submitted').length;
  const pendingTahasildarCount = applications.filter(a => a.status === 'advocate_verified').length;
  const approvedCount = applications.filter(a => a.status === 'tahasildar_approved').length;

  // If not authenticated and not explicitly viewing track portal, show Login Gateway
  if (!isAuthenticated && activeView !== 'track_portal') {
    return (
      <LoginView
        onLogin={handleLogin}
        onTrackDirect={(appId) => {
          setActiveView('track_portal');
        }}
      />
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-100 text-slate-900 overflow-hidden font-sans">
      <TopNav
        onPrint={handlePrint}
        onExportPdf={handleExportPdf}
        isExportingPdf={isExportingPdf}
        onAutoFill={handleAutoFill}
        onReset={handleReset}
        onCopyText={handleCopyText}
        copied={copied}
        onExportTxt={handleExportTxt}
        onOpenScanModal={() => setIsScanModalOpen(true)}
        onOpenAdvocateSign={() => handleOpenSignatureModal('advocate')}
        onLogout={handleLogout}
      />

      {/* 4-Role Workflow Navigation & Status Bar */}
      <RoleWorkflowBar
        currentRole={currentRole}
        activeView={activeView}
        onChangeView={(view) => setActiveView(view)}
        onChangeRole={(role) => setCurrentRole(role)}
        pendingAdvocateCount={pendingAdvocateCount}
        pendingTahasildarCount={pendingTahasildarCount}
        approvedCount={approvedCount}
        pendingRegistrationCount={pendingRegistrationCount}
        onSubmitClick={() => setIsCitizenSubmitOpen(true)}
        onLogout={handleLogout}
        onEditProfile={() => setIsProfileEditOpen(true)}
        userProfile={userProfile}
      />

      {/* Main Workspace based on active role/portal view */}
      {activeView === 'form_editor' && (
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <FormPanel
            formData={formData}
            stampSettings={stampSettings}
            typography={typography}
            qrSettings={qrSettings}
            digitalSignature={digitalSignature}
            selectedTemplate={selectedTemplate}
            onFormChange={handleFormChange}
            onStampChange={handleStampChange}
            onTypographyChange={handleTypographyChange}
            onQRChange={handleQrChange}
            onDigitalSignatureChange={handleDigitalSignatureChange}
            onSelectTemplate={handleSelectTemplate}
            onAutoFill={handleAutoFill}
            onOpenScanModal={() => setIsScanModalOpen(true)}
            onOpenSignatureModal={(target) => handleOpenSignatureModal(target || 'advocate')}
            onSubmitWorkflow={() => setIsCitizenSubmitOpen(true)}
            onOpenMyCertificates={() => {
              setCurrentRole('public');
              setActiveView('citizen_certificates');
            }}
            approvedCertificateCount={approvedCount}
          />

          <A4Preview
            formData={formData}
            template={selectedTemplate}
            stampSettings={stampSettings}
            typography={typography}
            qrSettings={qrSettings}
            digitalSignature={digitalSignature}
            onPrint={handlePrint}
            onExportPdf={handleExportPdf}
            isExportingPdf={isExportingPdf}
            onCopyText={handleCopyText}
            copied={copied}
            onOpenScanModal={() => setIsScanModalOpen(true)}
            onOpenSignatureModal={(target) => handleOpenSignatureModal(target || 'advocate')}
          />
        </div>
      )}

      {/* Citizen Issued Certificates & Application Management View */}
      {activeView === 'citizen_certificates' && (
        <CitizenCertificatesPanel
          applications={applications}
          onOpenDraftEditor={() => {
            setCurrentRole('public');
            setActiveView('form_editor');
          }}
          onOpenCertificateModal={(app) => {
            setSelectedCertificateApp(app);
          }}
          onSelectApplicationToEdit={(app) => {
            handleOpenApplicationInEditor(app);
          }}
          onNavigateToRole={(role) => {
            setCurrentRole(role);
            if (role === 'advocate') setActiveView('advocate_portal');
            if (role === 'tahasildar') setActiveView('tahasildar_portal');
            if (role === 'admin') setActiveView('admin_portal');
          }}
        />
      )}

      {activeView === 'advocate_portal' && (
        <AdvocatePortal
          applications={applications}
          onRefreshApplications={refreshApplications}
          onOpenPreview={handleOpenApplicationInEditor}
          onNavigateToRole={(role) => {
            setCurrentRole(role);
            if (role === 'public') setActiveView('form_editor');
            if (role === 'tahasildar') setActiveView('tahasildar_portal');
          }}
          onOpenSignatureModal={(target) => handleOpenSignatureModal(target || 'advocate')}
        />
      )}

      {activeView === 'tahasildar_portal' && (
        <TahasildarPortal
          applications={applications}
          onRefreshApplications={refreshApplications}
          onOpenPreview={handleOpenApplicationInEditor}
          onNavigateToRole={(role) => {
            setCurrentRole(role);
            if (role === 'public') setActiveView('form_editor');
            if (role === 'advocate') setActiveView('advocate_portal');
          }}
          onOpenSignatureModal={(target) => handleOpenSignatureModal(target || 'official')}
        />
      )}

      {activeView === 'track_portal' && (
        <TrackStatusPortal
          applications={applications}
          onClose={() => setActiveView('form_editor')}
          onOpenPreview={handleOpenApplicationInEditor}
          onOpenCertificateModal={(app) => setSelectedCertificateApp(app)}
          onNavigateToRole={(role) => {
            setCurrentRole(role);
            if (role === 'public') setActiveView('form_editor');
            if (role === 'advocate') setActiveView('advocate_portal');
            if (role === 'tahasildar') setActiveView('tahasildar_portal');
            if (role === 'admin') setActiveView('admin_portal');
          }}
        />
      )}

      {activeView === 'admin_portal' && (
        <AdminPortal
          applications={applications}
          onRefreshApplications={refreshApplications}
          onNavigateToRole={(role) => {
            setCurrentRole(role);
            if (role === 'public') setActiveView('form_editor');
            if (role === 'advocate') setActiveView('advocate_portal');
            if (role === 'tahasildar') setActiveView('tahasildar_portal');
            if (role === 'admin') setActiveView('admin_portal');
          }}
          onOpenPreview={handleOpenApplicationInEditor}
          onOpenCertificateModal={(app) => setSelectedCertificateApp(app)}
          onLogout={handleLogout}
        />
      )}

      {/* Citizen Submission Modal */}
      <CitizenSubmitModal
        isOpen={isCitizenSubmitOpen}
        onClose={() => setIsCitizenSubmitOpen(false)}
        formData={formData}
        stampSettings={stampSettings}
        qrSettings={qrSettings}
        typography={typography}
        digitalSignature={digitalSignature}
        onSubmitSuccess={(newApp) => {
          refreshApplications();
        }}
        onNavigateToRole={(role) => {
          setCurrentRole(role);
          if (role === 'advocate') setActiveView('advocate_portal');
          if (role === 'tahasildar') setActiveView('tahasildar_portal');
          if (role === 'public') setActiveView('form_editor');
        }}
        onNavigateToTrack={(appId) => {
          setActiveView('track_portal');
        }}
      />

      {/* Official Certificate Viewer & Downloader Modal */}
      {selectedCertificateApp && (
        <CertificateModal
          application={selectedCertificateApp}
          onClose={() => setSelectedCertificateApp(null)}
          onOpenScanModal={() => setIsScanModalOpen(true)}
        />
      )}

      <QRScanModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        formData={formData}
        qrSettings={qrSettings}
      />

      <SignaturePadModal
        isOpen={isSignatureModalOpen}
        onClose={() => setIsSignatureModalOpen(false)}
        initialTarget={signatureModalTarget}
        deponentName={formData.deponentName}
        advocateName={digitalSignature.advocateName || digitalSignature.identifierName || 'Adv. P. K. Patnaik'}
        onSaveDeponentSign={(dataUrl) => {
          setDigitalSignature(prev => ({
            ...prev,
            deponentSignatureDataUrl: dataUrl
          }));
        }}
        onSaveOfficialSign={(dataUrl) => {
          setDigitalSignature(prev => ({
            ...prev,
            officialSignatureDataUrl: dataUrl,
            mode: 'drawn_canvas'
          }));
        }}
        onSaveAdvocateSign={(dataUrl) => {
          setDigitalSignature(prev => ({
            ...prev,
            advocateSignatureDataUrl: dataUrl,
            advocateSignatureMode: 'drawn_canvas'
          }));
        }}
        currentDeponentSign={digitalSignature.deponentSignatureDataUrl}
        currentOfficialSign={digitalSignature.officialSignatureDataUrl}
        currentAdvocateSign={digitalSignature.advocateSignatureDataUrl}
      />

      <ProfileEditModal
        isOpen={isProfileEditOpen}
        onClose={() => setIsProfileEditOpen(false)}
        currentRole={currentRole}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />
    </div>
  );
}
