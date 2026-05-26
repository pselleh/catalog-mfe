import React from 'react';
import { formatDate } from '../../utils/formatDate';

/**
 * @param {{ rows: import('../../types/transcript').TranscriptRow[] }} props
 */
export default function TranscriptTable({ rows }) {
  if (!rows.length) {
    return <p className="cba-catalog-page__empty">No transcript records found.</p>;
  }

  return (
    <div className="cba-catalog-page__transcript-table-wrap">
      <table className="cba-catalog-page__transcript-table">
        <thead>
          <tr>
            <th scope="col">Course</th>
            <th scope="col">Completion</th>
            <th scope="col">Grade</th>
            <th scope="col">Certificate</th>
            <th scope="col">CEU</th>
            <th scope="col">PDU</th>
            <th scope="col">Accrediting body</th>
            <th scope="col">Transcript note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.courseKey}>
              <td>{row.courseTitle}</td>
              <td>{formatDate(row.completionDate)}</td>
              <td>{row.grade || '—'}</td>
              <td>{row.certificateStatus || '—'}</td>
              <td>{row.ceuAwarded ?? '—'}</td>
              <td>{row.pduAwarded ?? '—'}</td>
              <td>{row.accreditingBody || '—'}</td>
              <td>{row.transcriptDisplayText || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
