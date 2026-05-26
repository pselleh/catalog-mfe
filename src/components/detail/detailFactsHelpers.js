import { formatDate } from '../../utils/formatDate';

/**
 * @param {object|undefined|null} credit
 * @returns {{ label: string, value: string }[]}
 */
export function buildCreditQuickFacts(credit) {
  if (!credit) {
    return [];
  }
  const rows = [];
  if (credit.ceu != null) {
    rows.push({ label: credit.ceuLabel || 'CEU', value: String(credit.ceu) });
  }
  if (credit.pdu != null) {
    rows.push({ label: credit.pduLabel || 'PDU', value: String(credit.pdu) });
  }
  return rows;
}

/**
 * @param {{
 *   start?: string,
 *   end?: string,
 *   enrollmentStart?: string,
 *   enrollmentEnd?: string,
 *   effort?: string,
 * }} schedule
 * @returns {{ label: string, value: string }[]}
 */
export function buildScheduleQuickFacts(schedule = {}) {
  const rows = [];
  const { start, end, enrollmentStart, enrollmentEnd, effort } = schedule;
  if (start) {
    rows.push({ label: 'Course starts', value: formatDate(start) });
  }
  if (end) {
    rows.push({ label: 'Course ends', value: formatDate(end) });
  }
  if (enrollmentStart) {
    rows.push({ label: 'Enrollment opens', value: formatDate(enrollmentStart) });
  }
  if (enrollmentEnd) {
    rows.push({ label: 'Enrollment closes', value: formatDate(enrollmentEnd) });
  }
  if (effort) {
    rows.push({ label: 'Weekly effort', value: effort });
  }
  return rows;
}

/**
 * @param {object|undefined|null} credit
 * @param {{ label: string, value: string }[]} scheduleRows
 * @returns {{ label: string, value: string }[]}
 */
export function buildSidebarQuickFacts(credit, scheduleRows = []) {
  return [...buildCreditQuickFacts(credit), ...scheduleRows];
}
