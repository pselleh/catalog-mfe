import React from 'react';
import DetailSection from './DetailSection';
import DetailSpecTable from './DetailSpecTable';

/**
 * @param {{ syllabus?: { title?: string, items?: string[] }[] }} props
 */
export default function SyllabusSection({ syllabus }) {
  if (!syllabus?.length) {
    return null;
  }

  return (
    <DetailSection title="Syllabus" plain>
      <DetailSpecTable
        caption="Weekly syllabus"
        className="cba-catalog-page__detail-syllabus-table-wrap"
      >
        <thead>
          <tr>
            <th scope="col">Module</th>
            <th scope="col">Topics</th>
          </tr>
        </thead>
        <tbody>
          {syllabus.map((block) => (
            <tr key={block.title || block.items?.[0]} className="cba-catalog-page__detail-spec-row">
              <th scope="row" className="cba-catalog-page__detail-spec-label">
                {block.title || '—'}
              </th>
              <td className="cba-catalog-page__detail-spec-value">
                {block.items?.length > 0 ? (
                  <ul className="cba-catalog-page__detail-syllabus-items">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </DetailSpecTable>
    </DetailSection>
  );
}
