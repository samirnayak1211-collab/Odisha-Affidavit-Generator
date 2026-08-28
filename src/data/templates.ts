import { AffidavitTemplate } from '../types';

export const AFFIDAVIT_TEMPLATES: AffidavitTemplate[] = [
  // ==========================================
  // 1. ODISHA GOVT, REVENUE & WELFARE SCHEMES (e-District / OdishaOne)
  // ==========================================
  {
    id: 'subhadra_yojana_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'SELF-DECLARATION & AFFIDAVIT FOR SUBHADRA YOJANA SCHEME (ODISHA GOVT)',
    description: 'Statutory self-declaration for ₹50,000 financial assistance under Odisha Government Subhadra Scheme for eligible women.',
    body: [
      'That I am a permanent and bona fide resident of the State of Odisha, residing at [FULL_ADDRESS].',
      'That my authentic legal name is [NAME], aged about [DOB_DATE] years, and I hold active Aadhaar No. [AADHAAR_NO] linked with my individual bank account.',
      'That neither I nor any member of my family is an income tax payee, regular government employee (regular/contractual), or recipient of any disqualifying government pension.',
      'That my family owns less than 5 acres of irrigated land or 10 acres of non-irrigated land in Odisha.',
      'That I fulfill all the statutory eligibility criteria framed by the Women & Child Development Department, Govt. of Odisha for Subhadra Scheme.',
      'That all information, Aadhaar details, and bank account particulars furnished in my application are true and genuine. If any statement is found false, I shall be liable to refund the financial assistance with penal action.'
    ],
    fields: {
      showCorrectionBox: false,
      regNoLabel: 'Subhadra Application / Aadhaar No.',
      wrongEntryLabel: 'Gram Panchayat / Ward Name',
      correctEntryLabel: 'Bank Name, Account No. & IFSC'
    }
  },
  {
    id: 'kalia_yojana_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT & SELF-DECLARATION FOR KALIA SCHEME (KRUSHAK ASSISTANCE - ODISHA)',
    description: 'Farmer eligibility affidavit for KALIA (Krushak Assistance for Livelihood and Income Augmentation) assistance.',
    body: [
      'That I am a permanent citizen and small / marginal farmer / landless agricultural laborer residing at [FULL_ADDRESS].',
      'That my family possesses land under Khata No. [REG_NO], Plot No. [WRONG_ENTRY] in Mouza [CORRECT_ENTRY] within Tahasil [FULL_ADDRESS].',
      'That neither I nor my spouse is an Income Tax payee, sitting or former MP/MLA, or serving/retired Government/PSU employee.',
      'That I have not claimed duplicate benefits under any other agricultural assistance scheme in violation of state government guidelines.',
      'That I solemnly request the Agriculture & Farmers’ Empowerment Department, Govt. of Odisha to process my KALIA financial assistance.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Land Khata Number (Bhulekh Odisha)',
      wrongEntryLabel: 'Plot Number & Land Area (in Acres)',
      correctEntryLabel: 'Mouza / Village Name'
    }
  },
  {
    id: 'pm_kisan_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR PM-KISAN SAMMAN NIDHI SCHEME & LAND OWNERSHIP (ODISHA)',
    description: 'Farmer self-declaration for PM-KISAN e-KYC, land verification on Bhulekh Odisha, and DBT fund release.',
    body: [
      'That I am an active cultivating farmer holding agricultural land in the State of Odisha.',
      'That the Record of Rights (RoR / Patta) stands recorded under Khata No. [REG_NO], Plot No. [WRONG_ENTRY] in Mouza [CORRECT_ENTRY].',
      'That I am the absolute cultivating owner in possession of the said agricultural land as verified on Bhulekh Odisha portal.',
      'That no member of my family is a Constitutional post holder, institutional landholder, or income tax payee.',
      'That I submit this declaration for e-KYC validation and release of PM-KISAN Samman Nidhi installments.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bhulekh Khata Number',
      wrongEntryLabel: 'Plot Number / Area in Decimals',
      correctEntryLabel: 'Village / RI Circle Name'
    }
  },
  {
    id: 'bsky_nabin_card_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR BIJU SWASTHYA KALYAN YOJANA (BSKY) / NABIN ODISHA CARD',
    description: 'Declaration for health coverage eligibility under BSKY / Nabin Card for cashless medical treatment in empanelled hospitals.',
    body: [
      'That I am the Head of the household residing at [FULL_ADDRESS].',
      'That my family holds Ration Card No. [REG_NO] under NFSA / SFSA Odisha.',
      'That our annual family income from all sources does not exceed the ceiling limit prescribed by the Health & Family Welfare Department, Govt. of Odisha.',
      'That no member of our family is a regular employee of State/Central Govt., Public Sector Undertaking (PSU), or an Income Tax assessee.',
      'That I pray for the issuance / renewal of BSKY / Nabin Odisha Card for cashless medical health benefits.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Ration Card / Application ID',
      wrongEntryLabel: 'Number of Family Members',
      correctEntryLabel: 'Annual Household Income (e.g. ₹60,000/-)'
    }
  },
  {
    id: 'mbpy_pension_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR MADHU BABU PENSION YOJANA (MBPY - OLD AGE / WIDOW / DISABILITY)',
    description: 'Declaration before Block Development Officer (BDO) / Tahasildar for monthly social security pension in Odisha.',
    body: [
      'That I am a permanent resident of Village/Ward [FULL_ADDRESS], District [CORRECT_ENTRY], Odisha.',
      'That my present age is [DOB_DATE] years / I am a lawful widow of Late [DECEASED_NAME] / person with benchmark disability holding UDID No. [REG_NO].',
      'That my total annual income from all sources does not exceed ₹24,000/- per annum.',
      'That I am not receiving any other social security pension from Central Government (IGNOAPS) or State Government.',
      'That I pray before the BDO / Sub-Collector for sanction of monthly pension under Madhu Babu Pension Yojana (MBPY).'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Aadhaar / UDID / Voter ID No.',
      wrongEntryLabel: 'Pension Category (Old Age / Widow / Disability)',
      correctEntryLabel: 'District & Block / Tahasil Name'
    }
  },
  {
    id: 'odisha_resident_nativity',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR RESIDENT / NATIVITY CERTIFICATE (FORM-III ODISHA MISC RULES)',
    description: 'Declaration of continuous residence in Odisha for at least 1 year / 10 years before Tahasildar for e-District Odisha portal.',
    body: [
      'That I am a permanent and bona fide native and resident of the State of Odisha.',
      'That I have been continuously and uninterruptedly residing at [FULL_ADDRESS] for the last [WRONG_ENTRY] years.',
      'That my ancestral family possesses homestead and agricultural land in the said village as recorded in RoR Khata No. [REG_NO].',
      'That I have never claimed or obtained a permanent residence / domicile certificate from any other State or Union Territory.',
      'That this affidavit is submitted for issuance of Resident Certificate (Form-III) on e-District Odisha portal for employment/education.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Holding / Khata / House No.',
      wrongEntryLabel: 'Period of Continuous Stay (e.g. 15 Years)',
      correctEntryLabel: 'Village, Tahasil & District Name'
    }
  },
  {
    id: 'odisha_caste_sebc_obc',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR SEBC / OBC CASTE CERTIFICATE & NON-CREAMY LAYER (ODISHA)',
    description: 'Statutory declaration of caste and Non-Creamy Layer (NCL) status under Odisha Misc Certificates Rules, 2019.',
    body: [
      'That I belong to the [CORRECT_ENTRY] caste/community, which is recognized as a Socially and Educationally Backward Class (SEBC) / Other Backward Class (OBC) in the State of Odisha.',
      'That neither I nor my parents fall in the "Creamy Layer" category as defined in the Presidential Orders and State Govt. guidelines.',
      'That our annual family income does not exceed the statutory ceiling limit for Creamy Layer exclusion.',
      'That my caste is recorded in ancestral Land Record / School Admission Register bearing No. [REG_NO].',
      'That this affidavit is submitted before the Tahasildar for issuance of Caste & Non-Creamy Layer Certificate.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Land Record / School Certificate No.',
      wrongEntryLabel: 'Sub-Caste / Gotra Name',
      correctEntryLabel: 'Recognized SEBC/OBC Caste Name in Odisha'
    }
  },
  {
    id: 'odisha_income_certificate',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR ANNUAL FAMILY INCOME CERTIFICATE (FORM-II ODISHA MISC RULES)',
    description: 'Declaration of total annual household income from agriculture, salary, and business before Revenue Inspector / Tahasildar.',
    body: [
      'That I am the Head of Family / self-applicant residing at [FULL_ADDRESS].',
      'That our family income from agricultural land, daily labor, business, and all other known sources is ₹[CORRECT_ENTRY]/- per annum.',
      'That no member of our family is a regular gazetted or non-gazetted officer with permanent pensionable service.',
      'That the true financial condition has been declared without concealment of any landed property or commercial trade.',
      'That I pray for the issuance of Form-II Income Certificate on e-District Odisha portal for scholarship and official benefits.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Ration / Holding / Aadhaar No.',
      wrongEntryLabel: 'Primary Source of Livelihood (Agriculture/Labor)',
      correctEntryLabel: 'Total Annual Family Income (e.g. ₹55,000/-)'
    }
  },
  {
    id: 'odisha_land_mutation_olr',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR LAND MUTATION & NAMANTARAN UNDER ODISHA LAND REFORMS (OLR ACT)',
    description: 'Declaration before Tahasildar for mutation of land title following Registered Sale Deed, Gift, or Partition in Odisha.',
    body: [
      'That I have acquired title and lawful possession over the land situated in Mouza [CORRECT_ENTRY], Tahasil [FULL_ADDRESS] by virtue of Registered Sale Deed / Partition Deed No. [REG_NO].',
      'That the land corresponds to Sabik/Hal Khata No. [WRONG_ENTRY], Plot No. [REG_NO], Area [CORRECT_ENTRY].',
      'That the land is in my peaceful, exclusive, and unencumbered physical possession on the spot.',
      'That the land is not Government / Gochar / Anabadi land, nor is it involved in any ceiling or land reform litigation.',
      'That I pray before the Hon’ble Tahasildar to initiate Mutation Case and issue corrected Record of Rights (e-Pauti / Hal Patta).'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Registered Deed No. & Date',
      wrongEntryLabel: 'Khata No. & Plot No.',
      correctEntryLabel: 'Mouza Name & Area in Decimals / Acres'
    }
  },
  {
    id: 'delayed_birth_odisha',
    cat: 'Odisha Govt & Schemes',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR DELAYED BIRTH REGISTRATION UNDER SEC 13(3) RBD ACT (ODISHA)',
    description: 'Statutory affidavit before Executive Magistrate / Addl. Tahasildar in Odisha for registering birth after 1 year.',
    body: [
      'That I am the parent / applicant of the child born at [CORRECT_ENTRY] on [DOB_DATE].',
      'That the birth occurred in the jurisdiction of Tahasil [FULL_ADDRESS], District [WRONG_ENTRY], Odisha.',
      'That due to lack of legal awareness and rural domicile, the birth could not be registered with the local Registrar within the statutory period of 1 year.',
      'That the birth of the child has not been registered in any other Gram Panchayat, CHC, or Municipality across India.',
      'That the local Anganwadi Worker / ASHA / Medical Officer has verified the fact of birth.',
      'That I pray before the Hon’ble Executive Magistrate / Addl. Tahasildar to pass necessary orders for delayed entry in the Birth Register.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Misc. Certificate Case No.',
      wrongEntryLabel: 'District & Block Name (e.g. Gajapati / Mohana)',
      correctEntryLabel: 'Actual Hospital / Village Place of Delivery'
    }
  },

  // ==========================================
  // 2. BANKING & FINANCIAL (ALL TYPES)
  // ==========================================
  {
    id: 'bank_name_correction',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CORRECTION OF NAME / SPELLING MISMATCH IN BANK ACCOUNT',
    description: 'Affidavit for correcting spelling mistake or name discrepancy in Bank Passbook / KYC records to match Aadhaar & PAN.',
    body: [
      'That I am maintaining Savings / Current Bank Account No. [REG_NO] with [CORRECT_ENTRY].',
      'That in my bank account passbook and customer master records, my name was mistakenly entered as [WRONG_ENTRY] due to a clerical reporting mistake.',
      'That my authentic, correct, and legal name as officially recorded in my Aadhaar Card, PAN Card, and Voter ID is [NAME] and father’s name is [FATHER_NAME].',
      'That [WRONG_ENTRY] and [NAME] refer to one and the same living individual, namely the deponent herein.',
      'That I solemnly request the Branch Manager to rectify and update my correct legal name in the bank records and issue an amended passbook/chequebook.',
      'That I hereby indemnify the Bank against any financial loss, third-party claim, or legal liability arising from this record correction.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bank Account Number',
      wrongEntryLabel: 'Wrong Name in Bank Passbook',
      correctEntryLabel: 'Bank Name & Branch (e.g. SBI Mohana Branch)'
    }
  },
  {
    id: 'bank_deceased_claim_no_nominee',
    cat: 'Banking & Financial',
    authType: 'magistrate',
    title: 'AFFIDAVIT & CLAIM FOR DECEASED BANK ACCOUNT SETTLEMENT (WITHOUT NOMINEE / PROBATE)',
    description: 'Affidavit by legal heirs for settlement and release of deceased depositor savings, FD balance, and interest without probate.',
    body: [
      'That Late [DECEASED_NAME] was holding Bank Account / Fixed Deposit / Term Deposit No. [REG_NO] with [CORRECT_ENTRY].',
      'That the said account holder expired on [DATE_OF_DEATH] at [PLACE_OF_DEATH] as verified by Death Certificate No. [DEATH_CERT_NO].',
      'That the deceased died intestate without leaving any Will, nomination, or probate of estate.',
      'That the persons mentioned in the schedule below are all the ONLY surviving Class-I / legal heirs entitled to claim the balance of the deceased:',
      '[LEGAL_HEIRS_TABLE]',
      'That all co-heirs have unanimously authorized and consented that the entire proceeds lying in the account be released to [NAME].',
      'That the claimants jointly and severally undertake to indemnify and hold harmless the Bank against any rival claims, litigation, or demands.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Deceased Bank Account / FDR No.',
      wrongEntryLabel: 'Deceased Account Holder Full Name',
      correctEntryLabel: 'Bank Name, Branch & IFSC'
    }
  },
  {
    id: 'bank_change_of_signature',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CHANGE / UPDATION OF SPECIMEN SIGNATURE IN BANK ACCOUNT',
    description: 'Declaration for recording new official signature across bank branches, demat accounts, and commercial instruments.',
    body: [
      'That I am maintaining Bank Account No. [REG_NO] with [CORRECT_ENTRY].',
      'That my previous specimen signature recorded at the time of opening the account was [WRONG_ENTRY].',
      'That due to passage of time / age / physical convenience / stylistic preference, my signature has naturally altered.',
      'That my new authentic specimen signature is duly attested hereunder and shall henceforth be used on all cheques, withdrawal slips, and instructions.',
      'That I unconditionally indemnify the Bank from any liability or damages arising from honoring instruments signed with my new specimen signature.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bank Account Number',
      wrongEntryLabel: 'Description of Old Signature',
      correctEntryLabel: 'Bank Name & Branch'
    }
  },
  {
    id: 'lost_bank_fd_cheque_passbook',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT & INDEMNITY FOR LOSS OF FIXED DEPOSIT RECEIPT (FDR) / PASSBOOK',
    description: 'Declaration for issuing duplicate Fixed Deposit receipt, Term Deposit Advice, or closing misplaced account.',
    body: [
      'That I am maintaining Fixed Deposit / Term Deposit Account No. [REG_NO] with [CORRECT_ENTRY].',
      'That the original Fixed Deposit Receipt bearing FDR No. [WRONG_ENTRY] has been accidentally lost / misplaced beyond retrieval.',
      'That I have not assigned, pledged, transferred, or created any mortgage, lien, or security charge over the said deposit to any person or bank.',
      'That I request the Bank to issue a duplicate FDR or liquidate the principal with accrued interest to my savings account.',
      'That I undertake to indemnify and hold harmless the Bank against all claims, demands, and costs if the original FDR is presented by any third party.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bank Account / Customer ID No.',
      wrongEntryLabel: 'Lost FDR No. & Value (e.g. FDR-90124 / ₹1,00,000)',
      correctEntryLabel: 'Bank Name & Branch'
    }
  },
  {
    id: 'bank_lost_cheque_book_stop_payment',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR LOSS OF UNUSED CHEQUE LEAVES & STOP PAYMENT INDEMNITY',
    description: 'Declaration of lost/misplaced blank or signed cheque leaves with permanent stop payment order.',
    body: [
      'That I am the recorded holder of Current / Savings Account No. [REG_NO] with [CORRECT_ENTRY].',
      'That Cheque Leaves bearing Serial Numbers [WRONG_ENTRY] were inadvertently lost / stolen / misplaced in transit.',
      'That the said cheques were not issued to any creditor for discharge of any legal debt or liability.',
      'That I have issued unconditional stop payment instructions on all the said serial numbers.',
      'That I agree to indemnify the Bank against all losses, penalties, or proceedings in connection with the stoppage of the said cheques.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bank Account Number',
      wrongEntryLabel: 'Lost Cheque Range (e.g. Cheque No. 104501 to 104525)',
      correctEntryLabel: 'Bank Branch & Location'
    }
  },
  {
    id: 'bank_minor_to_major_conversion',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CONVERSION OF MINOR BANK ACCOUNT TO INDEPENDENT MAJOR ACCOUNT',
    description: 'Declaration on attaining 18 years of age to delete guardian name and operate bank account independently.',
    body: [
      'That Minor Savings Bank Account No. [REG_NO] was opened in my name represented by my Natural Guardian / Father [FATHER_NAME] with [CORRECT_ENTRY].',
      'That as per my authentic Birth Certificate and Aadhaar Card, my Date of Birth is [DOB_DATE] and I attained the age of majority (18 years) on [WRONG_ENTRY].',
      'That I am now legally competent and sui juris under the Indian Majority Act, 1875 to operate my account independently.',
      'That the authority of the guardian is terminated and my fresh KYC documents with new specimen signature are submitted herewith for direct operation.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Minor Bank Account Number',
      wrongEntryLabel: 'Date of Attaining 18 Years (DD/MM/YYYY)',
      correctEntryLabel: 'Bank Name & Branch'
    }
  },
  {
    id: 'bank_dormant_account_reactivation',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR RE-ACTIVATION OF DORMANT / INOPERATIVE BANK ACCOUNT & RE-KYC',
    description: 'Declaration explaining non-operation of account for over 2 years with updated Re-KYC declaration.',
    body: [
      'That I am the absolute bona fide owner of Savings Bank Account No. [REG_NO] with [CORRECT_ENTRY].',
      'That due to [WRONG_ENTRY], I could not operate or initiate financial transactions on the account, causing it to become dormant/inoperative.',
      'That there are no disputed transactions, illegal remittances, or third-party claims involved in the account.',
      'That I submit my fresh biometric KYC (Aadhaar & PAN) and request the Bank Manager to immediately reactivate the account for normal banking operations.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Dormant Account Number',
      wrongEntryLabel: 'Reason for Inactivity (e.g. Migration / Outstation Posting)',
      correctEntryLabel: 'Bank Name & Branch'
    }
  },
  {
    id: 'bank_duplicate_demand_draft',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT & INDEMNITY BOND FOR ISSUANCE OF DUPLICATE DEMAND DRAFT (DD) / PAY ORDER',
    description: 'Declaration regarding lost or misplaced Bank Demand Draft / Banker Cheque for cancellation or duplicate issuance.',
    body: [
      'That I purchased Demand Draft (DD) / Banker Cheque No. [WRONG_ENTRY] dated [DOB_DATE] for ₹[CORRECT_ENTRY]/- drawn on [REG_NO].',
      'That the said Demand Draft was lost in transit / misplaced before delivery to the beneficiary.',
      'That the draft has not been encashed, endorsed, delivered, or negotiated to any third party.',
      'That I pray to the issuing Bank to issue a duplicate DD or refund the proceeds to my account.',
      'That I undertake to indemnify the Bank against any loss in the event the original draft is presented and honored.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Beneficiary Name & Payee Branch',
      wrongEntryLabel: 'Lost DD Number & Date',
      correctEntryLabel: 'DD Amount (e.g. ₹25,000/-)'
    }
  },
  {
    id: 'bank_locker_surrender_deceased',
    cat: 'Banking & Financial',
    authType: 'magistrate',
    title: 'AFFIDAVIT FOR ACCESS / INVENTORY / SURRENDER OF DECEASED SAFE DEPOSIT LOCKER',
    description: 'Declaration by legal heirs for opening and breaking/inventorying bank locker of deceased hirer.',
    body: [
      'That Late [DECEASED_NAME] was the sole / joint hirer of Safe Deposit Locker No. [REG_NO] with [CORRECT_ENTRY].',
      'That the locker hirer expired on [DATE_OF_DEATH] at [PLACE_OF_DEATH] as per Death Certificate No. [DEATH_CERT_NO].',
      'That the persons mentioned in the schedule below are all the living legal heirs of the deceased locker hirer:',
      '[LEGAL_HEIRS_TABLE]',
      'That all legal heirs authorize [NAME] to be present at the time of opening the locker and drawing the inventory.',
      'That we undertake to hold the bank harmless against any dispute regarding articles found inside the locker.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Safe Deposit Locker Number',
      wrongEntryLabel: 'Deceased Locker Hirer Name',
      correctEntryLabel: 'Bank Name & Branch'
    }
  },
  {
    id: 'bank_education_loan_prior_no_dues',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR EDUCATION / AGRICULTURE LOAN (NO DUES & NO PRIOR LOAN FROM OTHER BANKS)',
    description: 'Declaration confirming no prior outstanding educational or crop loan from other financial institutions.',
    body: [
      'That I have applied for an Educational / Agricultural Credit Loan of ₹[CORRECT_ENTRY]/- with [REG_NO].',
      'That neither I nor my co-applicant / parents have availed of any educational/agricultural loan from any other Nationalized, Private, or Cooperative Bank.',
      'That no bank loan account in my name is classified as Non-Performing Asset (NPA) or subject to DRT recovery.',
      'That all academic admission documents and fee structures submitted are true and authentic.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Bank Name & Branch Applied To',
      wrongEntryLabel: 'Course / Purpose of Loan',
      correctEntryLabel: 'Requested Loan Amount (e.g. ₹4,50,000/-)'
    }
  },
  {
    id: 'pan_name_correction',
    cat: 'Banking & Financial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR PAN CARD NAME & FATHER NAME CORRECTION (NSDL / UTIITSL)',
    description: 'Affidavit for Income Tax PAN Card rectification with NSDL/UTIITSL.',
    body: [
      'That I am an Indian Citizen holding Permanent Account Number (PAN) [REG_NO].',
      'That in my existing PAN Card, my name / father’s name was printed incorrectly as [WRONG_ENTRY] due to a clerical mistake.',
      'That my authentic and correct name as per Aadhaar and official government records is [CORRECT_ENTRY] and father’s name is [FATHER_NAME].',
      'That [WRONG_ENTRY] and [CORRECT_ENTRY] are one and the same person, namely the deponent.',
      'That this affidavit is submitted for issuing a reprinted and updated PAN Card.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Existing PAN Number (10 Digits)',
      wrongEntryLabel: 'Incorrect Name on Existing PAN',
      correctEntryLabel: 'Correct Name (As per Aadhaar Card)'
    }
  },

  // ==========================================
  // 3. ALL TYPES OF CORRECTION AFFIDAVITS
  // ==========================================
  {
    id: 'marksheet_name_correction',
    cat: 'Corrections & Rectifications',
    authType: 'notary',
    title: 'AFFIDAVIT FOR NAME / FATHER NAME CORRECTION IN 10TH / 12TH BOARD MARKSHEET & CERTIFICATE',
    description: 'Affidavit for correcting spelling error in Board Certificate / Marksheet (BSE Odisha / CHSE / CBSE / ICSE).',
    body: [
      'That I appeared and passed the High School Certificate (10th) / Higher Secondary (12th) Examination under Roll No. [REG_NO].',
      'That in the issued Certificate and Marksheet, my name / father’s name was erroneously printed as [WRONG_ENTRY] due to school typographical error.',
      'That my authentic and correct name as recorded in my Birth Certificate, Aadhaar Card, and School Admission Register is [CORRECT_ENTRY].',
      'That [WRONG_ENTRY] and [CORRECT_ENTRY] refer to one and the same student, namely the deponent.',
      'That I request the Secretary / Controller of Examinations of the Board to rectify the records and issue an amended Certificate.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Board Exam Roll No. / Reg. No.',
      wrongEntryLabel: 'Wrong Name in Board Marksheet',
      correctEntryLabel: 'Correct Name (As per Birth Cert & Aadhaar)'
    }
  },
  {
    id: 'service_book_dob_correction',
    cat: 'Corrections & Rectifications',
    authType: 'magistrate',
    title: 'AFFIDAVIT FOR CORRECTION OF DATE OF BIRTH / PARTICULARS IN SERVICE BOOK & EMPLOYMENT RECORDS',
    description: 'Declaration before Executive Magistrate for correcting date of birth or father name in government/PSU service record.',
    body: [
      'That I am presently employed as [WRONG_ENTRY] in the Department of [CORRECT_ENTRY] under Employee / PRAN No. [REG_NO].',
      'That in my official Service Book / HRMS portal, my Date of Birth / Particulars were mistakenly entered as [WRONG_ENTRY].',
      'That my genuine and authentic Date of Birth as verified by my statutory High School Certificate and Birth Certificate is [DOB_DATE].',
      'That I have never derived any undue promotion, extension, or financial advantage from the incorrect entry.',
      'That this affidavit is submitted before the Appointing Authority for formal rectification of the service book.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Employee Code / PRAN / PF No.',
      wrongEntryLabel: 'Wrong Entry in Service Book',
      correctEntryLabel: 'Employer / Department Name'
    }
  },
  {
    id: 'voter_id_epic_correction',
    cat: 'Corrections & Rectifications',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CORRECTION OF NAME / AGE / ADDRESS IN VOTER ID CARD (FORM 8 ECI)',
    description: 'Declaration for Election Commission of India (ECI) Form 8 for rectifying errors in Electoral Roll & EPIC Card.',
    body: [
      'That I am an enrolled elector in Assembly Constituency holding EPIC / Voter Card No. [REG_NO].',
      'That in the Electoral Roll and Voter ID card, my name / relative name / age was wrongly printed as [WRONG_ENTRY].',
      'That my correct particulars as per official Aadhaar and Matriculation records are [CORRECT_ENTRY].',
      'That I request the Electoral Registration Officer (ERO) to rectify the entry in Form 8 and issue an updated EPIC Card.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Existing EPIC / Voter ID Card No.',
      wrongEntryLabel: 'Wrong Entry in Voter Card',
      correctEntryLabel: 'Correct Entry (As per Aadhaar/10th)'
    }
  },
  {
    id: 'driving_license_rc_correction',
    cat: 'Corrections & Rectifications',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CORRECTION OF NAME / DOB / ADDRESS IN DRIVING LICENSE & VEHICLE RC',
    description: 'Declaration before Regional Transport Officer (RTO) for correcting data mismatch in Smart Card DL/RC.',
    body: [
      'That I am the registered holder of Driving License / Vehicle Registration No. [REG_NO] issued by the RTO.',
      'That on the face of the smart card DL / RC, my name / DOB / father’s name was erroneously typed as [WRONG_ENTRY].',
      'That my authentic legal details as per Aadhaar Card and Sarathi/Vahan portal KYC are [CORRECT_ENTRY].',
      'That I request the RTO Authority to update the National Register and issue a reprinted corrected Smart Card.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'DL / Vehicle Registration Number',
      wrongEntryLabel: 'Wrong Entry in DL / RC Card',
      correctEntryLabel: 'Correct Details (As per Aadhaar Card)'
    }
  },
  {
    id: 'ror_land_record_correction',
    cat: 'Corrections & Rectifications',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR CORRECTION OF RECORD OF RIGHTS (RoR) / KHATA / PLOT / SPELLING BEFORE TAHASILDAR',
    description: 'Affidavit for revenue correction in Hal/Sabik Khata, plot area, or tenant spelling under Odisha Survey & Settlement Act.',
    body: [
      'That I am the lawful recorded tenant / titleholder in possession of land under Khata No. [REG_NO], Plot No. [WRONG_ENTRY].',
      'That in the published Record of Rights (RoR), the tenant’s name / father’s name was mistakenly recorded as [WRONG_ENTRY] instead of [CORRECT_ENTRY].',
      'That the possession is peaceful and undisputed on the ground and corroborated by field verification.',
      'That I pray before the Tahasildar to initiate a Miscellaneous Correction Case and rectify the RoR under applicable land revenue rules.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Khata Number & Mouza Name',
      wrongEntryLabel: 'Wrong Entry in RoR (Pattadar Name / Plot)',
      correctEntryLabel: 'Correct Authentic Entry (As per Title Deed)'
    }
  },
  {
    id: 'electricity_bill_name_correction',
    cat: 'Corrections & Rectifications',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CORRECTION OF CONSUMER NAME & TARIFF IN ELECTRICITY / WATER BILL',
    description: 'Affidavit for rectifying consumer spelling error or incorrect category in DISCOM power supply bill (TPCODL/TPSODL/TPNODL/TPWODL).',
    body: [
      'That I am the lawful owner / occupant of premises [FULL_ADDRESS] holding Electricity Consumer / CA No. [REG_NO].',
      'That in the monthly electricity bills, the consumer name has been printed incorrectly as [WRONG_ENTRY].',
      'That the correct consumer name as per Property Title Deed and Aadhaar is [CORRECT_ENTRY].',
      'That there are no pending electricity dues or vigilance penalties against the service connection.',
      'That I request the Executive Engineer / SDO (DISCOM) to rectify the consumer master database.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Consumer / CA Account Number',
      wrongEntryLabel: 'Wrong Consumer Name on Bill',
      correctEntryLabel: 'Correct Consumer Name (As per Aadhaar/Deed)'
    }
  },
  {
    id: 'caste_name_spelling_correction',
    cat: 'Corrections & Rectifications',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR CORRECTION OF SPELLING / SUB-CASTE IN CASTE CERTIFICATE',
    description: 'Declaration before Revenue Authorities for correcting spelling discrepancy in SC/ST/OBC/SEBC Certificate.',
    body: [
      'That I was issued Caste Certificate bearing Certificate No. [REG_NO] by the Revenue Authority.',
      'That in the issued certificate, my sub-caste / community name was mistakenly spelled as [WRONG_ENTRY] instead of [CORRECT_ENTRY].',
      'That my ancestral family belongs to the recognized community [CORRECT_ENTRY] as per Presidential Order and State Gazette.',
      'That I pray for issuance of a corrected Caste Certificate for educational and employment reservation benefits.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Caste Certificate Number',
      wrongEntryLabel: 'Wrong Spelling / Community in Certificate',
      correctEntryLabel: 'Correct Recognized Community Name'
    }
  },
  {
    id: 'birth_place_correction',
    cat: 'Corrections & Rectifications',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR CORRECTION OF PLACE OF BIRTH IN BIRTH CERTIFICATE (SEC 15 RBD ACT)',
    description: 'Used for correcting hospital or home delivery location in birth register under Sec 15 of RBD Act 1969.',
    body: [
      'That the birth of the child was officially recorded in the Birth Register under Registration No. [REG_NO].',
      'That in the issued Birth Certificate, the Place / Hospital of Birth was mistakenly and incorrectly recorded as [WRONG_ENTRY] due to a reporting oversight.',
      'That the actual and authentic delivery of the child took place at [CORRECT_ENTRY] on [DOB_DATE].',
      'That the authentic place of birth is duly corroborated by hospital discharge records, maternity card, and official medical records.',
      'That I request the Registrar of Births and Deaths to rectify the place of birth in the register and issue a corrected Birth Certificate under Section 15 of the Registration of Births and Deaths Act, 1969.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Reg. No. / Certificate No.',
      wrongEntryLabel: 'Wrong Place in Certificate',
      correctEntryLabel: 'Correct Place of Birth (Actual Hospital / Residence)'
    }
  },
  {
    id: 'birth_name_correction',
    cat: 'Corrections & Rectifications',
    authType: 'registrar_birth',
    title: "AFFIDAVIT FOR CORRECTION OF CHILD'S NAME IN BIRTH CERTIFICATE",
    description: 'Rectification of spelling error or incomplete child name in birth register.',
    body: [
      'That the birth of my child was registered under Registration No. [REG_NO] with the Registrar of Births and Deaths.',
      "That in the issued Birth Certificate, the child's name was erroneously entered as [WRONG_ENTRY] due to a typographical clerical oversight.",
      'That the authentic and correct legal name of the child as recorded in school admissions and official records is [CORRECT_ENTRY].',
      'That [WRONG_ENTRY] and [CORRECT_ENTRY] refer to one and the same living person, namely my child.',
      'That I request the competent Registrar of Births and Deaths to rectify the name in the register under Section 15 of the RBD Act, 1969.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Reg. No. / Certificate No.',
      wrongEntryLabel: "Wrong Child Name in Certificate",
      correctEntryLabel: "Correct Legal Name of Child"
    }
  },
  {
    id: 'birth_parent_name_correction',
    cat: 'Corrections & Rectifications',
    authType: 'registrar_birth',
    title: "AFFIDAVIT FOR CORRECTION OF FATHER'S / MOTHER'S NAME IN BIRTH CERTIFICATE",
    description: 'Correction of spelling mistakes or surname in parents name on birth certificate.',
    body: [
      'That Birth Certificate bearing Registration No. [REG_NO] was issued in respect of the child born on [DOB_DATE].',
      "That in the birth register, the Father's / Mother's name was mistakenly recorded as [WRONG_ENTRY] instead of [CORRECT_ENTRY].",
      'That the correct parental name as per official Government Photo Identity documents (Aadhaar / Voter ID / PAN) is [CORRECT_ENTRY].',
      'That this affidavit is executed for formal rectification in the birth register and issuance of an amended birth certificate.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Reg. No. / Certificate No.',
      wrongEntryLabel: "Wrong Parent's Name in Certificate",
      correctEntryLabel: "Correct Parent's Name (As per Aadhaar/Docs)"
    }
  },
  {
    id: 'birth_dob_date_correction',
    cat: 'Corrections & Rectifications',
    authType: 'magistrate',
    title: 'AFFIDAVIT FOR CORRECTION OF DATE OF BIRTH (DOB) IN BIRTH REGISTER',
    description: 'Executive Magistrate order affidavit for correcting wrong date of birth in civil records.',
    body: [
      'That the birth was recorded in the official Birth Register with Registration No. [REG_NO].',
      'That the exact Date of Birth was mistakenly entered as [WRONG_ENTRY] due to an inadvertent reporting error.',
      'That the actual and authentic Date of Birth supported by hospital discharge summary and medical records is [CORRECT_ENTRY].',
      "That the deponent has never claimed any undue benefit or advantage on the basis of the incorrect date of birth.",
      "That this affidavit is executed before the Hon'ble Executive Magistrate / Registrar for judicial correction in the register."
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Reg. No. / Certificate No.',
      wrongEntryLabel: 'Wrong DOB in Certificate (DD/MM/YYYY)',
      correctEntryLabel: 'Actual Authentic DOB (DD/MM/YYYY)'
    }
  },
  {
    id: 'death_date_place_correction',
    cat: 'Corrections & Rectifications',
    authType: 'registrar_birth',
    title: 'AFFIDAVIT FOR CORRECTION OF PARTICULARS IN DEATH CERTIFICATE',
    description: 'Correction of deceased name, date of death, or place of demise in death records under Sec 15 RBD Act.',
    body: [
      'That the demise of late [WRONG_ENTRY] occurred on [DOB_DATE] and was registered under Registration No. [REG_NO].',
      'That in the issued Death Certificate, the name/particulars were mistakenly recorded as [WRONG_ENTRY] instead of [CORRECT_ENTRY].',
      'That the deponent is the lawful legal heir / relative of the deceased.',
      'That medical hospital records and cremation/burial certificates corroborate the authentic details.',
      'That this affidavit is executed for formal correction under Section 15 of RBD Act, 1969.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Death Registration No.',
      wrongEntryLabel: 'Incorrect Entry in Death Certificate',
      correctEntryLabel: 'Correct Authentic Particulars'
    }
  },

  // ==========================================
  // 4. LEGAL HEIR & SUCCESSION (WARISAN)
  // ==========================================
  {
    id: 'legal_heir_tahasildar',
    cat: 'Legal Heir & Succession',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR ISSUANCE OF LEGAL HEIR CERTIFICATE BEFORE TAHASILDAR / EXECUTIVE MAGISTRATE',
    description: 'Statutory declaration of all surviving legal heirs of deceased person for Revenue / Tehsil Legal Heir Certificate (Warisan).',
    body: [
      'That I am the deponent herein and the lawful [RELATION] of Late [DECEASED_NAME], who expired on [DATE_OF_DEATH] at [PLACE_OF_DEATH].',
      'That the demise of the deceased was duly recorded and registered under Death Certificate No. [DEATH_CERT_NO] issued by the competent Registrar of Births and Deaths.',
      'That the deceased died intestate without leaving behind any Will, Testament, Deed of Gift, or disposition of property in respect of their estate.',
      'That the deceased left behind the following living legal heirs (Class-I / Class-II heirs) and NO other legal heir or claimant exists as on date:',
      '[LEGAL_HEIRS_TABLE]',
      'That apart from the above-named surviving family members, the deceased had no other son, daughter, spouse, adopted child, or legal dependent.',
      'That there is no dispute, litigation, or rival succession claim pending in any Civil Court concerning the legal heirship of the deceased.',
      'That I pray before the Hon’ble Tahasildar / Executive Magistrate to conduct field inquiry through the Revenue Inspector (RI) and issue the Legal Heir Certificate.'
    ],
    fields: {
      showCorrectionBox: false,
      regNoLabel: 'Death Certificate / Misc Case No.',
      wrongEntryLabel: 'Deceased Person Full Name',
      correctEntryLabel: 'Date & Place of Demise'
    }
  },
  {
    id: 'legal_heir_noc_mutation',
    cat: 'Legal Heir & Succession',
    authType: 'notary',
    title: 'AFFIDAVIT FOR NO OBJECTION CERTIFICATE (NOC) & LEGAL HEIR MUTATION OF PROPERTY / VEHICLE',
    description: 'Relinquishment of claim / NOC by co-heirs in favor of one legal heir for land RoR mutation or RTO ownership transfer.',
    body: [
      'That we are the surviving legal heirs of Late [DECEASED_NAME], who departed this life on [DATE_OF_DEATH].',
      'That the deceased was the recorded owner of landed property / vehicle covered under Khata / Reg No. [REG_NO].',
      'That the following are all the surviving legal heirs of the deceased:',
      '[LEGAL_HEIRS_TABLE]',
      'That we have NO OBJECTION whatsoever if the Record of Rights (RoR) / Vehicle RC is mutated and transferred in the sole name of [CORRECT_ENTRY].',
      'That we voluntarily relinquish and surrender our respective mutation claims for this administrative record update without any coercion.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Khata / Plot / Vehicle Reg No.',
      wrongEntryLabel: 'Deceased Owner Name',
      correctEntryLabel: 'Transferee Legal Heir Name (Sole Beneficiary)'
    }
  },

  // ==========================================
  // 5. IDENTITY, GAZETTE & NAME CHANGE
  // ==========================================
  {
    id: 'name_change_odisha_gazette',
    cat: 'Identity & Gazette',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CHANGE OF NAME FOR CENTRAL & ODISHA STATE GAZETTE PUBLICATION',
    description: 'Formal declaration for changing full name or surname for publication in Odisha Government Press Cuttack / Gazette.',
    body: [
      'That my original and previous name was recorded as [WRONG_ENTRY] in my past records.',
      'That I have formally renounced, relinquished, and abandoned the use of my old name [WRONG_ENTRY] and have assumed and adopted the new name [CORRECT_ENTRY] for all legal, official, banking, and social intents.',
      'That hereafter in all records, deeds, writings, and proceedings, I shall exclusively be known and addressed by my new name [CORRECT_ENTRY].',
      'That I am publishing this notice in the Odisha Gazette and regional daily newspapers as mandated by law.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Old Document Reference / ID',
      wrongEntryLabel: 'Old / Previous Name',
      correctEntryLabel: 'New Assumed Legal Name'
    }
  },
  {
    id: 'name_discrepancy_same_person',
    cat: 'Identity & Gazette',
    authType: 'notary',
    title: 'AFFIDAVIT FOR ONE AND THE SAME PERSON (NAME DISCREPANCY ACROSS DOCUMENTS)',
    description: 'Declares that multiple name variations across BSE/CHSE certificates, Aadhaar, and Voter ID refer to the identical person.',
    body: [
      'That my authentic legal name is [CORRECT_ENTRY] as recorded in my Aadhaar Card and PAN Card.',
      'That in certain documents / certificates (such as Educational Marksheets / Voter ID / Bank Passbook), my name has been written as [WRONG_ENTRY].',
      'That the names [WRONG_ENTRY] and [CORRECT_ENTRY] pertain to one and the same living person, namely the deponent herein.',
      'That there is no other person by this name and no fraudulent intention is associated with the difference in spelling.',
      'That this affidavit is executed to satisfy government authorities, banks, and academic institutions of my singular identity.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Aadhaar / ID Number',
      wrongEntryLabel: 'Spelling Variation 1 (e.g. S. K. Nayak)',
      correctEntryLabel: 'Full Legal Name (e.g. Samir Kumar Nayak)'
    }
  },
  {
    id: 'minor_name_change_parents',
    cat: 'Identity & Gazette',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CHANGE OF MINOR CHILD NAME BY PARENTS / GUARDIANS',
    description: 'Declaration by parents for updating child name in school board records and Gazette.',
    body: [
      'That we are the biological parents / legal guardians of minor child born on [DOB_DATE].',
      'That the minor child was previously known as [WRONG_ENTRY].',
      'That for better identity and cultural reasons, we have changed the minor child’s name to [CORRECT_ENTRY].',
      'That the child shall hereafter be known exclusively as [CORRECT_ENTRY] in all school, government, and civil records.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Child Birth / School Reg No.',
      wrongEntryLabel: 'Old Child Name',
      correctEntryLabel: 'New Adopted Child Name'
    }
  },

  // ==========================================
  // 6. AADHAAR, PASSPORT & IMMIGRATION
  // ==========================================
  {
    id: 'passport_minor_annexure_d',
    cat: 'Aadhaar & Passport',
    authType: 'notary',
    title: 'AFFIDAVIT FOR PASSPORT APPLICATION BY PARENTS FOR MINOR CHILD (ANNEXURE D)',
    description: 'Mandatory declaration by parents applying for passport on behalf of minor child under Passport Rules.',
    body: [
      'That we are the father and mother of minor child [WRONG_ENTRY] born on [DOB_DATE] at [CORRECT_ENTRY].',
      'That we hold Indian Passports / ID No. [REG_NO] and permanently reside at the aforesaid address.',
      'That the child is an Indian citizen by birth and has never held any foreign citizenship or travel document.',
      'That no criminal case, custody dispute, or prohibition order is pending before any court against either parent.',
      'That we hereby give our joint and unconditional consent for the issuance of an Indian Passport to our minor child.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Passport Application ARN / File No.',
      wrongEntryLabel: 'Minor Child Full Name',
      correctEntryLabel: 'Exact Place of Birth of Minor'
    }
  },
  {
    id: 'passport_lost_annexure_f',
    cat: 'Aadhaar & Passport',
    authType: 'notary',
    title: 'AFFIDAVIT FOR LOSS / DAMAGE OF INDIAN PASSPORT (ANNEXURE F)',
    description: 'Declaration explaining loss, destruction, or damage of valid passport for re-issuance.',
    body: [
      'That I was the holder of Indian Passport No. [REG_NO] issued at [WRONG_ENTRY] on [DOB_DATE].',
      'That on or about [CORRECT_ENTRY], the said passport was inadvertently lost / damaged during travel.',
      'That I immediately reported the loss to the local Police Station and obtained Police Report / GD Entry.',
      'That the lost passport has not been pledged, misused, or surrendered to any foreign embassy.',
      'That I solemnly affirm that if the lost passport is recovered in the future, I shall promptly return it to the Passport Office.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Lost Passport Number',
      wrongEntryLabel: 'Place of Issue of Lost Passport',
      correctEntryLabel: 'Date & Circumstances of Loss / Police GD No.'
    }
  },
  {
    id: 'address_proof_declaration',
    cat: 'Aadhaar & Passport',
    authType: 'notary',
    title: 'AFFIDAVIT FOR PROOF OF RESIDENCE / ADDRESS (WITHOUT BILLING PROOF)',
    description: 'Self-declaration affidavit of residential address for Aadhaar update, opening bank accounts, and civic IDs.',
    body: [
      'That I am a permanent and bona fide resident of the address: [FULL_ADDRESS].',
      'That I have been continuously and peacefully residing at the above premises for the last [WRONG_ENTRY] years.',
      'That the house/premise is owned by [CORRECT_ENTRY] / rented by me without separate utility meters.',
      'That this affidavit is executed as authentic proof of residence for updating government databases and identity cards.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Holding / House / Ward No.',
      wrongEntryLabel: 'Duration of Stay (e.g. 5 Years)',
      correctEntryLabel: 'Landlord / Head of Family Name'
    }
  },

  // ==========================================
  // 7. MARRIAGE & MATRIMONIAL
  // ==========================================
  {
    id: 'marriage_registration',
    cat: 'Marriage & Matrimonial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR MARRIAGE REGISTRATION UNDER SPECIAL / HINDU MARRIAGE ACT',
    description: 'Solemn declaration of solemnization, legal age, and non-prohibited relationship for marriage registry.',
    body: [
      'That my marriage was solemnized with [WRONG_ENTRY], son/daughter of [FATHER_NAME], on [DOB_DATE] at [CORRECT_ENTRY] according to Hindu / Religious customary rites and ceremonies.',
      'That at the time of solemnization of marriage, the groom had attained the age of 21 years and the bride had attained the age of 18 years.',
      'That neither party had a spouse living at the time of marriage, and neither party was incapable of giving valid consent.',
      'That the parties are not within the degrees of prohibited relationship unless customary law permits.',
      'That this affidavit is presented before the Marriage Officer / Registrar for lawful registration of marriage.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Marriage Invitation / Receipt No.',
      wrongEntryLabel: "Spouse Full Name",
      correctEntryLabel: "Place of Marriage Solemnization"
    }
  },
  {
    id: 'wife_name_change_post_marriage',
    cat: 'Marriage & Matrimonial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR CHANGE OF NAME & SURNAME OF WIFE AFTER MARRIAGE',
    description: 'Declaration by married woman adopting husband surname for Aadhaar, PAN, and Passport update.',
    body: [
      'That I was married to [FATHER_NAME] on [DOB_DATE] at [CORRECT_ENTRY].',
      'That my maiden / pre-marriage name was [WRONG_ENTRY].',
      'That after marriage, I have voluntarily adopted and assumed the name and surname [NAME] for all legal, banking, and official intents.',
      'That [WRONG_ENTRY] and [NAME] are one and the same living person, namely the deponent.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Marriage Certificate / Aadhaar No.',
      wrongEntryLabel: 'Maiden Name (Before Marriage)',
      correctEntryLabel: 'Place of Marriage'
    }
  },

  // ==========================================
  // 8. RATION CARD & CIVIL SUPPLIES
  // ==========================================
  {
    id: 'ration_card_surrender_deletion',
    cat: 'Ration Card & Civil Supplies',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR SURRENDER / DELETION OF NAME FROM FAMILY RATION CARD (RCMS ODISHA)',
    description: 'Declaration for removing name of married daughter / migrated member from family ration card.',
    body: [
      'That my name was previously enrolled in Family Ration Card No. [REG_NO] under Head of Family [WRONG_ENTRY].',
      'That on [DOB_DATE], I was married to [FATHER_NAME] / permanently migrated to [CORRECT_ENTRY].',
      'That I have not drawn any food grains or PDS commodities under the previous ration card since relocation.',
      'That I request the Civil Supplies Officer / Block Supply Officer (BSO) to delete my name and issue a Surrender / Deletion Certificate.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Old Ration Card Number (Ration Card ID)',
      wrongEntryLabel: 'Old Head of Family Name',
      correctEntryLabel: 'New Address / In-Laws Village Name'
    }
  },
  {
    id: 'ration_card_new_member_addition',
    cat: 'Ration Card & Civil Supplies',
    authType: 'tahasildar',
    title: 'AFFIDAVIT FOR ADDITION OF NEW MEMBER / SPOUSE IN RATION CARD (NFSA / SFSA ODISHA)',
    description: 'Declaration for adding newborn child or newly married daughter-in-law to family ration card.',
    body: [
      'That I am the Head of Family holding Ration Card No. [REG_NO].',
      'That [WRONG_ENTRY] is my lawful [CORRECT_ENTRY] who has joined my household permanently.',
      'That the name of the said person has been formally deleted from their prior family ration card and is not enrolled in any other ration card across India.',
      'That I request the competent Food & Civil Supplies Authority to include the new member in our active Ration Card.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Ration Card Number',
      wrongEntryLabel: 'New Member Full Name',
      correctEntryLabel: 'Relationship (e.g. Wife / Son / Daughter)'
    }
  },

  // ==========================================
  // 9. EDUCATIONAL & ADMISSIONS
  // ==========================================
  {
    id: 'gap_year_education',
    cat: 'Educational & Admissions',
    authType: 'notary',
    title: 'AFFIDAVIT FOR GAP IN EDUCATION / GAP YEAR CERTIFICATE',
    description: 'Statutory declaration explaining break in academic study for College/University admission (CHSE/Plus 3/OJEE/NEET).',
    body: [
      'That I passed the [WRONG_ENTRY] Examination from [CORRECT_ENTRY] under Roll No. [REG_NO] in the academic year [DOB_DATE].',
      'That during the gap period from [DOB_DATE] to the present date, I did not take admission in any other regular educational institution.',
      'That during this intervening gap period, I was preparing for competitive entrance examinations / was engaged in family care.',
      'That during this gap period, I was never involved in any unlawful, anti-social, or criminal activities, nor is any criminal case pending against me.',
      'That this affidavit is executed for taking admission into the current academic session.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Previous Exam Roll / Reg No.',
      wrongEntryLabel: 'Previous Qualifying Exam (e.g. +2 Science)',
      correctEntryLabel: 'Previous College / School Name'
    }
  },
  {
    id: 'anti_ragging_student',
    cat: 'Educational & Admissions',
    authType: 'deponent_only',
    title: 'ANTI-RAGGING UNDERTAKING & AFFIDAVIT BY STUDENT (UGC / AICTE REGULATIONS)',
    description: 'Mandatory anti-ragging affidavit as per Supreme Court directions and UGC regulations.',
    body: [
      'That I have been admitted to [CORRECT_ENTRY] in the course [WRONG_ENTRY] bearing Application / Enrolment No. [REG_NO].',
      'That I have received and carefully read the UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions.',
      'That I solemnly affirm that I will not indulge in, abet, or propagate any act of ragging in any form within or outside the campus.',
      'That if found guilty of ragging, I shall be liable for punishment under law, including rustication and criminal prosecution.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Admission / Roll / Rank No.',
      wrongEntryLabel: 'Course / Branch Name (e.g. B.Tech / B.Sc)',
      correctEntryLabel: 'College / University Name'
    }
  },

  // ==========================================
  // 10. TRANSPORT & RTO
  // ==========================================
  {
    id: 'vehicle_sale_transfer_noc',
    cat: 'Transport & RTO',
    authType: 'notary',
    title: 'AFFIDAVIT FOR VEHICLE SALE, OWNERSHIP TRANSFER & DELIVERY OF POSSESSION (RTO)',
    description: 'Seller & buyer declaration for transfer of ownership, delivery, and traffic penalty liability (Form 29/30).',
    body: [
      'That I am the recorded registered owner of the motor vehicle bearing Registration No. [REG_NO], Engine No. [WRONG_ENTRY], Chassis No. [CORRECT_ENTRY].',
      'That on this day [DOB_DATE], I have sold, delivered, and handed over the physical possession of the said vehicle along with all original documents to [NAME].',
      'That from this moment of delivery, the transferee/buyer is solely responsible for all road taxes, traffic violations, accidents, challans, and third-party liabilities.',
      'That I have no objection to the RTO transferring the Registration Certificate into the name of the purchaser.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Vehicle Registration No. (e.g. OD-02-AB-1234)',
      wrongEntryLabel: 'Engine Number',
      correctEntryLabel: 'Chassis Number'
    }
  },
  {
    id: 'lost_rc_driving_license',
    cat: 'Transport & RTO',
    authType: 'notary',
    title: 'AFFIDAVIT FOR LOSS OF ORIGINAL DRIVING LICENSE / VEHICLE RC (DUPLICATE ISSUE)',
    description: 'Declaration of lost/misplaced smart card Driving License or RC for RTO duplicate issuance.',
    body: [
      'That I am the bona fide holder / owner of Driving License / Vehicle Registration No. [REG_NO] issued by RTO [CORRECT_ENTRY].',
      'That on or about [DOB_DATE], the original smart card was accidentally lost / misplaced at [WRONG_ENTRY].',
      'That I have made diligent search but could not trace the same, and reported the loss to local Police.',
      'That the said document has not been impounded, seized, or suspended by any Court, Police, or RTO authority.',
      'That I pray for the issuance of a duplicate Smart Card Driving License / RC.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'DL / Vehicle Registration Number',
      wrongEntryLabel: 'Place & Circumstances of Loss',
      correctEntryLabel: 'RTO Office Name (e.g. RTO Gajapati / Bhubaneswar)'
    }
  },

  // ==========================================
  // 11. COURT, POLICE & JUDICIAL
  // ==========================================
  {
    id: 'police_lost_document_gd',
    cat: 'Court, Police & Judicial',
    authType: 'notary',
    title: 'AFFIDAVIT FOR LOSS OF ORIGINAL CERTIFICATES / MARKSHEETS (POLICE GD REPORT)',
    description: 'Declaration explaining loss of original High School Certificate, Land Patta, or ID cards for Police and duplicate reissue.',
    body: [
      'That I am the absolute bona fide owner of original educational certificates / title deeds bearing Reference No. [REG_NO].',
      'That the said original documents were inadvertently lost / stolen / destroyed on [DOB_DATE] while traveling at [WRONG_ENTRY].',
      'That I have filed a Lost Article Report / Station Diary Entry with Police Station [CORRECT_ENTRY].',
      'That the lost documents have not been misused, mortgaged, pledged, or deposited as surety with any bank or institution.',
      'That this affidavit is executed for obtaining duplicate certified copies from the competent issuing authority.'
    ],
    fields: {
      showCorrectionBox: true,
      regNoLabel: 'Lost Document Serial / Roll No.',
      wrongEntryLabel: 'Details & Description of Lost Documents',
      correctEntryLabel: 'Police Station Name & GD Entry No.'
    }
  },
  {
    id: 'general_affidavit',
    cat: 'General & Character',
    authType: 'notary',
    title: 'GENERAL SOLEMN AFFIDAVIT (UNIVERSAL FORMAT)',
    description: 'All-purpose legal declaration format for general civil, official, and administrative purposes.',
    body: [
      'That I am a permanent and law-abiding citizen of India, residing at the address stated above.',
      'That I am well conversant with the facts stated herein and competent to swear this affidavit.',
      'That the statements made in this affidavit are true to the best of my knowledge, information, and personal belief.',
      'That no material fact has been concealed, suppressed, or misrepresented herein.'
    ],
    fields: {
      showCorrectionBox: false
    }
  }
];
