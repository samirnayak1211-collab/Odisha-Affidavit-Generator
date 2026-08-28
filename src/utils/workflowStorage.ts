import { 
  WorkflowApplication, 
  UserRole, 
  AdvocateRegistration, 
  TahasildarRegistration, 
  AdminAuditLog, 
  RegistrationStatus 
} from '../types/workflow';
import { 
  DEFAULT_FORM_DATA, 
  DEFAULT_STAMP_SETTINGS, 
  DEFAULT_QR_SETTINGS, 
  DEFAULT_TYPOGRAPHY, 
  DEFAULT_DIGITAL_SIGNATURE 
} from './storage';
import { AFFIDAVIT_TEMPLATES } from '../data/templates';

const WORKFLOW_APPLICATIONS_KEY = 'csc_affidavit_workflow_apps_v1';
const CURRENT_ROLE_KEY = 'csc_affidavit_current_role_v1';
const ADVOCATES_STORAGE_KEY = 'csc_affidavit_advocates_v1';
const TAHASILDARS_STORAGE_KEY = 'csc_affidavit_tahasildars_v1';
const ADMIN_AUDIT_LOGS_KEY = 'csc_affidavit_admin_audit_logs_v1';

export const INITIAL_ADVOCATES: AdvocateRegistration[] = [
  {
    id: 'ADV-2026-001',
    fullName: 'Adv. Prasanna Kumar Patnaik, B.Sc., LL.B.',
    enrolmentNo: 'O-1045/2012',
    barAssociation: 'High Court of Orissa & District Bar Association Cuttack',
    district: 'Cuttack',
    state: 'Odisha',
    mobile: '9437012345',
    email: 'adv.pkpatnaik@barassociation.od.gov.in',
    idProofType: 'Bar Council ID Card',
    idProofNumber: 'OD-BC-2012-1045',
    experienceYears: 14,
    status: 'approved',
    registeredAt: '2026-01-15T09:30:00Z',
    approvedAt: '2026-01-16T11:00:00Z',
    approvedBy: 'Administrator (Law & Revenue Dept)',
    remarks: 'Verified with Bar Council of Odisha roll list.'
  },
  {
    id: 'ADV-2026-002',
    fullName: 'Adv. Manoja Kumar Mohanty, B.Com, LL.M.',
    enrolmentNo: 'O-2189/2016',
    barAssociation: 'Khurda District & Sessions Bar Association, Bhubaneswar',
    district: 'Khurda',
    state: 'Odisha',
    mobile: '9861098765',
    email: 'adv.mmohanty@legalodisha.org',
    idProofType: 'Bar Council ID Card',
    idProofNumber: 'OD-BC-2016-2189',
    experienceYears: 10,
    status: 'approved',
    registeredAt: '2026-02-10T14:20:00Z',
    approvedAt: '2026-02-11T10:15:00Z',
    approvedBy: 'Administrator (Law & Revenue Dept)',
    remarks: 'Notary Public & Bar Council Member.'
  },
  {
    id: 'ADV-2026-003',
    fullName: 'Adv. Smrutiranjan Das, B.A., LL.B.',
    enrolmentNo: 'O-3421/2021',
    barAssociation: 'Ganjam District Bar Association, Berhampur',
    district: 'Ganjam',
    state: 'Odisha',
    mobile: '9777123987',
    email: 'smruti.das.legal@gmail.com',
    idProofType: 'Bar Council ID Card',
    idProofNumber: 'OD-BC-2021-3421',
    experienceYears: 5,
    status: 'pending',
    registeredAt: '2026-08-25T11:45:00Z',
    remarks: 'Application submitted for online scrutiny and Bar Council clearance.'
  },
  {
    id: 'ADV-2026-004',
    fullName: 'Adv. Bipin Bihari Sahoo, LL.B.',
    enrolmentNo: 'O-908/2008',
    barAssociation: 'Gajapati Bar Association, Paralakhemundi',
    district: 'Gajapati',
    state: 'Odisha',
    mobile: '9438011223',
    email: 'adv.bbsahoo@gajapati.bar.in',
    idProofType: 'Bar Council ID Card',
    idProofNumber: 'OD-BC-2008-0908',
    experienceYears: 18,
    status: 'approved',
    registeredAt: '2026-01-20T10:00:00Z',
    approvedAt: '2026-01-21T12:30:00Z',
    approvedBy: 'Administrator (Law & Revenue Dept)',
    remarks: 'Senior Notary Public & Oath Commissioner.'
  }
];

