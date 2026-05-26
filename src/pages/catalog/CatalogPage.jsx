import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EntityCard from '../../catalog/EntityCard';
import { courseToEntityCard, programToEntityCard } from '../../catalog/catalogEntityHelpers';
import { fetchCatalogCourses, fetchCatalogPrograms } from '../../api/catalogApi';

const FEATURED_COUNT = 3;

export default function CatalogPage() {
  const [courses, setCourses] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([fetchCatalogCourses(1, FEATURED_COUNT), fetchCatalogPrograms(1, FEATURED_COUNT)])
      .then(([coursesRes, programsRes]) => {
        if (cancelled) {
          return;
        }
        setCourses((coursesRes.results || []).map(courseToEntityCard));
        setPrograms((programsRes.results || []).map(programToEntityCard));
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <main className="cba-catalog-page">
        <p className="cba-catalog-page__empty" role="alert">
          Could not load catalog. Retry later.
        </p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="cba-catalog-page">
        <p className="cba-catalog-page__empty">Loading catalog...</p>
      </main>
    );
  }

  return (
    <main className="cba-catalog-page">
      <section className="cba-catalog-page__hero">
        <h1 className="cba-catalog-page__title">Catalog</h1>
        <p className="cba-catalog-page__lead">
          Explore our latest courses and certification programs. Start here, then go deeper into each
          collection.
        </p>
      </section>

      <section className="cba-catalog-page__section">
        <div className="cba-catalog-page__section-head">
          <h2 className="cba-catalog-page__section-title">Featured Courses</h2>
          <Link className="cba-catalog-page__section-link" to="/courses">
            View all courses →
          </Link>
        </div>
        <div className="cba-catalog-page__grid">
          {courses.map((item) => (
            <EntityCard
              key={item.id}
              badge={item.badge}
              title={item.title}
              description={item.description}
              meta={item.meta || []}
              priceLabel={item.priceLabel}
              imageUrl={item.imageUrl}
              detailTo={`/courses/${encodeURIComponent(item.id)}`}
              detailLabel="View course"
            />
          ))}
        </div>
      </section>

      <section className="cba-catalog-page__section">
        <div className="cba-catalog-page__section-head">
          <h2 className="cba-catalog-page__section-title">Certification Programs</h2>
          <Link className="cba-catalog-page__section-link" to="/programs">
            View all programs →
          </Link>
        </div>
        <div className="cba-catalog-page__grid">
          {programs.map((item) => (
            <EntityCard
              key={item.id}
              badge={item.badge}
              title={item.title}
              description={item.description}
              meta={item.meta || []}
              priceLabel={item.priceLabel}
              imageUrl={item.imageUrl}
              detailTo={`/programs/${encodeURIComponent(item.id)}`}
              detailLabel="View program"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
