import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { hotelBrandAssets, hotelInfo } from '../data/hotelData';

const LANGUAGES = [
  { code: 'EN', label: 'ENGLISH', flag: '🇬🇧' },
  { code: 'TL', label: 'FILIPINO', flag: '🇵🇭' },
  { code: 'JA', label: '日本語', flag: '🇯🇵' },
  { code: 'KO', label: '한국어', flag: '🇰🇷' },
  { code: 'ZH', label: '中文', flag: '🇨🇳' }
];

function Navbar() {
  const { pathname } = useLocation();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = window.innerHeight * 0.72;
      setScrolledPastHero(window.scrollY > heroThreshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const showBrandLogo = pathname !== '/' || scrolledPastHero;

  return (
    <nav className="navbar navbar-expand-xl navbar-dark airo-navbar sticky-top py-0 shadow-sm">
      <div
        className="container-fluid px-3 px-lg-5 d-flex align-items-center"
        style={{ minHeight: '80px' }}
      >
        <Link
          className={`navbar-brand d-flex align-items-center m-0 me-3 p-0 navbar-logo-reveal ${
            showBrandLogo ? 'is-visible' : ''
          }`}
          to="/"
        >
          <img
            src={hotelBrandAssets.logoSrc}
            alt={hotelInfo.hotelName}
            className="logo-white d-block"
            style={{ height: '46px', width: 'auto', objectFit: 'contain' }}
          />
        </Link>

        <button
          className="navbar-toggler border-white ms-auto py-2 px-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-xl-center gap-xl-3 py-3 py-xl-0">
            <li className="nav-item">
              <Link
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/#reviews"
              >
                Reviews
              </Link>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/"
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/facilities"
              >
                Facilities
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/accommodation"
              >
                Accommodation
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/estoria-gallery"
              >
                Estoria Dining &amp; Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.84rem' }}
                to="/about"
              >
                About &amp; Team
              </NavLink>
            </li>

            {/* Action Cluster: Book / Inquire + Prototype Language Selector */}
            <li className="nav-item d-flex flex-wrap align-items-center gap-2 mt-2 mt-xl-0 ms-xl-2">
              <Link
                className="btn btn-light text-danger fw-bold text-uppercase text-nowrap px-3 py-2"
                style={{ fontSize: '0.82rem' }}
                to="/contact"
              >
                Book / Inquire
              </Link>

              <div className="dropdown">
                <button
                  className="btn btn-light text-dark fw-bold text-uppercase text-nowrap dropdown-toggle px-3 py-2 d-inline-flex align-items-center gap-2"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: '0.82rem' }}
                  title="Language selector prototype"
                >
                  <span aria-hidden="true">{selectedLang.flag}</span>
                  <span>{selectedLang.label}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        className={`dropdown-item d-flex align-items-center gap-2 small fw-semibold ${
                          selectedLang.code === lang.code ? 'active bg-danger text-white' : ''
                        }`}
                        onClick={() => setSelectedLang(lang)}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;