export const INITIAL_TAHASILDARS: TahasildarRegistration[] = [
  {
    id: 'TAH-2026-001',
    officerName: 'Sri Dillip Kumar Pradhan, OAS-I (JB)',
    cadreId: 'OAS-2018-774',
    designation: 'Addl. Tahasildar & Executive Magistrate',
    tahasilOffice: 'Tahasil Office Mohana, Dist - Gajapati',
    district: 'Gajapati',
    state: 'Odisha',
    mobile: '9437199881',
    email: 'tahasildar.mohana@odisha.gov.in',
    dscCertSerial: 'OD-REV-DSC-2026-7741',
    status: 'approved',
    registeredAt: '2026-01-10T10:00:00Z',
    approvedAt: '2026-01-11T16:00:00Z',
    approvedBy: 'Revenue & Disaster Management Admin',
    remarks: 'Government OAS-I Cadre verified with e-Office ID.'
  },
  {
    id: 'TAH-2026-002',
    officerName: 'Smt. Subhashree Mishra, OAS-I (SB)',
    cadreId: 'OAS-2015-329',
    designation: 'Tahasildar & Executive Magistrate',
    tahasilOffice: 'Tahasil Office Bhubaneswar, Dist - Khurda',
    district: 'Khurda',
    state: 'Odisha',
    mobile: '9437255443',
    email: 'tahasildar.bbsr@odisha.gov.in',
    dscCertSerial: 'OD-REV-DSC-2026-3298',
    status: 'approved',
    registeredAt: '2026-01-12T11:30:00Z',
    approvedAt: '2026-01-13T09:45:00Z',
    approvedBy: 'Revenue & Disaster Management Admin',
    remarks: 'Class-1 Executive Magistrate with Active NIC DSC Token.'
  },
  {
    id: 'TAH-2026-003',
    officerName: 'Sri Asit Kumar Jena, OAS-I',
    cadreId: 'OAS-2022-914',
    designation: 'Addl. Tahasildar & Executive Magistrate',
    tahasilOffice: 'Tahasil Office Cuttack Sadar, Dist - Cuttack',
    district: 'Cuttack',
    state: 'Odisha',
    mobile: '9439811224',
    email: 'addl.tahasildar.ctk@odisha.gov.in',
    dscCertSerial: 'OD-REV-DSC-2026-9140',
    status: 'pending',
    registeredAt: '2026-08-26T15:20:00Z',
    remarks: 'New transfer posting registration awaiting DM/Collector clearance.'
  }
];

export const INITIAL_AUDIT_LOGS: AdminAuditLog[] = [
  {
    id: 'LOG-2026-007',
    action: 'APPLICATION_APPROVED_BY_TAHASILDAR',
    targetType: 'application',
    targetId: 'AFF-2026-1045',
    targetName: 'SAMIR KUMAR NAYAK (Correction of Date of Birth)',
    timestamp: '2026-08-27T05:22:00Z',
    performedBy: 'Sri Dillip Kumar Pradhan, OAS-I (Addl. Tahasildar)',
    userId: 'TAH-2026-001',
    userRole: 'tahasildar',
    decision: 'approved',
    details: 'Attested & Certificate Issued (CERT-OD-REV-2026-98124) under Section 13(3) RBD Act with Revenue DSC.',
    ipAddress: '10.142.34.89 (Revenue Intranet, Mohana)'
  },
  {
    id: 'LOG-2026-006',
    action: 'APPLICATION_APPROVED_BY_ADVOCATE',
    targetType: 'application',
    targetId: 'AFF-2026-1045',
    targetName: 'SAMIR KUMAR NAYAK (Correction of Date of Birth)',
    timestamp: '2026-08-26T11:22:00Z',
    performedBy: 'Adv. Prasanna Kumar Patnaik (O-1045/2012)',
    userId: 'ADV-2026-001',
    userRole: 'advocate',
    decision: 'approved',
    details: 'Deponent identity verified with original Aadhaar & School Certificate. Executed Advocate Identification e-Sign.',
    ipAddress: '103.241.112.44 (Orissa High Court WiFi)'
  },
  {
    id: 'LOG-2026-005',
    action: 'APPLICATION_APPROVED_BY_ADVOCATE',
    targetType: 'application',
    targetId: 'AFF-2026-2189',
    targetName: 'RAJESH KUMAR SAHOO (Declaration of Legal Heirs)',
    timestamp: '2026-08-27T09:15:00Z',
    performedBy: 'Adv. Manoja Kumar Mohanty (O-2189/2016)',
    userId: 'ADV-2026-002',
    userRole: 'advocate',
    decision: 'approved',
    details: 'Verified legal heir family genealogy tree and Death Certificate No. D-2024-07-4921. Forwarded to Tahasil Desk.',
    ipAddress: '103.88.21.19 (Khurda Bar Room)'
  },
  {
    id: 'LOG-2026-004',
    action: 'APPLICATION_REJECTED_BY_ADVOCATE',
    targetType: 'application',
    targetId: 'AFF-2026-0912',
    targetName: 'DEEPAK ROUT (Income & Asset Declaration)',
    timestamp: '2026-08-26T16:40:00Z',
    performedBy: 'Adv. Bipin Bihari Sahoo (O-908/2008)',
    userId: 'ADV-2026-004',
    userRole: 'advocate',
    decision: 'rejected',
    details: 'Rejected & Returned to Citizen: Missing land RoR Khata number and employer salary slip copy for FY 2025-26.',
    ipAddress: '103.110.14.78 (Paralakhemundi Bar Desk)'
  },
  {
    id: 'LOG-2026-003',
    action: 'APPLICATION_REJECTED_BY_TAHASILDAR',
    targetType: 'application',
    targetId: 'AFF-2026-0884',
    targetName: 'KABITA DAS (Land Boundary & Possession Declaration)',
    timestamp: '2026-08-26T14:10:00Z',
    performedBy: 'Smt. Subhashree Mishra, OAS-I (Tahasildar, Bhubaneswar)',
    userId: 'TAH-2026-002',
    userRole: 'tahasildar',
    decision: 'rejected',
    details: 'Rejected by Executive Magistrate: Plot boundary dispute reported in RI field verification report. Civil court declaration required.',
    ipAddress: '10.142.12.10 (e-Office Tahasil BBSR)'
  },
  {
    id: 'LOG-2026-002',
    action: 'TAHASILDAR_APPROVED',
    targetType: 'tahasildar',
    targetId: 'TAH-2026-001',
    targetName: 'Sri Dillip Kumar Pradhan (OAS-2018-774)',
    timestamp: '2026-01-11T16:00:00Z',
    performedBy: 'Super Admin (Revenue Dept)',
    userId: 'ADMIN-SYS-001',
    userRole: 'admin',
    decision: 'approved',
    details: 'NIC Digital Signature Certificate registered and mapped to Mohana Tahasil.',
    ipAddress: '10.140.0.1 (Secretariat Server)'
  },
  {
    id: 'LOG-2026-001',
    action: 'ADVOCATE_APPROVED',
    targetType: 'advocate',
    targetId: 'ADV-2026-001',
    targetName: 'Adv. Prasanna Kumar Patnaik (O-1045/2012)',
    timestamp: '2026-01-16T11:00:00Z',
    performedBy: 'Super Admin (IG Registration, Odisha)',
    userId: 'ADMIN-SYS-001',
    userRole: 'admin',
    decision: 'approved',
    details: 'Bar Council enrollment verification completed successfully.',
    ipAddress: '10.140.0.1 (Secretariat Server)'
  }
];

