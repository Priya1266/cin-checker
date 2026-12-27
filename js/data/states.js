/**
 * Codes that appear in characters 7-8 of a CIN.
 *
 * Strictly these identify the Registrar of Companies (RoC) that issued the CIN,
 * which is why Pune (PN) and Coimbatore (TZ) have their own codes.
 *
 * evidence:
 *   'observed'  - a sample CIN was found in a public listing/document checked
 *   'secondary' - taken from secondary reference lists; no sample CIN was checked
 * 'observed' does NOT mean MCA has officially published or endorsed the mapping.
 * See the README for source limitations and the distinction between office
 * announcements and evidence for individual CIN code mappings.
 */
const observed = (name, roc) => ({ name, roc, evidence: 'observed' });
const secondary = (name, roc) => ({ name, roc, evidence: 'secondary' });

export const STATE_CODES = Object.freeze({
  AN: secondary('Andaman and Nicobar Islands'),
  AP: secondary('Andhra Pradesh'),
  AR: secondary('Arunachal Pradesh'),
  AS: secondary('Assam'),
  BR: secondary('Bihar'),
  CH: observed('Chandigarh'),
  CT: secondary('Chhattisgarh'),
  DD: secondary('Daman and Diu'),
  DL: observed('Delhi'),
  DN: secondary('Dadra and Nagar Haveli'),
  GA: secondary('Goa'),
  GJ: observed('Gujarat'),
  HP: secondary('Himachal Pradesh'),
  HR: secondary('Haryana'),
  JH: secondary('Jharkhand'),
  JK: secondary('Jammu and Kashmir'),
  KA: observed('Karnataka'),
  KL: observed('Kerala'),
  LD: secondary('Lakshadweep'),
  LH: secondary('Ladakh'),
  MH: observed('Maharashtra'),
  ML: secondary('Meghalaya'),
  MN: secondary('Manipur'),
  MP: secondary('Madhya Pradesh'),
  MZ: secondary('Mizoram'),
  NL: secondary('Nagaland'),
  OD: observed('Odisha'),
  OR: secondary('Odisha'), // older code
  PB: secondary('Punjab'),
  PN: observed('Maharashtra', 'RoC Pune'),
  PY: secondary('Puducherry'),
  RJ: observed('Rajasthan'),
  SK: secondary('Sikkim'),
  TG: observed('Telangana'), // older code
  TN: observed('Tamil Nadu'),
  TR: secondary('Tripura'),
  TS: secondary('Telangana'),
  TZ: observed('Tamil Nadu', 'RoC Coimbatore'),
  UP: observed('Uttar Pradesh'),
  UR: secondary('Uttarakhand'), // older code
  UT: observed('Uttarakhand'),
  WB: observed('West Bengal'),
  // Registrar offices that started on 16 February 2026
  DC: observed('Delhi', 'RoC Delhi-II'),
  MR: observed('Maharashtra', 'RoC Mumbai-II'),
  ME: secondary('Maharashtra', 'RoC Nagpur'),
  UW: secondary('Uttar Pradesh', 'RoC Uttar Pradesh-II'),
  WR: secondary('West Bengal', 'RoC Kolkata-II'),
});

export const NEW_ROC_CODES = Object.freeze(['DC', 'MR', 'ME', 'UW', 'WR']);
export const NEW_ROC_START_YEAR = 2026;

/** Common abbreviations people type that are not used in CINs. */
export const STATE_CODE_HINTS = Object.freeze({
  CG: 'CT (Chhattisgarh)',
  UK: 'UT or UR (Uttarakhand)',
  UA: 'UT or UR (Uttarakhand)',
  LA: 'LH (Ladakh)',
  OL: 'OD or OR (Odisha)',
  TL: 'TS or TG (Telangana)',
});
