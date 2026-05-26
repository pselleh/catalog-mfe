import React from 'react';
import { getAppsOrigin, getLmsOrigin } from '../utils/lmsOrigin';
import { LOGO_URL } from '../utils/themeAssets';

export default function Footer() {
  const lms = getLmsOrigin();
  const appsOrigin = getAppsOrigin();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={LOGO_URL} alt="Center for Business Acceleration" />
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <ul className="footer__nav-list">
              <li><a href={`${lms}/about`}>About</a></li>
              <li><a href={`${appsOrigin}/catalog`}>Catalog</a></li>
              <li><a href={`${appsOrigin}/programs/`}>Our Programs</a></li>
              <li><a href={`${lms}/credentialing`}>Credentialing</a></li>
              <li><a href={`${lms}/contact`}>Contact Us</a></li>
            </ul>
          </nav>
        </div>

        <hr className="footer__rule" />

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Center for Business Acceleration. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href={`${lms}/privacy`}>Privacy</a>
            <a href={`${lms}/tos`}>Terms</a>
            <a href={`${lms}/cookies`}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