export const INITIAL_APPLICATIONS: WorkflowApplication[] = [
  {
    id: 'AFF-2026-1045',
    certificateNo: 'CERT-OD-REV-2026-98124',
    createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 3600 * 1000 * 6).toISOString(),
    applicantName: 'SAMIR KUMAR NAYAK',
    applicantPhone: '9861234567',
    applicantEmail: 'samir.nayak@example.com',
    templateTitle: 'Correction of Date / Place of Birth in Municipal & Hospital Records',
    templateId: AFFIDAVIT_TEMPLATES[0].id,
    status: 'tahasildar_approved',
    statusRemark: 'Attested & Certificate Issued by Executive Magistrate under Section 13(3) RBD Act.',
    formData: {
      ...DEFAULT_FORM_DATA,
      deponentName: 'SAMIR KUMAR NAYAK',
      guardianName: 'NARAYAN NAYAK',
      fullAddress: 'At/Po - Bandhaguda, Ps - Mohana, Dist - Gajapati, Odisha - 761015',
      wrongEntry: 'At Home / Village Bandhaguda',
      correctEntry: 'Community Health Centre (CHC) Mohana, Dist - Gajapati, Odisha',
      verifiedPlace: 'Mohana, Gajapati',
    },
    stampSettings: DEFAULT_STAMP_SETTINGS,
    qrSettings: DEFAULT_QR_SETTINGS,
    typography: DEFAULT_TYPOGRAPHY,
    digitalSignature: {
      ...DEFAULT_DIGITAL_SIGNATURE,
      enabled: true,
      showGreenBadge: true,
      signatoryName: 'Addl. Tahasildar & Executive Magistrate',
      designation: 'Executive Magistrate & Addl. Tahasildar, OAS-I',
      location: 'Tahasil Office, Mohana, Gajapati, Odisha',
      certificateSerial: 'DSC-ODISHA-REV-2026-98124',
      advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
      advocateEnrolment: 'O-1045/2012',
    },
    timeline: [
      {
        stage: 'submission',
        title: 'Application Submitted',
        description: 'Citizen submitted e-Affidavit draft with deponent verification details.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 48).toLocaleString('en-IN'),
        actorName: 'SAMIR KUMAR NAYAK',
        actorRole: 'Applicant / Deponent',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'advocate_review',
        title: 'Advocate Scrutiny & Bar Council e-Sign',
        description: 'Verified deponent Aadhaar credentials and executed Advocate Identification Seal.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 24).toLocaleString('en-IN'),
        actorName: 'Adv. P. K. Patnaik (O-1045/2012)',
        actorRole: 'Enrolled Advocate & Identifier',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'tahasildar_approval',
        title: 'Tahasildar Scrutiny & Digital Attestation',
        description: 'Executive Magistrate approved the affidavit with official Revenue DSC stamp.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 6).toLocaleString('en-IN'),
        actorName: 'Addl. Tahasildar, Mohana',
        actorRole: 'Executive Magistrate & OAS-I',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'certificate_issued',
        title: 'Official e-Affidavit Certificate Ready',
        description: 'Certificate No. CERT-OD-REV-2026-98124 generated with digital QR security.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 6).toLocaleString('en-IN'),
        actorName: 'Odisha Revenue Attestation Portal',
        actorRole: 'e-Governance System',
        isCompleted: true,
        isCurrent: true,
      },
    ],
    advocateVerification: {
      advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
      enrolmentNo: 'O-1045/2012',
      barAssociation: 'High Court of Orissa & Dist Bar Asscn',
      verifiedAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
      comments: 'Identity verified with original Aadhaar & School certificate. Recommended for attestation.',
    },
    tahasildarApproval: {
      officerName: 'Sri D. K. Pradhan, OAS-I',
      designation: 'Executive Magistrate & Addl. Tahasildar',
      tahasilOffice: 'Tahasil Office, Mohana, Gajapati',
      approvedAt: new Date(Date.now() - 3600 * 1000 * 6).toISOString(),
      certificateSerial: 'CERT-OD-REV-2026-98124',
      comments: 'Satisfied with documents and identifier declaration under Sec 13(3) RBD Act. Approved.',
    },
  },
  {
    id: 'AFF-2026-2189',
    createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
    applicantName: 'RAJESH KUMAR SAHOO',
    applicantPhone: '9437112233',
    applicantEmail: 'rajesh.sahoo@example.com',
    templateTitle: 'Declaration of Legal Heirs for Settlement of Property / Bank Claim',
    templateId: 'legal_heir_bank_settlement',
    status: 'advocate_verified',
    statusRemark: 'Advocate has verified and endorsed. Pending final approval at Tahasildar desk.',
    formData: {
      ...DEFAULT_FORM_DATA,
      deponentName: 'RAJESH KUMAR SAHOO',
      guardianName: 'LATE TRILOCHAN SAHOO',
      fullAddress: 'Plot No. 421, Saheed Nagar, Bhubaneswar, Khordha, Odisha - 751007',
      deceasedName: 'LATE TRILOCHAN SAHOO',
      dateOfDeath: '2024-09-12',
      placeOfDeath: 'AIIMS Bhubaneswar',
      deathCertNo: 'D-2024-07-4921',
      legalHeirs: [
        { id: '1', name: 'MINATI SAHOO', age: '52 Years', relation: 'Wife', maritalStatus: 'Married' },
        { id: '2', name: 'RAJESH KUMAR SAHOO', age: '29 Years', relation: 'Son', maritalStatus: 'Married' },
        { id: '3', name: 'PRIYANKA SAHOO', age: '24 Years', relation: 'Daughter', maritalStatus: 'Unmarried' }
      ],
      clausesText: AFFIDAVIT_TEMPLATES.find(t => t.id === 'legal_heir_bank_settlement')?.body.join('\n') || DEFAULT_FORM_DATA.clausesText,
      verifiedPlace: 'Bhubaneswar, Khordha',
    },
    stampSettings: {
      ...DEFAULT_STAMP_SETTINGS,
      stampValue: 20,
    },
    qrSettings: DEFAULT_QR_SETTINGS,
    typography: DEFAULT_TYPOGRAPHY,
    digitalSignature: {
      ...DEFAULT_DIGITAL_SIGNATURE,
      advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
      advocateEnrolment: 'O-1045/2012',
    },
    timeline: [
      {
        stage: 'submission',
        title: 'Application Submitted',
        description: 'Citizen submitted legal heir affidavit for bank settlement.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 18).toLocaleString('en-IN'),
        actorName: 'RAJESH KUMAR SAHOO',
        actorRole: 'Applicant / Deponent',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'advocate_review',
        title: 'Advocate Identification & e-Sign Completed',
        description: 'Advocate checked death certificate, KYC of all 3 legal heirs, and signed.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 2).toLocaleString('en-IN'),
        actorName: 'Adv. P. K. Patnaik',
        actorRole: 'Bar Council Advocate',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'tahasildar_approval',
        title: 'Awaiting Tahasildar / Magistrate Attestation',
        description: 'Forwarded to Tahasil Executive Magistrate queue for final review & DSC stamp.',
        timestamp: 'In Progress',
        actorName: 'Tahasil Revenue Desk',
        actorRole: 'Executive Magistrate',
        isCompleted: false,
        isCurrent: true,
      },
      {
        stage: 'certificate_issued',
        title: 'e-Affidavit Certificate Issuance',
        description: 'Will be generated immediately upon Tahasildar approval.',
        timestamp: 'Pending',
        actorName: 'Revenue Attestation System',
        actorRole: 'System',
        isCompleted: false,
        isCurrent: false,
      },
    ],
    advocateVerification: {
      advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
      enrolmentNo: 'O-1045/2012',
      barAssociation: 'High Court of Orissa & Dist Bar Asscn',
      verifiedAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
      comments: 'All 3 legal heirs presented. Verified family succession and original Death Certificate.',
    },
  },
  {
    id: 'AFF-2026-3401',
    createdAt: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    applicantName: 'ANANYA PRIYADARSHINI ROUT',
    applicantPhone: '9778899001',
    applicantEmail: 'ananya.rout@example.com',
    templateTitle: 'Income & Creamy Layer Declaration for State Higher Education Subsidy',
    templateId: 'income_creamy_layer_scheme',
    status: 'submitted',
    statusRemark: 'New application submitted by citizen. Waiting for Advocate verification.',
    formData: {
      ...DEFAULT_FORM_DATA,
      deponentName: 'ANANYA PRIYADARSHINI ROUT',
      guardianName: 'MANOJ KUMAR ROUT',
      relationType: 'daughter',
      fullAddress: 'At - Bidanasi, Po - Abhinav Bidanasi, Ps - Bidanasi, Cuttack, Odisha - 753014',
      verifiedPlace: 'Cuttack',
      clausesText: AFFIDAVIT_TEMPLATES.find(t => t.id === 'income_creamy_layer_scheme')?.body.join('\n') || DEFAULT_FORM_DATA.clausesText,
    },
    stampSettings: DEFAULT_STAMP_SETTINGS,
    qrSettings: DEFAULT_QR_SETTINGS,
    typography: DEFAULT_TYPOGRAPHY,
    digitalSignature: DEFAULT_DIGITAL_SIGNATURE,
    timeline: [
      {
        stage: 'submission',
        title: 'Application Submitted',
        description: 'Applicant uploaded income details and student identification.',
        timestamp: new Date(Date.now() - 3600 * 1000 * 3).toLocaleString('en-IN'),
        actorName: 'ANANYA PRIYADARSHINI ROUT',
        actorRole: 'Applicant / Deponent',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'advocate_review',
        title: 'Pending Advocate Review',
        description: 'Waiting for an enrolled Advocate to verify and attach Bar identification.',
        timestamp: 'In Progress',
        actorName: 'Advocate Queue',
        actorRole: 'Advocate / Notary',
        isCompleted: false,
        isCurrent: true,
      },
      {
        stage: 'tahasildar_approval',
        title: 'Tahasildar Attestation',
        description: 'Pending advocate clearance.',
        timestamp: 'Waiting',
        actorName: 'Tahasil Office',
        actorRole: 'Executive Magistrate',
        isCompleted: false,
        isCurrent: false,
      },
      {
        stage: 'certificate_issued',
        title: 'Certificate Issuance',
        description: 'Pending approvals.',
        timestamp: 'Waiting',
        actorName: 'System',
        actorRole: 'System',
        isCompleted: false,
        isCurrent: false,
      },
    ],
  },
];

