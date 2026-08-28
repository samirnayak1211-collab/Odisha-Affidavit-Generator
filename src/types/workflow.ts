export type UserRole = 'public' | 'advocate' | 'tahasildar' | 'admin';

export type RegistrationStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export interface AdvocateRegistration {
  id: string; // ADV-2026-001
  fullName: string;
  enrolmentNo: string; // O-1045/2012
  barAssociation: string; // High Court / District Bar Association
  district: string;
  state: string;
  mobile: string;
  email: string;
  idProofType: 'Aadhaar' | 'Bar Council ID Card' | 'Voter ID' | 'Passport';
  idProofNumber: string;
  experienceYears: number;
  status: RegistrationStatus;
  registeredAt: string;
  approvedAt?: string;
  approvedBy?: string;
  remarks?: string;
  signatureDataUrl?: string | null;
  digitalSealUrl?: string | null;
}

export interface TahasildarRegistration {
  id: string; // TAH-2026-001
  officerName: string;
  cadreId: string; // OAS-2018-774
  designation: string; // Tahasildar / Executive Magistrate / Addl. Tahasildar
  tahasilOffice: string; // Tahasil Office Mohana / Bhubaneswar
  district: string;
  state: string;
  mobile: string;
  email: string;
  dscCertSerial: string;
  status: RegistrationStatus;
  registeredAt: string;
  approvedAt?: string;
  approvedBy?: string;
  remarks?: string;
  signatureDataUrl?: string | null;
  officialSealUrl?: string | null;
}

export interface AdminAuditLog {
  id: string;
  action: string;
  targetType: 'advocate' | 'tahasildar' | 'application' | 'system';
  targetId: string;
  targetName: string;
  timestamp: string;
  performedBy: string;
  userId: string;
  userRole?: 'advocate' | 'tahasildar' | 'admin' | 'citizen' | 'system';
  decision?: 'approved' | 'rejected' | 'submitted' | 'registered' | 'suspended';
  details: string;
  ipAddress?: string;
}

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'advocate_verified'
  | 'tahasildar_approved'
  | 'rejected';

export interface WorkflowApplication {
  id: string; // e.g. AFF-2026-7842
  certificateNo?: string; // e.g. CERT-OD-REV-2026-8921
  createdAt: string;
  updatedAt: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail?: string;
  templateTitle: string;
  templateId: string;
  status: ApplicationStatus;
  statusRemark?: string;
  
  // Data snapshots
  formData: import('../types').AffidavitFormData;
  stampSettings: import('../types').StampSettings;
  qrSettings: import('../types').QRCodeSettings;
  typography: import('../types').TypographySettings;
  digitalSignature: import('../types').DigitalSignatureSettings;

  // Timeline events
  timeline: {
    stage: 'submission' | 'advocate_review' | 'tahasildar_approval' | 'certificate_issued';
    title: string;
    description: string;
    timestamp: string;
    actorName: string;
    actorRole: string;
    isCompleted: boolean;
    isCurrent: boolean;
  }[];

  // Advocate verification details
  advocateVerification?: {
    advocateName: string;
    enrolmentNo: string;
    barAssociation: string;
    verifiedAt: string;
    signatureDataUrl?: string | null;
    comments?: string;
  };

  // Tahasildar approval details
  tahasildarApproval?: {
    officerName: string;
    designation: string;
    tahasilOffice: string;
    approvedAt: string;
    certificateSerial: string;
    signatureDataUrl?: string | null;
    comments?: string;
  };
}
