import { useEffect, useState } from 'react';
import { fetchProgramDetail } from '../api/catalogApi';

/** @param {string|undefined} programUuid */
export function useProgramDetail(programUuid) {
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!programUuid) {
      setLoading(false);
      setProgram(null);
      return undefined;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchProgramDetail(programUuid)
      .then((item) => {
        if (!cancelled) {
          setProgram(item);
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
  }, [programUuid]);

  return { program, loading, error };
}
