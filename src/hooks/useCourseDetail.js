import { useEffect, useState } from 'react';
import { fetchCourseDetail } from '../api/catalogApi';

/** @param {string|undefined} courseKey */
export function useCourseDetail(courseKey) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!courseKey) {
      setLoading(false);
      setCourse(null);
      return undefined;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchCourseDetail(courseKey)
      .then((item) => {
        if (!cancelled) {
          setCourse(item);
        }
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
  }, [courseKey]);

  return { course, loading, error };
}
