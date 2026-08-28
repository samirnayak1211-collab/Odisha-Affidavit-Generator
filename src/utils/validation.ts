import { z } from 'zod';
import { AffidavitFormData, LegalHeirItem } from '../types';

/**
 * Standard Indian Legal & Administrative RegEx Patterns
 */
// Aadhaar: 12 digits, cannot begin with 0 or 1, can be space-separated in groups of 4
export const AADHAAR_REGEX = /^[2-9]\d{3}\s?\d{4}\s?\d{4}$/;
export const AADHAAR_STRICT_12_DIGITS = /^[2-9]\d{11}$/;

// PAN: 5 uppercase letters, 4 digits, 1 uppercase letter (e.g. ABCDE1234F)
export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

// Indian Mobile Number: 10 digits starting with 6, 7, 8, or 9
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

// Indian PIN Code: 6 digits, first digit 1-9
export const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/;

/**
 * Helper to check Verhoeff Algorithm checksum for Aadhaar (UIDAI Standard)
 */
export function validateVerhoeff(numStr: string): boolean {
  const d = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
    [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
    [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
    [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
    [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
    [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
    [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
    [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
  ];

  const p = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
    [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
    [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
    [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
    [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
    [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
    [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
  ];

  const clean = numStr.replace(/\D/g, '');
  if (clean.length !== 12) return false;

  let c = 0;
  const invertedArray = clean.split('').reverse().map(Number);

  for (let i = 0; i < invertedArray.length; i++) {
    c = d[c][p[i % 8][invertedArray[i]]];
  }

  return c === 0;
}

/**
 * Zod Schema for Legal Heir items
 */
export const legalHeirItemSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(2, 'Heir name must be at least 2 characters'),
  age: z.string().trim().min(1, 'Age is required'),
  relation: z.string().trim().min(1, 'Relationship is required (e.g. Son, Daughter, Wife)'),
  maritalStatus: z.string().optional().default('Unmarried')
});

/**
 * Comprehensive Zod Schema for AffidavitFormData
 */
export const affidavitFormDataSchema = z.object({
  templateId: z.string().min(1, 'Template ID is required'),
  customTitle: z.string().trim().min(3, 'Affidavit heading title is required (min 3 characters)'),
  
  // Deponent Legal Identity
  deponentName: z
    .string()
    .trim()
    .min(2, 'Deponent legal name is required (min 2 characters)')
    .regex(/^[A-Za-z\s\.\-'\/\(\)]+$/, 'Deponent name should contain alphabetic letters, spaces or dots only'),

  guardianName: z
    .string()
    .trim()
    .min(2, 'Guardian / Father / Husband name is required (min 2 characters)')
    .regex(/^[A-Za-z\s\.\-'\/\(\)]+$/, 'Guardian name should contain alphabetic letters, spaces or dots only'),

  relationType: z.enum(['son', 'daughter', 'wife']),

  fullAddress: z
    .string()
    .trim()
    .min(5, 'Full permanent address is required (min 5 characters)'),

  // DOB & Age
  dob: z
    .string()
    .optional()
    .refine((val) => {
      if (!val) return true;
      const date = new Date(val);
      if (isNaN(date.getTime())) return false;
      return date <= new Date();
    }, {
      message: 'Date of Birth cannot be a future date'
    }),

  exactAge: z
    .number()
    .nullable()
    .optional()
    .refine((val) => {
      if (val === null || val === undefined) return true;
      return Number.isInteger(val) && val >= 0 && val <= 125;
    }, {
      message: 'Age must be a valid integer between 0 and 125'
    }),

  // Aadhaar Validation
  aadhaarNumber: z
    .string()
    .trim()
    .refine((val) => {
      if (!val) return true; // Optional if empty, but if provided must match 12 digits
      const digits = val.replace(/\s/g, '');
      if (digits.length !== 12) return false;
      if (digits.startsWith('0') || digits.startsWith('1')) return false;
      return /^\d{12}$/.test(digits);
    }, {
      message: 'Aadhaar must be a valid 12-digit number (cannot start with 0 or 1, e.g. 4512 8963 7410)'
    }),

  // PAN Validation
  panNumber: z
    .string()
    .trim()
    .refine((val) => {
      if (!val) return true; // Optional if empty
      const clean = val.toUpperCase().trim();
      return PAN_REGEX.test(clean);
    }, {
      message: 'PAN must follow standard format: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F)'
    }),

  // Verification
  verifiedPlace: z
    .string()
    .trim()
    .min(2, 'Place of verification is required (min 2 characters, e.g. Gajapati, Bhubaneswar)'),

  verifiedDate: z
    .string()
    .trim()
    .min(1, 'Verification date is required')
    .refine((val) => {
      const d = new Date(val);
      return !isNaN(d.getTime());
    }, {
      message: 'Verification date must be a valid date'
    }),

  // Particulars & Correction
  regNo: z.string().optional().default(''),
  wrongEntry: z.string().optional().default(''),
  correctEntry: z.string().optional().default(''),
  extraFieldValues: z.record(z.string(), z.string()).optional().default({}),

  // Legal Heir Specific
  deceasedName: z.string().optional(),
  deceasedGuardianName: z.string().optional(),
  dateOfDeath: z.string().optional(),
  placeOfDeath: z.string().optional(),
  deathCertNo: z.string().optional(),
  legalHeirs: z.array(legalHeirItemSchema).optional(),

  // Clauses & Settings
  clausesText: z.string().trim().min(5, 'Affidavit must contain body clauses (min 5 characters)'),
  attestationType: z.string(),
  tahasilPlace: z.string().optional(),
  tahasildarDesignation: z.string().optional(),
  showOfficialSignature: z.boolean().optional(),
  customSignatureUrl: z.string().nullable().optional(),
});

/**
 * Citizen Submission Schema for Mobile, Email & Affidavit payload
 */
export const citizenSubmissionSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(INDIAN_MOBILE_REGEX, 'Please enter a valid 10-digit Indian mobile number (starts with 6, 7, 8, or 9)'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address for certificate delivery')
    .optional()
    .or(z.literal('')),
  agreeTerms: z
    .boolean()
    .refine(val => val === true, 'You must accept the truthfulness oath declaration'),
});

export type ValidationResult = {
  isValid: boolean;
  errors: Record<string, string>;
  errorList: { field: string; message: string; tab?: 'content' | 'deponent' | 'digital_sign' | 'qr' | 'layout' }[];
};

/**
 * Maps form fields to their respective FormPanel tab for quick navigation
 */
export function getTabForField(field: string): 'content' | 'deponent' | 'digital_sign' | 'qr' | 'layout' {
  switch (field) {
    case 'deponentName':
    case 'guardianName':
    case 'relationType':
    case 'fullAddress':
    case 'dob':
    case 'exactAge':
    case 'aadhaarNumber':
    case 'panNumber':
    case 'verifiedPlace':
    case 'verifiedDate':
      return 'deponent';
    case 'customTitle':
    case 'regNo':
    case 'wrongEntry':
    case 'correctEntry':
    case 'clausesText':
    case 'deceasedName':
    case 'dateOfDeath':
    case 'placeOfDeath':
    case 'deathCertNo':
    case 'legalHeirs':
      return 'content';
    default:
      return 'deponent';
  }
}

/**
 * Validates entire AffidavitFormData using Zod
 */
export function validateAffidavitFormData(data: AffidavitFormData): ValidationResult {
  const result = affidavitFormDataSchema.safeParse(data);

  if (result.success) {
    return {
      isValid: true,
      errors: {},
      errorList: [],
    };
  }

  const errors: Record<string, string> = {};
  const errorList: { field: string; message: string; tab: 'content' | 'deponent' | 'digital_sign' | 'qr' | 'layout' }[] = [];

  result.error.issues.forEach((issue) => {
    const fieldPath = issue.path.join('.');
    const fieldName = issue.path[0] as string;
    if (!errors[fieldPath]) {
      errors[fieldPath] = issue.message;
      errorList.push({
        field: fieldPath,
        message: issue.message,
        tab: getTabForField(fieldName),
      });
    }
  });

  return {
    isValid: false,
    errors,
    errorList,
  };
}

/**
 * Validates a single field in real-time
 */
export function validateField(field: keyof AffidavitFormData, value: unknown, allData?: AffidavitFormData): string | null {
  try {
    const shape = affidavitFormDataSchema.shape;
    const validator = (shape as any)[field];
    if (!validator) return null;

    const result = validator.safeParse(value);
    if (!result.success) {
      return result.error.issues[0]?.message || 'Invalid value';
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Helper to check specific pattern statuses for UI formatting & badges
 */
export function checkAadhaarStatus(aadhaar: string): { status: 'empty' | 'valid' | 'invalid' | 'incomplete'; message?: string } {
  if (!aadhaar || !aadhaar.trim()) {
    return { status: 'empty' };
  }
  const digits = aadhaar.replace(/\s/g, '');
  if (digits.length < 12) {
    return { 
      status: 'incomplete', 
      message: `${12 - digits.length} digit${12 - digits.length > 1 ? 's' : ''} remaining` 
    };
  }
  if (digits.length > 12) {
    return { status: 'invalid', message: 'Aadhaar cannot exceed 12 digits' };
  }
  if (digits.startsWith('0') || digits.startsWith('1')) {
    return { status: 'invalid', message: 'Aadhaar cannot start with 0 or 1' };
  }
  if (!/^\d{12}$/.test(digits)) {
    return { status: 'invalid', message: 'Aadhaar must contain only numbers' };
  }
  return { status: 'valid', message: 'Valid 12-Digit UIDAI Pattern' };
}

export function checkPanStatus(pan: string): { status: 'empty' | 'valid' | 'invalid' | 'incomplete'; message?: string } {
  if (!pan || !pan.trim()) {
    return { status: 'empty' };
  }
  const clean = pan.toUpperCase().trim();
  if (clean.length < 10) {
    return { 
      status: 'incomplete', 
      message: `${10 - clean.length} char${10 - clean.length > 1 ? 's' : ''} remaining (Format: ABCDE1234F)` 
    };
  }
  if (clean.length > 10) {
    return { status: 'invalid', message: 'PAN cannot exceed 10 characters' };
  }
  if (!PAN_REGEX.test(clean)) {
    return { status: 'invalid', message: 'Invalid pattern: Must be 5 Letters + 4 Digits + 1 Letter (e.g. ABCDE1234F)' };
  }
  return { status: 'valid', message: 'Valid NSDL/ITD PAN Format' };
}
