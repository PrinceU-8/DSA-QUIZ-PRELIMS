import { Link } from 'react-router-dom';
import { hotelFacilities, hotelInfo } from '../data/hotelData';
import SectionHeader from '../components/SectionHeader';

function FacilitiesPage() {
  return (
    <div>
      {/* Facilities Grid */}
      <section className="py-5 bg-white">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Amenities & Services"
            title="Hotel Facilities"
            subtitle="Everything designed for a clean, convenient, and comfortable stay in the heart of Ermita, Manila."
          />

          <div className="row g-4">
            {hotelFacilities.map((facility) => (
              <div key={facility.facilityId} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm overflow-hidden">
                  <div className="position-relative">
                    <img
                      src={facility.imageSrc}
                      alt={facility.title}
                      className="w-100"
                      style={{ height: '220px', objectFit: 'cover' }}
                    />
                    <span className="badge bg-danger position-absolute top-0 start-0 m-3">
                      {facility.badge}
                    </span>
                  </div>

                  <div className="card-body d-flex flex-column p-4">
                    <h5 className="fw-bold text-uppercase mb-2">{facility.title}</h5>
                    <p className="text-muted small lh-lg mb-3">
                      {facility.description}
                    </p>

                    <ul className="list-unstyled small mb-0 mt-auto pt-2 border-top">
                      {facility.highlights.map((item, idx) => (
                        <li key={idx} className="text-dark fw-semibold py-1">
                          <span className="text-danger me-2">&#10003;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Stay Info & CTA Strip */}
      <section className="py-5 bg-light border-top">
        <div className="container-fluid px-3 px-lg-5">
          <div className="row align-items-center g-4 bg-white p-4 p-md-5 rounded shadow-sm border">
            <div className="col-lg-8">
              <span className="badge bg-danger text-uppercase px-3 py-2 mb-2">
                Check-In: {hotelInfo.contactDetails.checkInTime} &bull; Check-Out: {hotelInfo.contactDetails.checkOutTime}
              </span>
              <h4 className="fw-bold text-uppercase mb-2">
                Planning a Corporate, Maritime, or Family Stay?
              </h4>
              <p className="text-muted mb-0">
                Use promo code <strong>{hotelInfo.promoDeal.promoCode}</strong> for our 2-for-1 &amp; 50% off deal, or reach out to our 24/7 front desk for group and breakfast package inquiries.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="d-flex flex-wrap justify-content-lg-end gap-2">
                <Link to="/accommodation" className="btn btn-outline-dark fw-bold text-uppercase px-4 py-2">
                  View Rooms
                </Link>
                <Link to="/contact" className="btn btn-danger fw-bold text-uppercase px-4 py-2">
                  Book / Inquire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FacilitiesPage;