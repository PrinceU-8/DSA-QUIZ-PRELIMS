import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  accommodationRooms,
  galleryPhotos,
  hotelBrandAssets,
  hotelInfo,
  hotelTeam
} from '../data/hotelData';
import RoomCard from '../components/RoomCard';
import SectionHeader from '../components/SectionHeader';
import ReviewsSection from '../components/ReviewsSection';

function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroBg = galleryPhotos.find((p) => p.photoId === 'gal-3')?.imageSrc || hotelBrandAssets.mainLandingSrc;
  const subPics = hotelBrandAssets.landingSubHighlights;
  const featuredRooms = accommodationRooms.filter((room) => room.isFeatured);

  return (
    <div>
      <section
        className="airo-hero-banner"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="airo-hero-overlay"></div>
        <div
          className="container-fluid px-3 px-lg-5 position-relative text-center"
          style={{
            transform: `translateY(${scrollY * 0.35}px)`,
            opacity: Math.max(1 - scrollY / 520, 0),
            willChange: 'transform, opacity'
          }}
        >
          <img
            src={hotelBrandAssets.logoSrc}
            alt={hotelInfo.hotelName}
            className="img-fluid logo-white"
            style={{ maxWidth: '500px', width: '82%' }}
          />
        </div>
      </section>

      <section className="py-5 bg-white overflow-hidden">
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-start g-4">
            <div className="col-xl-5 pt-xl-3">
              <div className="text-center text-xl-start">
                <h2 className="fw-bold text-uppercase mb-2">
                  AIRO HOTEL - MANILA
                </h2>
                <hr className="w-25 mx-auto mx-xl-0 border-danger border-2 opacity-75 mb-3" />
                <p className="badge bg-danger text-uppercase px-3 py-2 mb-3">
                  2 1 PROMO &amp; 50% OFF — PROMOCODE: &ldquo;{hotelInfo.promoDeal.promoCode}&rdquo;
                </p>
                <p className="text-muted lh-lg">
                  {hotelInfo.aboutParagraph}
                </p>
              </div>
            </div>

            <div className="col-xl-7">
              <div className="d-flex flex-wrap flex-xl-nowrap justify-content-center justify-content-xl-end align-items-start gap-3 gap-xl-3">
                <div className="wave-right-4 text-center order-4 order-xl-1">
                  <img
                    src={subPics[0].imageSrc}
                    alt={subPics[0].title}
                    className="cascade-circle circle-md"
                  />
                </div>
                <div className="wave-right-3 text-center order-3 order-xl-2">
                  <img
                    src={subPics[1].imageSrc}
                    alt={subPics[1].title}
                    className="cascade-circle circle-sm"
                  />
                </div>
                <div className="wave-right-2 text-center order-2 order-xl-3">
                  <img
                    src={subPics[2].imageSrc}
                    alt={subPics[2].title}
                    className="cascade-circle circle-md"
                  />
                </div>
                <div className="wave-right-1 text-center order-1 order-xl-4">
                  <img
                    src={hotelBrandAssets.mainLandingSrc}
                    alt="Airo Hotel Manila Building"
                    className="cascade-circle circle-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row align-items-center g-4 mt-4 mt-xl-2">
            <div className="col-xl-7 order-2 order-xl-1">
              <div className="d-flex flex-wrap flex-xl-nowrap justify-content-center justify-content-xl-start align-items-start gap-3 gap-xl-3">
                <div className="wave-left-1 text-center">
                  <img
                    src={subPics[3].imageSrc}
                    alt={subPics[3].title}
                    className="cascade-circle circle-lg"
                  />
                </div>
                <div className="wave-left-2 text-center">
                  <img
                    src={galleryPhotos[0].imageSrc}
                    alt={galleryPhotos[0].title}
                    className="cascade-circle circle-md"
                  />
                </div>
                <div className="wave-left-3 text-center">
                  <img
                    src={galleryPhotos[4].imageSrc}
                    alt={galleryPhotos[4].title}
                    className="cascade-circle circle-sm"
                  />
                </div>
                <div className="wave-left-4 text-center">
                  <img
                    src={galleryPhotos[3].imageSrc}
                    alt={galleryPhotos[3].title}
                    className="cascade-circle circle-md"
                  />
                </div>
              </div>
            </div>

            <div className="col-xl-5 order-1 order-xl-2 text-center text-xl-start">
              <h3 className="fw-bold text-uppercase mb-3">
                Near Roxas Blvd, Hospitals &amp; Maritime Hubs
              </h3>
              <p className="text-muted lh-lg mb-4">
                {hotelInfo.locationHighlights}
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-xl-start gap-2">
                <Link to="/estoria-gallery" className="btn btn-outline-danger fw-semibold">
                  Explore Estoria Breakfast
                </Link>
                <Link to="/about" className="btn btn-dark fw-semibold">
                  Meet Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top border-bottom">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Hospitality People"
            title="Meet The Airo Hotel Team"
            subtitle="Dedicated Manila hospitality professionals serving leisure travelers, embassy guests, and maritime crews."
          />
          <div className="row g-4">
            {hotelTeam.map((member, index) => (
              <div
                key={member.staffId}
                className="col-md-4"
                style={{ marginTop: index === 1 ? '1.5rem' : index === 2 ? '3rem' : '0' }}
              >
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div
                    className="rounded-circle bg-danger text-white fw-bold d-flex align-items-center justify-content-center mx-auto mb-3 fs-4"
                    style={{ width: '72px', height: '72px' }}
                  >
                    {member.fullName
                      .split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <h5 className="fw-bold mb-1">{member.fullName}</h5>
                  <p className="text-danger small fw-semibold mb-2">{member.positionTitle}</p>
                  <p className="text-muted small mb-0">{member.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Well-Appointed Rooms"
            title="Accommodation"
            subtitle="Air-conditioned boutique rooms with spotless private bathrooms in the heart of Ermita, Manila."
          />
          <div className="row g-4">
            {featuredRooms.map((room) => (
              <div key={room.roomId} className="col-sm-6 col-xl-3">
                <RoomCard room={room} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/accommodation" className="btn btn-danger px-5 py-2 fw-bold text-uppercase">
              View All 5 Room Types
            </Link>
          </div>
        </div>
      </section>
      <ReviewsSection />
    </div>
  );
}

export default HomePage;