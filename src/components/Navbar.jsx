import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { hotelBrandAssets, hotelInfo } from '../data/hotelData';

function Navbar() {
  const { pathname } = useLocation();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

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
          <ul className="navbar-nav ms-auto align-items-xl-center gap-xl-4 py-3 py-xl-0">
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.86rem' }}
                to="/"
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.86rem' }}
                to="/accommodation"
              >
                Accommodation
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.86rem' }}
                to="/estoria-gallery"
              >
                Estoria Dining &amp; Gallery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link text-white fw-semibold text-uppercase text-nowrap"
                style={{ fontSize: '0.86rem' }}
                to="/about"
              >
                About &amp; Team
              </NavLink>
            </li>
            <li className="nav-item mt-2 mt-xl-0">
              <Link
                className="btn btn-light text-danger fw-bold text-uppercase text-nowrap px-4 py-2"
                style={{ fontSize: '0.84rem' }}
                to="/contact"
              >
                Book / Inquire
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;