/**
 * Company classification codes: characters 13-15 of a CIN.
 * `isPrivate` is true/false where the code itself settles it, null where it
 * does not (government companies can be either public or private).
 */
const type = (label, isPrivate) => Object.freeze({ label, isPrivate });

export const COMPANY_TYPES = Object.freeze({
  PLC: type('Public Limited Company', false),
  PTC: type('Private Limited Company', true),
  OPC: type('One Person Company', true),
  GOI: type('Government Company, Central Government', null),
  SGC: type('Government Company, State Government', null),
  NPL: type('Not-for-Profit Company, Section 8 or former Section 25', null),
  FTC: type('Private Company, subsidiary of a foreign company', true),
  FLC: type('Public Company, subsidiary of a foreign company', false),
  GAP: type('Public Company, guarantee or association', false),
  GAT: type('Private Company, guarantee or association', true),
  ULL: type('Public Unlimited Company', false),
  ULT: type('Private Unlimited Company', true),
});
