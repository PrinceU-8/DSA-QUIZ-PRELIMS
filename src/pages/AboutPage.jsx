import { Link } from 'react-router-dom';
import { hotelInfo, hotelTeam, nearbyLandmarks } from '../data/hotelData';
import SectionHeader from '../components/SectionHeader';

function AboutPage() {
  const { contactDetails } = hotelInfo;

  return (
    <div>
      {/* 1. Who We Are & What We Do */}
      <section className="py-5 bg-white">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Who We Are"
            title={hotelInfo.hotelName}
            subtitle={hotelInfo.tagline}
          />
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="p-4 bg-light rounded h-100">
                <h5 className="fw-bold text-uppercase text-danger mb-3">Our Story &amp; Hospitality</h5>
                <p className="text-muted lh-lg mb-0">{hotelInfo.aboutParagraph}</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="p-4 bg-light rounded h-100">
                <h5 className="fw-bold text-uppercase text-danger mb-3">Strategic Ermita &amp; Malate Hub</h5>
                <p className="text-muted lh-lg mb-0">{hotelInfo.locationHighlights}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nearby Landmarks Grid with Photos */}
      <section className="py-5 bg-light border-top border-bottom">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Minutes Away"
            title="Key Landmarks & Institutions"
            subtitle="Everything guests need within walking distance in Manila."
          />
          <div className="row g-4">
            {nearbyLandmarks.map((item) => (
              <div key={item.landmarkId} className="col-md-6 col-lg-4">
                <div className="card border-0 shadow-sm h-100 overflow-hidden">
                  <img
                    src={item.imageSrc}
                    alt={item.name}
                    className="w-100"
                    style={{ height: '190px', objectFit: 'cover' }}
                  />
                  <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-danger">{item.category}</span>
                      <span className="small fw-semibold text-muted">{item.proximity}</span>
                    </div>
                    <h6 className="fw-bold mb-0">{item.name}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Leadership & Team */}
      <section className="py-5 bg-white border-bottom">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Our People"
            title="Hospitality Leadership Team"
            subtitle="Dedicated professionals ensuring clean rooms, warm service, and seamless stays."
          />
          <div className="row g-4">
            {hotelTeam.map((member) => (
              <div key={member.staffId} className="col-md-4">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div
                    className="rounded-circle bg-dark text-white fw-bold d-flex align-items-center justify-content-center mx-auto mb-3 fs-4"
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

      {/* 4. Direct Contact & Location Details */}
      <section className="py-5 bg-light">
        <div className="container-fluid px-3 px-lg-5">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Contact"
            subtitle="Reach our front desk directly for room reservations, maritime corporate bookings, or Estoria inquiries."
          />

          <div className="mx-auto bg-white p-4 p-md-5 rounded shadow-sm border text-center" style={{ maxWidth: '720px' }}>
            <p className="fw-bold text-dark fs-6 mb-3">
              {contactDetails.address}
            </p>

            <div className="d-flex flex-column gap-2 text-muted mb-4">
              <div>
                <span className="fw-semibold text-dark">Phone: </span>
                <a href={`tel:${contactDetails.phone}`} className="text-decoration-none text-danger fw-semibold">
                  {contactDetails.phone}
                </a>
              </div>
              <div>
                <span className="fw-semibold text-dark">Freephone: </span>
                <a href={`tel:${contactDetails.freephone}`} className="text-decoration-none text-danger fw-semibold">
                  {contactDetails.freephone}
                </a>
              </div>
              <div>
                <span className="fw-semibold text-dark">Email: </span>
                <a href={`mailto:${contactDetails.email}`} className="text-decoration-none text-danger fw-semibold">
                  {contactDetails.email}
                </a>
              </div>
              <div>
                <span className="fw-semibold text-dark">Website: </span>
                <a
                  href={contactDetails.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-decoration-none text-danger fw-semibold"
                >
                  {contactDetails.website}
                </a>
              </div>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-3 pt-2 border-top">
              <span className="small text-muted align-self-center">
                Check-In: <strong>{contactDetails.checkInTime}</strong> &bull; Check-Out: <strong>{contactDetails.checkOutTime}</strong>
              </span>
              <Link to="/contact" className="btn btn-danger px-4 py-2 fw-bold text-uppercase">
                Send Booking Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;