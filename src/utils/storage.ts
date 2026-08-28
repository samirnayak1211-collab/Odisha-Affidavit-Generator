import { 
  AffidavitFormData, 
  StampSettings, 
  TypographySettings, 
  QRCodeSettings, 
  DigitalSignatureSettings 
} from '../types';
import { AFFIDAVIT_TEMPLATES } from '../data/templates';

const STORAGE_KEYS = {
  FORM_DATA: 'csc_affidavit_form_data_v1',
  STAMP_SETTINGS: 'csc_affidavit_stamp_settings_v1',
  QR_SETTINGS: 'csc_affidavit_qr_settings_v1',
  TYPOGRAPHY: 'csc_affidavit_typography_v1',
  DIGITAL_SIGNATURE: 'csc_affidavit_digital_sig_v1',
  SELECTED_TEMPLATE_ID: 'csc_affidavit_template_id_v1',
};

// Default initial values
export const DEFAULT_FORM_DATA: AffidavitFormData = {
  templateId: AFFIDAVIT_TEMPLATES[0].id,
  customTitle: AFFIDAVIT_TEMPLATES[0].title,
  deponentName: 'SAMIR KUMAR NAYAK',
  guardianName: 'NARAYAN NAYAK',
  relationType: 'son',
  fullAddress: 'At/Po - Bandhaguda, Ps - Mohana, Dist - Gajapati, Odisha - 761015',
  dob: '1978-05-15',
  exactAge: 48,
  aadhaarNumber: '4512 8963 7410',
  panNumber: 'ABCDE1234F',
  verifiedPlace: 'Gajapati',
  verifiedDate: new Date().toISOString().split('T')[0],
  regNo: 'B-2024/1045',
  wrongEntry: 'At Home / Village Bandhaguda',
  correctEntry: 'Community Health Centre (CHC) Mohana, Dist - Gajapati, Odisha',
  extraFieldValues: {},
  clausesText: AFFIDAVIT_TEMPLATES[0].body.join('\n'),
  attestationType: 'tahasildar',
  tahasilPlace: 'Mohana, Gajapati',
  tahasildarDesignation: 'Addl. Tahasildar & Executive Magistrate',
  showOfficialSignature: true,
  customSignatureUrl: null,
  deceasedName: 'LATE RAMESH CHANDRA NAYAK',
  deceasedGuardianName: 'LATE BIKRAM NAYAK',
  dateOfDeath: '2024-11-15',
  placeOfDeath: 'At Residence, Mohana, Gajapati',
  deathCertNo: 'D-2024-04-10293',
  legalHeirs: [
    { id: '1', name: 'SABITA NAYAK', age: '48 Years', relation: 'Wife / Widow', maritalStatus: 'Married' },
    { id: '2', name: 'SAMIR KUMAR NAYAK', age: '26 Years', relation: 'Son', maritalStatus: 'Unmarried' },
    { id: '3', name: 'SUNITA NAYAK', age: '23 Years', relation: 'Daughter', maritalStatus: 'Unmarried' }
  ],
};

export const DEFAULT_STAMP_SETTINGS: StampSettings = {
  stampValue: 10,
  customStampUrl: null,
  showStampInPreview: true,
  printStampOnA4: true,
  topSpaceInches: 0,
  stampSerial: 'AA 452918',
  stampState: 'ODISHA'
};

export const DEFAULT_QR_SETTINGS: QRCodeSettings = {
  enabled: true,
  position: 'top_right',
  sizePx: 68,
  includeMetaLabels: true,
  verificationCodePrefix: 'CSC-OD',
  includeDetails: {
    docRef: true,
    deponent: true,
    regNo: true,
    date: true,
    place: true,
  },
  customVerificationUrl: '',
};

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  fontSizePt: 11.5,
  lineHeight: 1.45,
  fontFamily: 'serif',
  textAlignment: 'justify',
  includeBorder: false,
  printFontSizePt: 12.0
};

export const DEFAULT_DIGITAL_SIGNATURE: DigitalSignatureSettings = {
  enabled: true,
  mode: 'digital_dsc',
  signatoryName: 'Addl. Tahasildar & Executive Magistrate',
  designation: 'Executive Magistrate & Addl. Tahasildar, OAS-I',
  location: 'Tahasil Office, Mohana, Gajapati, Odisha',
  reason: 'Official Attestation under Section 13(3) / 15 RBD Act & Odisha Misc Rules',
  certificateSerial: 'DSC-ODISHA-REV-2026-98124',
  issuerAuthority: 'e-Mudhra / NIC Certifying Authority Odisha',
  showGreenBadge: true,
  showDeponentDigitalSign: true,
  deponentSignatureDataUrl: null,
  officialSignatureDataUrl: null,
  showAdvocateDigitalSign: true,
  advocateSignatureMode: 'advocate_dsc',
  advocateSignatureDataUrl: null,
  advocateCustomSealUrl: null,
  advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
  advocateEnrolment: 'O-1045/2012',
  advocateBarAssociation: 'High Court of Orissa & Dist Bar Asscn',
  advocateChamber: 'Chamber No. 14, Civil Court Complex',
  advocateTokenSerial: 'BAR-OD-DSC-84920-E',
  identifierName: 'Adv. P. K. Patnaik',
  identifierEnrolment: 'O-1045/2012'
};

// Safe load from storage with fallback
export function loadFromLocalStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const item = window.localStorage.getItem(key);
    if (!item) return fallback;
    const parsed = JSON.parse(item);
    if (typeof fallback === 'object' && fallback !== null && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed };
    }
    return parsed;
  } catch (error) {
    console.warn(`Error reading localStorage key "${key}":`, error);
    return fallback;
  }
}

// Safe save to storage
export function saveToLocalStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Error saving to localStorage key "${key}":`, error);
  }
}

// Clear all affidavit storage
export function clearAffidavitStorage(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
  } catch (error) {
    console.warn('Error clearing localStorage:', error);
  }
}

export { STORAGE_KEYS };