export function getWorkflowApplications(): WorkflowApplication[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return INITIAL_APPLICATIONS;
    }
    const item = window.localStorage.getItem(WORKFLOW_APPLICATIONS_KEY);
    if (!item) {
      window.localStorage.setItem(WORKFLOW_APPLICATIONS_KEY, JSON.stringify(INITIAL_APPLICATIONS));
      return INITIAL_APPLICATIONS;
    }
    return JSON.parse(item);
  } catch (error) {
    console.warn('Error reading workflow applications from localStorage:', error);
    return INITIAL_APPLICATIONS;
  }
}

export const getStoredApplications = getWorkflowApplications;

export function saveWorkflowApplications(apps: WorkflowApplication[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(WORKFLOW_APPLICATIONS_KEY, JSON.stringify(apps));
  } catch (error) {
    console.warn('Error saving workflow applications:', error);
  }
}

export function getCurrentUserRole(): UserRole {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'public';
    const role = window.localStorage.getItem(CURRENT_ROLE_KEY) as UserRole;
    return role === 'advocate' || role === 'tahasildar' ? role : 'public';
  } catch {
    return 'public';
  }
}

export function setCurrentUserRole(role: UserRole): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CURRENT_ROLE_KEY, role);
  } catch (error) {
    console.warn('Error setting current user role:', error);
  }
}

