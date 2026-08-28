import React from 'react';
import { AttestationAuthority, DigitalSignatureSettings } from '../types';
import { DigitalSignatureSeal } from './DigitalSignatureSeal';
import { AdvocateDigitalSignatureSeal } from './AdvocateDigitalSignatureSeal';

interface AttestationBlockProps {
  authType: AttestationAuthority;
  deponentName: string;
  verifiedPlace: string;
  verifiedDateFormatted: string;
  tahasilPlace?: string;
  tahasildarDesignation?: string;
  showOfficialSignature?: boolean;
  customSignatureUrl?: string | null;
  digitalSignature?: DigitalSignatureSettings;
}

export const AttestationBlock: React.FC<AttestationBlockProps> = ({
  authType,
  deponentName,
  verifiedPlace,
  verifiedDateFormatted,
  tahasilPlace = 'Mohana, Gajapati',
  tahasildarDesignation = 'Addl. Tahasildar & Executive Magistrate',
  showOfficialSignature = true,
  customSignatureUrl = null,
  digitalSignature
}) => {
  // Default digital signature config if not provided
  const sigSettings: DigitalSignatureSettings = digitalSignature || {
    enabled: showOfficialSignature,
    mode: showOfficialSignature ? 'tahasildar_rubber' : 'blank_line',
    signatoryName: tahasildarDesignation || 'Addl. Tahasildar & Executive Magistrate',
    designation: 'Executive Magistrate & Addl. Tahasildar',
    location: tahasilPlace || `${verifiedPlace || 'Mohana'}, Odisha`,
    reason: 'Attestation under Odisha Misc Certificates Rules & RBD Act',
    certificateSerial: 'DSC-OD-2026-98124',
    issuerAuthority: 'e-Mudhra / NIC Odisha CA',
    showGreenBadge: true,
    showDeponentDigitalSign: true,
    deponentSignatureDataUrl: null,
    officialSignatureDataUrl: customSignatureUrl,
    showAdvocateDigitalSign: true,
    advocateSignatureMode: 'advocate_dsc',
    advocateName: 'Adv. P. K. Patnaik, B.Sc., LL.B.',
    advocateEnrolment: 'O-1045/2012',
    advocateBarAssociation: 'High Court of Orissa & Dist Bar Asscn',
    advocateTokenSerial: 'BAR-OD-DSC-84920-E'
  };

  // Render Deponent Signature (drawn image vs traditional manual line)
  const renderDeponentSign = () => {
    if (sigSettings.deponentSignatureDataUrl) {
      return (
        <div className="flex flex-col items-end">
          <img
            src={sigSettings.deponentSignatureDataUrl}
            alt="Deponent Digital Signature"
            className="max-h-12 max-w-[160px] object-contain"
          />
          <div className="font-bold text-[8.5pt] uppercase tracking-wide text-slate-900 mt-0.5">
            DEPONENT SIGNATURE
          </div>
          <div className="text-[7.5pt] font-mono text-emerald-800 flex items-center gap-1 font-semibold">
            <span>✔ e-Signed by {deponentName || 'Deponent'}</span>
          </div>
        </div>
      );
    }

    return (
      <div className="text-right">
        <div className="h-5"></div>
        <div className="font-mono text-slate-700">___________________________</div>
        <div className="font-bold text-[9pt] uppercase tracking-wide">DEPONENT SIGNATURE</div>
        <div className="text-[8pt] text-slate-600">({deponentName || 'SIGNATURE'})</div>
      </div>
    );
  };

  // 1. ADDL. TAHASILDAR & EXECUTIVE MAGISTRATE BLOCK (Odisha Revenue / Tehsil / Sub-Collector)
  if (authType === 'tahasildar') {
    return (
      <div className="mt-3 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight select-none">
        <div className="flex justify-between items-end gap-2">
          <div className="text-left text-[8.5pt] flex-1 max-w-[50%]">
            <div className="font-bold text-slate-800 mb-1">Identified by me:</div>
            <AdvocateDigitalSignatureSeal settings={sigSettings} />
          </div>
          {renderDeponentSign()}
        </div>

        <div className="mt-2.5 pt-2 border-t border-dotted border-slate-400 flex justify-between items-center gap-2">
          <div className="text-[8pt] text-slate-700 max-w-[46%] leading-relaxed">
            Solemnly affirmed and declared before me by the deponent at <strong>{tahasilPlace || verifiedPlace || 'Mohana, Gajapati'}</strong> on this <strong>{verifiedDateFormatted}</strong> who is identified by the advocate.
          </div>
          
          <div className="min-w-[240px] max-w-[52%]">
            <DigitalSignatureSeal
              settings={sigSettings}
              authType={authType}
              deponentName={deponentName}
              verifiedPlace={verifiedPlace}
              verifiedDateFormatted={verifiedDateFormatted}
              tahasilPlace={tahasilPlace}
              tahasildarDesignation={tahasildarDesignation}
              customSignatureUrl={customSignatureUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  // 2. REGISTRAR OF BIRTHS & DEATHS
  if (authType === 'registrar_birth') {
    return (
      <div className="mt-3 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight select-none">
        <div className="flex justify-between items-end gap-2">
          <div className="text-[8.5pt]">
            <div className="font-bold text-slate-800">Presented before:</div>
            <div className="font-semibold text-slate-900">The Registrar of Births & Deaths</div>
            <div className="text-[8pt] text-slate-600">Local Authority / Municipal / CHC Office</div>
          </div>
          {renderDeponentSign()}
        </div>

        <div className="mt-3 pt-2 border-t border-dotted border-slate-400 flex justify-between items-center gap-2">
          <div className="text-[8pt] text-slate-700 max-w-[50%]">
            Verified, examined and recommended for official register correction under Section 15 of RBD Act, 1969 on <strong>{verifiedDateFormatted}</strong>.
          </div>
          <div className="min-w-[220px]">
            <DigitalSignatureSeal
              settings={sigSettings}
              authType={authType}
              deponentName={deponentName}
              verifiedPlace={verifiedPlace}
              verifiedDateFormatted={verifiedDateFormatted}
              tahasilPlace={tahasilPlace}
              tahasildarDesignation="Registrar of Births & Deaths"
              customSignatureUrl={customSignatureUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  // 3. EXECUTIVE MAGISTRATE / SDM BLOCK
  if (authType === 'magistrate') {
    return (
      <div className="mt-3 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight select-none">
        <div className="flex justify-between items-end gap-2">
          <div className="text-left text-[8.5pt] flex-1 max-w-[50%]">
            <div className="font-bold text-slate-800 mb-1">Identified by me:</div>
            <AdvocateDigitalSignatureSeal settings={sigSettings} />
          </div>
          {renderDeponentSign()}
        </div>

        <div className="mt-2.5 pt-2 border-t border-dotted border-slate-400 flex justify-between items-center gap-2">
          <div className="text-[8pt] text-slate-700 max-w-[46%]">
            Solemnly affirmed & declared before me by the deponent at <strong>{tahasilPlace || verifiedPlace || 'Mohana, Gajapati'}</strong> on this <strong>{verifiedDateFormatted}</strong> who is identified by the advocate.
          </div>
          
          <div className="min-w-[240px] max-w-[52%]">
            <DigitalSignatureSeal
              settings={sigSettings}
              authType={authType}
              deponentName={deponentName}
              verifiedPlace={verifiedPlace}
              verifiedDateFormatted={verifiedDateFormatted}
              tahasilPlace={tahasilPlace}
              tahasildarDesignation="Executive Magistrate / SDM"
              customSignatureUrl={customSignatureUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  // 4. WITNESSES + NOTARY
  if (authType === 'witnesses_notary') {
    return (
      <div className="mt-3 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight select-none">
        <div className="flex justify-between items-end">
          <div className="text-[8.5pt] space-y-1">
            <div className="font-bold text-slate-800">Witnesses:</div>
            <div>1. Signature: __________________ Name: _____________________</div>
            <div>2. Signature: __________________ Name: _____________________</div>
          </div>
          {renderDeponentSign()}
        </div>

        <div className="mt-3 pt-2 border-t border-dotted border-slate-400 flex justify-between items-center gap-2">
          <div className="text-[8pt] text-slate-700 max-w-[50%]">
            Sworn and signed before me at <strong>{verifiedPlace || 'Notary Office'}</strong> on this <strong>{verifiedDateFormatted}</strong> by the deponent.
          </div>
          <div className="min-w-[220px]">
            <DigitalSignatureSeal
              settings={sigSettings}
              authType={authType}
              deponentName={deponentName}
              verifiedPlace={verifiedPlace}
              verifiedDateFormatted={verifiedDateFormatted}
              tahasilPlace={tahasilPlace}
              tahasildarDesignation="Advocate & Notary Public"
              customSignatureUrl={customSignatureUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  // 5. DEPONENT ONLY (Anti-ragging, Self-declarations)
  if (authType === 'deponent_only') {
    return (
      <div className="mt-4 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight flex justify-end select-none">
        <div className="text-right">
          {sigSettings.deponentSignatureDataUrl ? (
            <div className="flex flex-col items-end">
              <img
                src={sigSettings.deponentSignatureDataUrl}
                alt="Deponent Digital Signature"
                className="max-h-14 max-w-[180px] object-contain"
              />
              <div className="font-bold text-[9.5pt] uppercase tracking-wide text-slate-900 mt-1">
                DEPONENT / APPLICANT
              </div>
              <div className="text-[8pt] font-mono text-emerald-800 flex items-center gap-1 font-bold">
                <span>✔ Digitally Verified ({deponentName || 'Deponent'})</span>
              </div>
            </div>
          ) : (
            <>
              <div className="h-8"></div>
              <div className="font-mono text-slate-700">___________________________</div>
              <div className="font-bold text-[9.5pt] uppercase tracking-wide">DEPONENT / APPLICANT</div>
              <div className="text-[9pt] font-semibold text-slate-800">{deponentName || 'SIGNATURE'}</div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Default: Notary Public / Oath Commissioner
  return (
    <div className="mt-3 pt-2 border-t border-slate-900 text-[9.5pt] leading-tight select-none">
      <div className="flex justify-between items-end gap-2">
        <div className="text-left text-[8.5pt] flex-1 max-w-[50%]">
          <div className="font-bold text-slate-800 mb-1">Identified by me:</div>
          <AdvocateDigitalSignatureSeal settings={sigSettings} />
        </div>
        {renderDeponentSign()}
      </div>

      <div className="mt-3 pt-2 border-t border-dotted border-slate-400 flex justify-between items-center gap-2">
        <div className="text-[8pt] text-slate-700 max-w-[50%]">
          Solemnly affirmed and signed before me at <strong>{verifiedPlace || 'Office'}</strong> on this <strong>{verifiedDateFormatted}</strong>.
        </div>
        <div className="min-w-[220px]">
          <DigitalSignatureSeal
            settings={sigSettings}
            authType={authType}
            deponentName={deponentName}
            verifiedPlace={verifiedPlace}
            verifiedDateFormatted={verifiedDateFormatted}
            tahasilPlace={tahasilPlace}
            tahasildarDesignation="Notary Public / Oath Commissioner"
            customSignatureUrl={customSignatureUrl}
          />
        </div>
      </div>
    </div>
  );
};
