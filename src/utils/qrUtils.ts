import { AffidavitFormData, QRCodeSettings } from '../types';

export function generateDocRefNumber(formData: AffidavitFormData): string {
  const regClean = (formData.regNo || 'GEN').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-6) || '1045';
  const year = formData.verifiedDate ? formData.verifiedDate.split('-')[0] : '2026';
  const deponentInitials = (formData.deponentName || 'APPLICANT')
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 3) || 'SKN';
  
  // Deterministic 4-char checksum
  const seed = `${formData.deponentName}-${formData.regNo}-${formData.verifiedDate}-${formData.verifiedPlace}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }
  const checksum = Math.abs(hash).toString(36).toUpperCase().padStart(4, '0').slice(-4);

  return `CSC/AFF/${year}/${deponentInitials}-${regClean}-${checksum}`;
}

export function generateQRPayload(formData: AffidavitFormData, qrSettings: QRCodeSettings): string {
  const docRef = generateDocRefNumber(formData);

  if (qrSettings.customVerificationUrl && qrSettings.customVerificationUrl.trim().length > 0) {
    const baseUrl = qrSettings.customVerificationUrl.trim();
    const separator = baseUrl.includes('?') ? '&' : '?';
    const params = new URLSearchParams({
      ref: docRef,
      deponent: formData.deponentName || '',
      reg: formData.regNo || '',
      date: formData.verifiedDate || '',
      place: formData.verifiedPlace || ''
    });
    return `${baseUrl}${separator}${params.toString()}`;
  }

  // Structured Plaintext Verification Card (Universal scanner readable)
  const lines: string[] = [
    `=== LEGAL AFFIDAVIT VERIFICATION ===`,
    `DOC REF: ${docRef}`,
    `DEPONENT: ${formData.deponentName || 'N/A'}`,
    `RELATION: ${formData.relationType.toUpperCase()} OF ${formData.guardianName || 'N/A'}`,
    `REG / CERT NO: ${formData.regNo || 'N/A'}`
  ];

  if (formData.wrongEntry) {
    lines.push(`RECTIFIED FROM: ${formData.wrongEntry}`);
  }
  if (formData.correctEntry) {
    lines.push(`CORRECT ENTRY: ${formData.correctEntry}`);
  }

  lines.push(`VERIFIED AT: ${formData.verifiedPlace || 'N/A'}`);
  lines.push(`DATE OF AFFIRMATION: ${formData.verifiedDate || 'N/A'}`);
  lines.push(`STATUS: SOLEMN AFFIRMATION VALIDATED`);
  lines.push(`SYSTEM: SMART CSC DIGITAL VERIFICATION`);

  return lines.join('\n');
}
