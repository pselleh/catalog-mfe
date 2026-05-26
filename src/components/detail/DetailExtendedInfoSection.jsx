import React from 'react';
import DetailSpecTable from './DetailSpecTable';

/**
 * @param {Parameters<typeof DetailExtendedInfoSection>[0]} props
 * @returns {boolean}
 */
export function hasDetailExtendedInfo({
  credit,
  language,
  transcriptLanguage,
  topics,
  prerequisites,
  references,
}) {
  return Boolean(
    credit?.accreditingBody ||
      credit?.transcriptDisplayText ||
      language ||
      transcriptLanguage ||
      (topics?.length || 0) > 0 ||
      (prerequisites?.length || 0) > 0 ||
      (references?.length || 0) > 0,
  );
}

/**
 * @param {{ label: string, value: React.ReactNode }} row
 */
function SpecTableRow({ label, value }) {
  return (
    <tr className="cba-catalog-page__detail-spec-row">
      <th scope="row" className="cba-catalog-page__detail-spec-label">
        {label}
      </th>
      <td className="cba-catalog-page__detail-spec-value">{value}</td>
    </tr>
  );
}

/**
 * Secondary metadata in the main column, below the description body.
 * @param {{
 *   credit?: object,
 *   language?: string,
 *   transcriptLanguage?: string,
 *   topics?: string[],
 *   prerequisites?: string[],
 *   references?: object[],
 *   tableCaption?: string,
 * }} props
 */
export default function DetailExtendedInfoSection({
  credit,
  language,
  transcriptLanguage,
  topics,
  prerequisites,
  references,
  tableCaption = 'Course details',
}) {
  if (
    !hasDetailExtendedInfo({
      credit,
      language,
      transcriptLanguage,
      topics,
      prerequisites,
      references,
    })
  ) {
    return null;
  }

  const rows = [];

  if (credit?.accreditingBody) {
    rows.push({ label: 'Accrediting body', value: credit.accreditingBody });
  }
  if (credit?.transcriptDisplayText) {
    rows.push({ label: 'Transcript note', value: credit.transcriptDisplayText });
  }
  if (language) {
    rows.push({ label: 'Language', value: language });
  }
  if (transcriptLanguage) {
    rows.push({ label: 'Transcript language', value: transcriptLanguage });
  }
  if ((topics?.length || 0) > 0) {
    rows.push({
      label: 'Topics',
      value: (
        <ul className="cba-catalog-page__detail-spec-inline-list">
          {topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ),
    });
  }
  if ((prerequisites?.length || 0) > 0) {
    rows.push({
      label: 'Prerequisites',
      value: prerequisites.join(', '),
    });
  }
  if ((references?.length || 0) > 0) {
    rows.push({
      label: 'References',
      value: (
        <ul className="cba-catalog-page__detail-spec-links">
          {references.map((ref) => (
            <li key={ref.url || ref.label}>
              {ref.url ? (
                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                  {ref.label || ref.url}
                </a>
              ) : (
                ref.label
              )}
            </li>
          ))}
        </ul>
      ),
    });
  }

  return (
    <div className="cba-catalog-page__detail-extended">
      {rows.length > 0 && (
        <DetailSpecTable caption={tableCaption}>
          <tbody>
            {rows.map((row) => (
              <SpecTableRow key={row.label} label={row.label} value={row.value} />
            ))}
          </tbody>
        </DetailSpecTable>
      )}
    </div>
  );
}
