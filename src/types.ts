export type AttestationAuthority = 
  | 'auto'
  | 'tahasildar'
  | 'magistrate'
  | 'registrar_birth'
  | 'notary'
  | 'witnesses_notary'
  | 'deponent_only';

export type SignatureMode = 
  | 'digital_dsc'          // e-District Odisha / DSC Green Verified Badge
  | 'tahasildar_rubber'    // Physical Court Ink & Violet Rubber Stamp
  | 'drawn_canvas'         // Live Interactive Hand-Drawn Signature
  | 'custom_image'         // Uploaded PNG/JPG Seal
  | 'notary_embossed'      // Golden/Red Notary Seal
  | 'blank_line';          // Physical Pen Signature Line

export type AdvocateSignatureMode =
  | 'advocate_dsc'         // Digital Advocate DSC Token with IT Act 2000 & Evidence Act 65B Badge
  | 'advocate_seal'        // Traditional Advocate Blue Rubber Seal with Bar Enrolment
  | 'drawn_canvas'         // Live Interactive Hand-Drawn Advocate Signature
  | 'custom_image'         // Uploaded PNG/JPG Advocate Seal
  | 'blank_line';          // Physical Pen Underline

export interface DigitalSignatureSettings {
  enabled: boolean;
  mode: SignatureMode;
  signatoryName: string; // e.g. "Addl. Tahasildar & Executive Magistrate"
  designation: string; // e.g. "Executive Magistrate, Odisha Administrative Service"
  location: string; // e.g. "Tahasil Office, Mohana, Gajapati, Odisha"
  reason: string; // e.g. "Official Revenue / Judicial Attestation under RBD Act & Odisha Misc Rules"
  certificateSerial: string; // e.g. "DSC-ODISHA-REV-2026-98124"
  issuerAuthority: string; // e.g. "e-Mudhra / NIC Certifying Authority (CA) Odisha"
  showGreenBadge: boolean;
  showDeponentDigitalSign: boolean;
  deponentSignatureDataUrl?: string | null;
  officialSignatureDataUrl?: string | null;
  
  // Digital Advocate Signature & Bar Council Details
  showAdvocateDigitalSign?: boolean;
  advocateSignatureMode?: AdvocateSignatureMode;
  advocateSignatureDataUrl?: string | null;
  advocateCustomSealUrl?: string | null;
  advocateName?: string;
  advocateEnrolment?: string;
  advocateBarAssociation?: string;
  advocateChamber?: string;
  advocateTokenSerial?: string;

  identifierName?: string;
  identifierEnrolment?: string;
}

export interface AffidavitTemplate {
  id: string;
  cat: string;
  authType: AttestationAuthority;
  title: string;
  description?: string;
  body: string[];
  fields?: {
    showCorrectionBox?: boolean;
    regNoLabel?: string;
    wrongEntryLabel?: string;
    correctEntryLabel?: string;
    extraFields?: { key: string; label: string; placeholder: string }[];
  };
}

export interface LegalHeirItem {
  id: string;
  name: string;
  age: string;
  relation: string;
  maritalStatus: string;
}

export interface AffidavitFormData {
  templateId: string;
  customTitle: string;
  deponentName: string;
  guardianName: string;
  relationType: 'son' | 'daughter' | 'wife';
  fullAddress: string;
  dob: string;
  exactAge: number | null;
  aadhaarNumber: string;
  panNumber: string;
  verifiedPlace: string;
  verifiedDate: string;
  
  // Correction specific fields
  regNo: string;
  wrongEntry: string;
  correctEntry: string;
  extraFieldValues: Record<string, string>;

  // Legal Heir specific fields
  deceasedName?: string;
  deceasedGuardianName?: string;
  dateOfDeath?: string;
  placeOfDeath?: string;
  deathCertNo?: string;
  legalHeirs?: LegalHeirItem[];

  // Custom clauses
  clausesText: string;

  // Attestation layout & Tahasildar / Magistrate Signature
  attestationType: AttestationAuthority;
  tahasilPlace?: string; // e.g. "Mohana, Gajapati"
  tahasildarDesignation?: string; // e.g. "Addl. Tahasildar & Executive Magistrate"
  showOfficialSignature?: boolean; // toggle signature and official ink stamp
  customSignatureUrl?: string | null; // uploaded signature stamp image
}

export interface StampSettings {
  stampValue: number; // 10, 20, 50, 100, 500, 0
  customStampUrl: string | null;
  showStampInPreview: boolean;
  printStampOnA4: boolean;
  topSpaceInches: number; // e.g. 2.5
  stampSerial?: string; // e.g. "AA 452918" or "IN-OD2026-98124"
  stampState?: string; // e.g. "ODISHA" or "CENTRAL"
}

export interface QRCodeSettings {
  enabled: boolean;
  position: 'top_left' | 'top_right' | 'verification_block' | 'attestation_side' | 'bottom_center' | 'bottom_left' | 'bottom_right';
  sizePx: number; // 56px to 120px
  includeMetaLabels: boolean; // Show 'SCAN TO VERIFY' / RegNo under QR
  verificationCodePrefix: string; // e.g. 'CSC-AFF'
  includeDetails: {
    docRef: boolean;
    deponent: boolean;
    regNo: boolean;
    date: boolean;
    place: boolean;
  };
  customVerificationUrl?: string;
}

export type QrVerificationSettings = QRCodeSettings;

export interface TypographySettings {
  fontSizePt: number;
  lineHeight: number;
  fontFamily: 'serif' | 'sans';
  textAlignment: 'justify' | 'left';
  includeBorder: boolean;
  printFontSizePt: number;
}

export interface CustomDraft {
  id: string;
  name: string;
  createdAt: string;
  formData: AffidavitFormData;
  templateId?: string;
}