export function createNewApplication(
  formData: import('../types').AffidavitFormData,
  stampSettings: import('../types').StampSettings,
  qrSettings: import('../types').QRCodeSettings,
  typography: import('../types').TypographySettings,
  digitalSignature: import('../types').DigitalSignatureSettings,
  applicantPhone: string = '9861000000',
  applicantEmail: string = 'applicant@example.com'
): WorkflowApplication {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const appId = `AFF-2026-${randomNum}`;
  const now = new Date();

  const newApp: WorkflowApplication = {
    id: appId,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    applicantName: formData.deponentName || 'Deponent Applicant',
    applicantPhone,
    applicantEmail,
    templateTitle: formData.customTitle || 'General Affidavit',
    templateId: formData.templateId,
    status: 'submitted',
    statusRemark: 'Application submitted successfully by Citizen. Sent to Advocate Desk for Bar verification.',
    formData: { ...formData },
    stampSettings: { ...stampSettings },
    qrSettings: { ...qrSettings },
    typography: { ...typography },
    digitalSignature: { ...digitalSignature },
    timeline: [
      {
        stage: 'submission',
        title: 'Application Submitted by Citizen',
        description: `Applicant ${formData.deponentName} submitted affidavit draft and verified deponent details.`,
        timestamp: now.toLocaleString('en-IN'),
        actorName: formData.deponentName || 'Applicant',
        actorRole: 'Citizen / Deponent',
        isCompleted: true,
        isCurrent: false,
      },
      {
        stage: 'advocate_review',
        title: 'Forwarded to Advocate for Bar e-Sign',
        description: 'Waiting for enrolled advocate verification and identification signature.',
        timestamp: 'In Progress',
        actorName: 'Advocate Verification Desk',
        actorRole: 'Advocate / Notary',
        isCompleted: false,
        isCurrent: true,
      },
      {
        stage: 'tahasildar_approval',
        title: 'Tahasildar / Magistrate Attestation',
        description: 'Will proceed after advocate identification.',
        timestamp: 'Pending',
        actorName: 'Tahasil Office',
        actorRole: 'Executive Magistrate',
        isCompleted: false,
        isCurrent: false,
      },
      {
        stage: 'certificate_issued',
        title: 'e-Affidavit Certificate Ready',
        description: 'Official verified certificate with QR code and certificate number.',
        timestamp: 'Pending',
        actorName: 'e-District Odisha Revenue Portal',
        actorRole: 'System',
        isCompleted: false,
        isCurrent: false,
      },
    ],
  };

  const apps = getWorkflowApplications();
  const updatedApps = [newApp, ...apps];
  saveWorkflowApplications(updatedApps);

  // Add audit trail entry
  addAuditLog(
    'APPLICATION_SUBMITTED',
    'application',
    newApp.id,
    `${newApp.applicantName} (${newApp.templateTitle})`,
    `New application created & submitted by Citizen (${applicantPhone}). Forwarded to Advocate desk for verification.`,
    newApp.applicantName,
    applicantPhone || 'CITIZEN-001',
    'citizen',
    'submitted',
    '103.241.112.50 (CSC Citizen Center)'
  );

  return newApp;
}

