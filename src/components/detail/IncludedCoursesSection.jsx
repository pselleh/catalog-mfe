import React from 'react';
import { Link } from 'react-router-dom';
import DetailSection from './DetailSection';

/**
 * @param {{ courses?: { key: string, title: string, imageUrl?: string }[] }} props
 */
export default function IncludedCoursesSection({ courses }) {
  if (!courses?.length) {
    return null;
  }
  return (
    <DetailSection title="Included courses" plain>
      <ul className="cba-catalog-page__included-courses">
        {courses.map((c) => (
          <li key={c.key} className="cba-catalog-page__included-course">
            <Link to={`/courses/${encodeURIComponent(c.key)}`} className="cba-catalog-page__included-course-link">
              <span className="cba-catalog-page__included-course-title">{c.title}</span>
              <span className="cba-catalog-page__included-course-cta" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
