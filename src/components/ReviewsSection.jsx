import { useState } from 'react';
import { hotelReviews } from '../data/hotelData';

const PLATFORMS = [
  { id: 'All', label: 'All Reviews', color: '#e65100' },
  { id: 'TripAdvisor', label: 'TripAdvisor', color: '#00aa6c' },
  { id: 'Traveloka', label: 'Traveloka', color: '#0194f3' },
  { id: 'Hotels.com', label: 'Hotels.com', color: '#d32f2f' },
  { id: 'Booking.com', label: 'Booking.com', color: '#003580' },
  { id: 'Expedia', label: 'Expedia', color: '#1d3557' },
  { id: 'Agoda', label: 'Agoda', color: '#5c2d91' }
];

function ReviewsSection() {
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const filteredReviews =
    selectedPlatform === 'All'
      ? hotelReviews
      : hotelReviews.filter((r) => r.platform === selectedPlatform);

  const activeReview = filteredReviews[currentIndex] || filteredReviews[0];

  const handleSelectPlatform = (platformId) => {
    setSelectedPlatform(platformId);
    setCurrentIndex(0);
    setExpanded(false);
  };

  const handlePrev = () => {
    setExpanded(false);
    setCurrentIndex((prev) =>
      prev === 0 ? filteredReviews.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setExpanded(false);
    setCurrentIndex((prev) =>
      prev === filteredReviews.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="reviews" className="py-5 bg-white border-top">
      <div className="container-fluid px-3 px-lg-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-uppercase mb-2" style={{ letterSpacing: '0.12em' }}>
            REVIEWS
          </h2>
          <hr className="mx-auto border-secondary opacity-50" style={{ width: '70px' }} />
        </div>

        <div className="mx-auto shadow bg-white border rounded-1 overflow-hidden" style={{ maxWidth: '1050px' }}>
          {/* Platform Filter Tabs */}
          <div className="row g-0 bg-light border-bottom text-center">
            {PLATFORMS.map((tab) => {
              const isActive = selectedPlatform === tab.id;
              return (
                <div key={tab.id} className="col-6 col-sm-4 col-lg">
                  <button
                    type="button"
                    onClick={() => handleSelectPlatform(tab.id)}
                    className={`btn w-100 h-100 rounded-0 py-3 px-2 fw-bold small border-0 ${
                      isActive ? 'bg-secondary bg-opacity-25 border-bottom border-dark border-2' : 'bg-transparent'
                    }`}
                    style={{ color: tab.color, fontSize: '0.82rem' }}
                  >
                    {tab.id === 'All' ? '👍 All Reviews' : tab.label}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active Review Carousel Body */}
          {activeReview && (
            <div className="position-relative px-4 px-md-5 py-5 text-center">
              {/* Left Arrow */}
              {filteredReviews.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn btn-link text-dark text-decoration-none fs-3 fw-bold position-absolute top-50 start-0 translate-middle-y ms-2 ms-md-4"
                  aria-label="Previous review"
                >
                  &lsaquo;
                </button>
              )}

              <div className="mx-auto px-3" style={{ maxWidth: '760px' }}>
                <h5 className="fw-normal text-uppercase mb-3" style={{ letterSpacing: '0.04em' }}>
                  {activeReview.title}
                </h5>

                <p className="text-muted lh-lg mb-2" style={{ fontSize: '0.95rem' }}>
                  {expanded ? activeReview.fullText : activeReview.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setExpanded(!expanded)}
                  className="btn btn-link btn-sm text-primary fw-semibold text-decoration-none p-0 mb-4"
                >
                  {expanded ? 'Show Less' : 'Read More'}
                </button>

                {/* 5-Star Rating */}
                <div className="mb-2" style={{ color: '#e67e22', fontSize: '1.15rem', letterSpacing: '0.2em' }}>
                  {'★'.repeat(activeReview.rating)}
                </div>

                <p className="fw-bold text-dark mb-1">{activeReview.author}</p>
                <p className="small fw-semibold text-dark mb-1">
                  Reviewed on: {activeReview.reviewDate}
                </p>
                <p className="small text-muted mb-0">
                  Source : <span className="fw-bold text-dark">{activeReview.platform}</span>
                </p>

                {filteredReviews.length > 1 && (
                  <p className="small text-muted mt-3 mb-0">
                    {currentIndex + 1} / {filteredReviews.length}
                  </p>
                )}
              </div>

              {/* Right Arrow */}
              {filteredReviews.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-link text-dark text-decoration-none fs-3 fw-bold position-absolute top-50 end-0 translate-middle-y me-2 me-md-4"
                  aria-label="Next review"
                >
                  &rsaquo;
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;