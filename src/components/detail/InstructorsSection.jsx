import React from 'react';
import DetailSection from './DetailSection';

/**
 * @param {{ instructors?: { name: string, bio?: string, imageUrl?: string }[], title?: string }} props
 */
export default function InstructorsSection({ instructors, title = 'Instructors' }) {
  if (!instructors?.length) {
    return null;
  }

  return (
    <DetailSection title={title} plain className="cba-catalog-page__detail-instructors-section">
      <ul className="cba-catalog-page__detail-instructor-list">
        {instructors.map((person) => (
          <li key={person.name} className="cba-catalog-page__detail-instructor">
            {person.imageUrl ? (
              <img src={person.imageUrl} alt="" className="cba-catalog-page__instructor-photo" />
            ) : (
              <div className="cba-catalog-page__instructor-avatar" aria-hidden="true">
                {person.name.charAt(0)}
              </div>
            )}
            <div className="cba-catalog-page__detail-instructor-copy">
              <p className="cba-catalog-page__instructor-name">{person.name}</p>
              {person.bio && <p className="cba-catalog-page__detail-text">{person.bio}</p>}
            </div>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
