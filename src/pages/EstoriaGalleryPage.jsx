import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { galleryPhotos, hotelInfo } from '../data/hotelData';
import SectionHeader from '../components/SectionHeader';

function EstoriaGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const categories = ['All', 'Rooms', 'Exterior', 'Facilities', 'Dining'];

  const visiblePhotos =
    selectedCategory === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === selectedCategory);

  const activePhoto =
    activePhotoIndex !== null ? visiblePhotos[activePhotoIndex] : null;

  const showPrevious = useCallback(
    (e) => {
      e?.stopPropagation();
      if (visiblePhotos.length === 0) return;
      setActivePhotoIndex((prev) =>
        prev === 0 ? visiblePhotos.length - 1 : prev - 1
      );
    },
    [visiblePhotos.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation();
      if (visiblePhotos.length === 0) return;
      setActivePhotoIndex((prev) =>
        prev === visiblePhotos.length - 1 ? 0 : prev + 1
      );
    },
    [visiblePhotos.length]
  );

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, showNext, showPrevious]);

  return (
    <div>
      <section className="py-5 bg-white border-bottom">
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <p className="text-danger text-uppercase fw-bold small mb-2">
                Sister Property Dining
              </p>
              <h2 className="fw-bold text-uppercase mb-3">
                {hotelInfo.diningPartner.title}
              </h2>
              <p className="fw-semibold text-dark mb-2">
                {hotelInfo.diningPartner.venueName}
              </p>
              <p className="text-muted lh-lg mb-4">
                {hotelInfo.diningPartner.summary}
              </p>
              <Link to="/contact" className="btn btn-danger px-4 fw-bold text-uppercase">
                Inquire About Breakfast &amp; Events
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                {hotelInfo.diningPartner.featuredImages.map((imgSrc, idx) => (
                  <div key={idx} className={idx === 0 ? 'col-12' : 'col-6'}>
                    <img
                      src={imgSrc}
                      alt={`Estoria Manila Dish ${idx + 1}`}
                      className="w-100 rounded shadow-sm"
                      style={{ height: idx === 0 ? '260px' : '180px', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Inside & Around"
            title="Hotel Photo Gallery"
            subtitle="Click any photo to view the full uncropped image."
          />

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${selectedCategory === cat ? 'btn-danger' : 'btn-outline-dark'}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActivePhotoIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {visiblePhotos.map((photo, index) => (
              <div key={photo.photoId} className="col-sm-6 col-lg-4">
                <div
                  className="card h-100 border-0 shadow-sm overflow-hidden"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActivePhotoIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePhotoIndex(index);
                    }
                  }}
                >
                  <div className="position-relative overflow-hidden">
                    <img
                      src={photo.imageSrc}
                      alt={photo.title}
                      className="w-100"
                      style={{ height: '240px', objectFit: 'cover' }}
                    />
                    <span className="badge bg-dark bg-opacity-75 position-absolute bottom-0 end-0 m-2">
                      View Full Photo
                    </span>
                  </div>
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">{photo.title}</h6>
                    <span className="badge bg-secondary">{photo.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-3 p-md-4 lightbox-backdrop"
          onClick={() => setActivePhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="d-flex justify-content-between align-items-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="badge bg-danger me-2">{activePhoto.category}</span>
              <span className="fw-bold">{activePhoto.title}</span>
              <span className="text-light opacity-75 small ms-2">
                ({activePhotoIndex + 1} / {visiblePhotos.length})
              </span>
            </div>
            <button
              type="button"
              className="btn btn-light text-dark btn-sm px-3 py-2 fw-bold shadow-sm"
              onClick={() => setActivePhotoIndex(null)}
            >
              ✕ CLOSE
            </button>
          </div>

          <div className="d-flex align-items-center justify-content-center flex-grow-1 my-3 position-relative overflow-hidden">
            {visiblePhotos.length > 1 && (
              <button
                type="button"
                className="btn btn-light text-dark shadow position-absolute start-0 z-1 px-3 py-2 fw-bold"
                onClick={showPrevious}
                aria-label="Previous photo"
              >
                ‹
              </button>
            )}

            <img
              key={activePhoto.photoId}
              src={activePhoto.imageSrc}
              alt={activePhoto.title}
              className="rounded shadow-lg lightbox-zoom-img"
              onClick={(e) => e.stopPropagation()}
            />

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                className="btn btn-light text-dark shadow position-absolute end-0 z-1 px-3 py-2 fw-bold"
                onClick={showNext}
                aria-label="Next photo"
              >
                ›
              </button>
            )}
          </div>

          <div className="text-center text-light opacity-75 small">
            Click outside the image or press ESC to close &bull; Use &larr; / &rarr; arrow keys to browse
          </div>
        </div>
      )}
    </div>
  );
}

export default EstoriaGalleryPage;