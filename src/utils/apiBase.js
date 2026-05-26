/**
 * API base URL prefix (no trailing slash).
 * @returns {string}
 */
export function getApiBaseUrl() {
  const base = process.env.REACT_APP_API_BASE_URL || '/api';
  return base.replace(/\/$/, '');
}

/**
 * @param {string} path
 * @returns {string}
 */
export function apiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  if (base === '/api' && normalized.startsWith('/api/')) {
    return normalized;
  }
  return `${base}${normalized.replace(/^\/api/, '')}`;
}