export function advocateVerifyApplication(
  appId: string,
  advocateData: {
    advocateName: string;
    enrolmentNo: string;
    barAssociation: string;
    signatureDataUrl?: string | null;
    comments?: string;
    userId?: string;
  }
): WorkflowApplication | null {
  const apps = getWorkflowApplications();
  const index = apps.findIndex((a) => a.id === appId);
  if (index === -1) return null;

  const app = apps[index];
  const now = new Date();

  app.status = 'advocate_verified';
  app.statusRemark = `Verified & Endorsed by Advocate ${advocateData.advocateName} (${advocateData.enrolmentNo}). Forwarded to Tahasildar.`;
  app.updatedAt = now.toISOString();

  app.advocateVerification = {
    advocateName: advocateData.advocateName,
    enrolmentNo: advocateData.enrolmentNo,
    barAssociation: advocateData.barAssociation,
    verifiedAt: now.toISOString(),
    signatureDataUrl: advocateData.signatureDataUrl,
    comments: advocateData.comments || 'Deponent identity verified with photo identity credentials.',
  };

  // Update digital signature config in the app
  app.digitalSignature = {
    ...app.digitalSignature,
    showAdvocateDigitalSign: true,
    advocateName: advocateData.advocateName,
    advocateEnrolment: advocateData.enrolmentNo,
    advocateBarAssociation: advocateData.barAssociation,
    advocateSignatureDataUrl: advocateData.signatureDataUrl || app.digitalSignature.advocateSignatureDataUrl,
  };

  // Update timeline
  app.timeline = app.timeline.map((item) => {
    if (item.stage === 'advocate_review') {
      return {
        ...item,
        title: 'Advocate Identification Completed & e-Signed',
        description: `Verified by ${advocateData.advocateName} (Enrolment No: ${advocateData.enrolmentNo}).`,
        timestamp: now.toLocaleString('en-IN'),
        actorName: advocateData.advocateName,
        actorRole: 'Advocate & Identifier',
        isCompleted: true,
        isCurrent: false,
      };
    }
    if (item.stage === 'tahasildar_approval') {
      return {
        ...item,
        title: 'Forwarded to Tahasildar / Executive Magistrate',
        description: 'Application is currently in Magistrate review queue for DSC revenue stamp attestation.',
        timestamp: 'In Progress',
        isCompleted: false,
        isCurrent: true,
      };
    }
    return item;
  });

  apps[index] = app;
  saveWorkflowApplications(apps);

  // Audit trail log for Advocate approval/endorsement
  const actorUserId = advocateData.userId || advocateData.enrolmentNo || 'ADV-2026-001';
  addAuditLog(
    'APPLICATION_APPROVED_BY_ADVOCATE',
    'application',
    app.id,
    `${app.applicantName} (${app.templateTitle})`,
    `Advocate approved & executed identification seal. Enrolment: ${advocateData.enrolmentNo}, Bar: ${advocateData.barAssociation}. Remarks: ${advocateData.comments || 'Deponent identity confirmed.'}`,
    `${advocateData.advocateName} (${advocateData.enrolmentNo})`,
    actorUserId,
    'advocate',
    'approved',
    '103.241.112.44 (Bar Council Network)'
  );

  return app;
}

