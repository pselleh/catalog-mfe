import { apiUrl } from '../utils/apiBase';

/** @typedef {import('../types/transcript').TranscriptRow} TranscriptRow */

const MOCK_TRANSCRIPT = [
  {
    courseKey: 'erm-foundations',
    courseTitle: 'Enterprise Risk Management Foundations',
    completionDate: '2026-01-15',
    grade: 'Pass',
    certificateStatus: 'Issued',
    ceuAwarded: 1.5,
    pduAwarded: 12,
    accreditingBody: 'PMI-aligned continuing education',
    transcriptDisplayText: 'Awarded 1.5 CEU and 12 PDU upon successful completion',
  },
  {
    courseKey: 'business-continuity',
    courseTitle: 'Business Continuity Planning',
    completionDate: '2025-11-02',
    grade: 'Pass',
    certificateStatus: 'Issued',
    ceuAwarded: 1,
    pduAwarded: 8,
    accreditingBody: 'CBA Continuing Education',
    transcriptDisplayText: 'Awarded 1 CEU and 8 PDU upon successful completion',
  },
];

/** @param {object} row */
function mapTranscriptRow(row) {
  return {
    courseKey: row.courseKey || row.course_key,
    courseTitle: row.courseTitle || row.course_title,
    completionDate: row.completionDate || row.completion_date,
    grade: row.grade,
    certificateStatus: row.certificateStatus || row.certificate_status,
    ceuAwarded: row.ceuAwarded ?? row.ceu_awarded ?? null,
    pduAwarded: row.pduAwarded ?? row.pdu_awarded ?? null,
    accreditingBody: row.accreditingBody || row.accrediting_body,
    transcriptDisplayText: row.transcriptDisplayText || row.transcript_display_text,
  };
}

async function requestJson(url) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}) for ${url}`);
  }
  return res.json();
}

function useMockTranscript() {
  return process.env.REACT_APP_USE_MOCK_CATALOG !== 'false';
}

/** @returns {Promise<TranscriptRow[]>} */
export async function fetchTranscript() {
  if (useMockTranscript()) {
    return MOCK_TRANSCRIPT.map(mapTranscriptRow);
  }
  try {
    const data = await requestJson(apiUrl('/records/me/transcript/'));
    const rows = Array.isArray(data) ? data : data.results || [];
    if (rows.length === 0) {
      return MOCK_TRANSCRIPT.map(mapTranscriptRow);
    }
    return rows.map(mapTranscriptRow);
  } catch (_err) {
    return MOCK_TRANSCRIPT.map(mapTranscriptRow);
  }
}

export function getTranscriptCsvUrl() {
  return apiUrl('/records/me/transcript.csv');
}

export function getTranscriptPdfUrl() {
  return apiUrl('/records/me/transcript.pdf');
}
