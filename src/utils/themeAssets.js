import logoSvg from '../assets/images/logo.svg';

/** Webpack-resolved URLs (correct publicPath on every route). */
const BUNDLED_IMAGES = {
  'logo.svg': logoSvg,
};

function normalizePublicPath(publicPath = '/') {
  let path = publicPath || '/';
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }
  if (!path.endsWith('/')) {
    path = `${path}/`;
  }
  return path;
}

/**
 * Theme images shipped with this MFE (public/images → dev server / dist).
 * Uses absolute origin + PUBLIC_PATH so URLs work on /catalog, /courses/:id, etc.
 */
export function getThemeImageUrl(filename) {
  if (BUNDLED_IMAGES[filename]) {
    return BUNDLED_IMAGES[filename];
  }

  const publicPath = normalizePublicPath(process.env.PUBLIC_PATH);
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${publicPath}images/${filename}`;
  }
  return `${publicPath}images/${filename}`;
}

export const LOGO_URL = logoSvg;