export function tahasildarApproveApplication(
  appId: string,
  officerData: {
    officerName: string;
    designation: string;
    tahasilOffice: string;
    signatureDataUrl?: string | null;
    comments?: string;
    userId?: string;
    cadreId?: string;
  }
): WorkflowApplication | null {
  const apps = getWorkflowApplications();
  const index = apps.findIndex((a) => a.id === appId);
  if (index === -1) return null;

  const app = apps[index];
  const now = new Date();
  const certSerial = `CERT-OD-REV-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  app.status = 'tahasildar_approved';
  app.certificateNo = certSerial;
  app.statusRemark = `Officially approved & attested by ${officerData.officerName}, ${officerData.designation}. Certificate issued.`;
  app.updatedAt = now.toISOString();

  app.tahasildarApproval = {
    officerName: officerData.officerName,
    designation: officerData.designation,
    tahasilOffice: officerData.tahasilOffice,
    approvedAt: now.toISOString(),
    certificateSerial: certSerial,
    signatureDataUrl: officerData.signatureDataUrl,
    comments: officerData.comments || 'Attested after thorough examination of records and advocate identification.',
  };

  // Update formData & digital signatures for high quality certificate
  app.formData.regNo = certSerial;
  app.digitalSignature = {
    ...app.digitalSignature,
    enabled: true,
    showGreenBadge: true,
    signatoryName: officerData.officerName,
    designation: officerData.designation,
    location: officerData.tahasilOffice,
    certificateSerial: certSerial,
    officialSignatureDataUrl: officerData.signatureDataUrl || app.digitalSignature.officialSignatureDataUrl,
  };

  app.timeline = app.timeline.map((item) => {
    if (item.stage === 'tahasildar_approval') {
      return {
        ...item,
        title: 'Tahasildar Attestation & Digital DSC Signed',
        description: `Approved & officially signed by ${officerData.officerName} (${officerData.designation}).`,
        timestamp: now.toLocaleString('en-IN'),
        actorName: officerData.officerName,
        actorRole: 'Executive Magistrate & OAS-I',
        isCompleted: true,
        isCurrent: false,
      };
    }
    if (item.stage === 'certificate_issued') {
      return {
        ...item,
        title: 'Official e-Affidavit Certificate Ready',
        description: `Certificate No. ${certSerial} is issued and ready for instant PDF download.`,
        timestamp: now.toLocaleString('en-IN'),
        actorName: 'e-Governance Revenue Portal',
        actorRole: 'System',
        isCompleted: true,
        isCurrent: true,
      };
    }
    return item;
  });

  apps[index] = app;
  saveWorkflowApplications(apps);

  // Audit trail log for Tahasildar approval/issuance
  const actorUserId = officerData.userId || officerData.cadreId || 'TAH-2026-001';
  addAuditLog(
    'APPLICATION_APPROVED_BY_TAHASILDAR',
    'application',
    app.id,
    `${app.applicantName} (Cert: ${certSerial})`,
    `Executive Magistrate approved & issued Certificate No. ${certSerial} with digital Revenue DSC. Office: ${officerData.tahasilOffice}. Remarks: ${officerData.comments || 'Attested under Odisha Misc Rules.'}`,
    `${officerData.officerName} (${officerData.designation})`,
    actorUserId,
    'tahasildar',
    'approved',
    '10.142.34.89 (Revenue Intranet e-Office)'
  );

  return app;
}

export function rejectApplication(
  appId: string,
  actorRole: 'advocate' | 'tahasildar',
  reason: string,
  actorData?: {
    actorName?: string;
    userId?: string;
    cadreOrEnrolment?: string;
  }
): WorkflowApplication | null {
  const apps = getWorkflowApplications();
  const index = apps.findIndex((a) => a.id === appId);
  if (index === -1) return null;

  const app = apps[index];
  const now = new Date();

  app.status = 'rejected';
  app.statusRemark = `Application rejected by ${actorRole === 'advocate' ? 'Advocate' : 'Tahasildar'}. Reason: ${reason}`;
  app.updatedAt = now.toISOString();

  apps[index] = app;
  saveWorkflowApplications(apps);

  // Audit trail log for Rejection
  const isAdv = actorRole === 'advocate';
  const defaultActorName = isAdv ? 'Advocate Desk' : 'Executive Magistrate Desk';
  const defaultUserId = isAdv ? 'ADV-2026-001' : 'TAH-2026-001';
  const actorName = actorData?.actorName || defaultActorName;
  const userId = actorData?.userId || actorData?.cadreOrEnrolment || defaultUserId;
  const actionName = isAdv ? 'APPLICATION_REJECTED_BY_ADVOCATE' : 'APPLICATION_REJECTED_BY_TAHASILDAR';

  addAuditLog(
    actionName,
    'application',
    app.id,
    `${app.applicantName} (${app.templateTitle})`,
    `Application rejected by ${isAdv ? 'Advocate Identifier' : 'Executive Magistrate / Tahasildar'}. Reason: "${reason}"`,
    actorName,
    userId,
    actorRole,
    'rejected',
    isAdv ? '103.241.112.44 (Bar Council Desk)' : '10.142.12.10 (Tahasil Office e-Office)'
  );

  return app;
}

// -------------------------------------------------------------
// ADVOCATE & TAHASILDAR REGISTRATION & ADMIN CONTROLS
// -------------------------------------------------------------

export function getStoredAdvocates(): AdvocateRegistration[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return INITIAL_ADVOCATES;
    const data = localStorage.getItem(ADVOCATES_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(ADVOCATES_STORAGE_KEY, JSON.stringify(INITIAL_ADVOCATES));
      return INITIAL_ADVOCATES;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_ADVOCATES;
  }
}

export function saveStoredAdvocates(advocates: AdvocateRegistration[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(ADVOCATES_STORAGE_KEY, JSON.stringify(advocates));
  } catch (e) {
    console.error('Error saving advocates:', e);
  }
}

export function getStoredTahasildars(): TahasildarRegistration[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return INITIAL_TAHASILDARS;
    const data = localStorage.getItem(TAHASILDARS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(TAHASILDARS_STORAGE_KEY, JSON.stringify(INITIAL_TAHASILDARS));
      return INITIAL_TAHASILDARS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_TAHASILDARS;
  }
}

export function saveStoredTahasildars(tahasildars: TahasildarRegistration[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(TAHASILDARS_STORAGE_KEY, JSON.stringify(tahasildars));
  } catch (e) {
    console.error('Error saving tahasildars:', e);
  }
}

export function getStoredAuditLogs(): AdminAuditLog[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return INITIAL_AUDIT_LOGS;
    const data = localStorage.getItem(ADMIN_AUDIT_LOGS_KEY);
    if (!data) {
      localStorage.setItem(ADMIN_AUDIT_LOGS_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
      return INITIAL_AUDIT_LOGS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_AUDIT_LOGS;
  }
}

export function saveStoredAuditLogs(logs: AdminAuditLog[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(ADMIN_AUDIT_LOGS_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error('Error saving audit logs:', e);
  }
}

export function addAuditLog(
  action: string,
  targetType: 'advocate' | 'tahasildar' | 'application' | 'system',
  targetId: string,
  targetName: string,
  details: string,
  performedBy: string = 'Super Administrator',
  userId: string = 'ADMIN-SYS-001',
  userRole: 'advocate' | 'tahasildar' | 'admin' | 'citizen' | 'system' = 'admin',
  decision: 'approved' | 'rejected' | 'submitted' | 'registered' | 'suspended' = 'approved',
  ipAddress: string = '10.140.0.1 (Official Portal Gateway)'
): void {
  const logs = getStoredAuditLogs();
  const newLog: AdminAuditLog = {
    id: `LOG-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    action,
    targetType,
    targetId,
    targetName,
    details,
    performedBy,
    userId,
    userRole,
    decision,
    timestamp: new Date().toISOString(),
    ipAddress,
  };
  logs.unshift(newLog);
  saveStoredAuditLogs(logs.slice(0, 200)); // keep last 200 logs
}

