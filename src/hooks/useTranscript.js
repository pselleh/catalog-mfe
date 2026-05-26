import { useEffect, useState } from 'react';
import { fetchTranscript } from '../api/transcriptApi';

export function useTranscript() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchTranscript()
      .then((data) => {
        if (!cancelled) {
          setRows(data);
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
  }, []);

  return { rows, loading, error };
}
