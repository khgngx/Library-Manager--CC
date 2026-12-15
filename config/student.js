// Single source of truth for the per-student rules (code prefix, VAT).
const STUDENT_ID = (process.env.STUDENT_ID || '23IT121').trim();
const STUDENT_NAME = (process.env.STUDENT_NAME || 'Nguyễn Văn Khang').trim();

const CODE_PREFIX = STUDENT_ID.slice(-3); // last 3 digits -> "121"
if (!/^\d{3}$/.test(CODE_PREFIX)) {
  throw new Error(`STUDENT_ID must end with 3 digits, got "${STUDENT_ID}"`);
}
const VAT = Number(CODE_PREFIX.slice(-1)) + 4; // (last digit + 4)%

module.exports = { STUDENT_ID, STUDENT_NAME, CODE_PREFIX, VAT };