export function clearStoredAuditLogs(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(ADMIN_AUDIT_LOGS_KEY, JSON.stringify([]));
  } catch (e) {
    console.error('Error clearing audit logs:', e);
  }
}

export function resetAuditLogsToDefault(): AdminAuditLog[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return INITIAL_AUDIT_LOGS;
    localStorage.setItem(ADMIN_AUDIT_LOGS_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
    return INITIAL_AUDIT_LOGS;
  } catch (e) {
    console.error('Error resetting audit logs:', e);
    return INITIAL_AUDIT_LOGS;
  }
}

// Advocate registration actions by Administrator
export function updateAdvocateStatus(
  advocateId: string,
  status: RegistrationStatus,
  adminName: string = 'Super Administrator',
  remarks?: string
): AdvocateRegistration | null {
  const list = getStoredAdvocates();
  const idx = list.findIndex(a => a.id === advocateId);
  if (idx === -1) return null;

  const advocate = list[idx];
  advocate.status = status;
  if (status === 'approved') {
    advocate.approvedAt = new Date().toISOString();
    advocate.approvedBy = adminName;
  }
  if (remarks) advocate.remarks = remarks;

  list[idx] = advocate;
  saveStoredAdvocates(list);

  addAuditLog(
    `ADVOCATE_${status.toUpperCase()}`,
    'advocate',
    advocate.id,
    `${advocate.fullName} (${advocate.enrolmentNo})`,
    `Registration status updated to ${status}. Remarks: ${remarks || 'Status modified by Admin'}`,
    adminName
  );

  return advocate;
}

export function registerNewAdvocate(data: Omit<AdvocateRegistration, 'id' | 'status' | 'registeredAt'>): AdvocateRegistration {
  const list = getStoredAdvocates();
  const idNum = String(list.length + 1).padStart(3, '0');
  const newAdv: AdvocateRegistration = {
    ...data,
    id: `ADV-2026-${idNum}`,
    status: 'pending',
    registeredAt: new Date().toISOString(),
  };

  list.unshift(newAdv);
  saveStoredAdvocates(list);

  addAuditLog(
    'ADVOCATE_REGISTERED',
    'advocate',
    newAdv.id,
    `${newAdv.fullName} (${newAdv.enrolmentNo})`,
    `New self-registration submitted for ${newAdv.barAssociation}, ${newAdv.district}. Awaiting admin scrutiny.`,
    'Portal User / Self Registration'
  );

  return newAdv;
}

// Tahasildar registration actions by Administrator
export function updateTahasildarStatus(
  tahasildarId: string,
  status: RegistrationStatus,
  adminName: string = 'Super Administrator',
  remarks?: string
): TahasildarRegistration | null {
  const list = getStoredTahasildars();
  const idx = list.findIndex(t => t.id === tahasildarId);
  if (idx === -1) return null;

  const tahasildar = list[idx];
  tahasildar.status = status;
  if (status === 'approved') {
    tahasildar.approvedAt = new Date().toISOString();
    tahasildar.approvedBy = adminName;
  }
  if (remarks) tahasildar.remarks = remarks;

  list[idx] = tahasildar;
  saveStoredTahasildars(list);

  addAuditLog(
    `TAHASILDAR_${status.toUpperCase()}`,
    'tahasildar',
    tahasildar.id,
    `${tahasildar.officerName} (${tahasildar.cadreId})`,
    `Designation & DSC status updated to ${status}. Office: ${tahasildar.tahasilOffice}. Remarks: ${remarks || 'Status modified by Admin'}`,
    adminName
  );

  return tahasildar;
}

export function registerNewTahasildar(data: Omit<TahasildarRegistration, 'id' | 'status' | 'registeredAt'>): TahasildarRegistration {
  const list = getStoredTahasildars();
  const idNum = String(list.length + 1).padStart(3, '0');
  const newTah: TahasildarRegistration = {
    ...data,
    id: `TAH-2026-${idNum}`,
    status: 'pending',
    registeredAt: new Date().toISOString(),
  };

  list.unshift(newTah);
  saveStoredTahasildars(list);

  addAuditLog(
    'TAHASILDAR_REGISTERED',
    'tahasildar',
    newTah.id,
    `${newTah.officerName} (${newTah.cadreId})`,
    `New Executive Magistrate registration submitted for ${newTah.tahasilOffice}, ${newTah.district}. Awaiting government administrative clearance.`,
    'Revenue Portal Registration'
  );

  return newTah;
}
