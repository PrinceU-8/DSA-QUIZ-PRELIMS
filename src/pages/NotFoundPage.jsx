import { Link, useLocation } from 'react-router-dom';
import { hotelInfo } from '../data/hotelData';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="py-5 bg-light d-flex align-items-center" style={{ minHeight: '70vh' }}>
      <div className="container-fluid px-3 px-lg-5">
        <div
          className="mx-auto bg-white p-4 p-md-5 rounded shadow-sm border text-center"
          style={{ maxWidth: '680px' }}
        >
          <p className="text-danger text-uppercase fw-bold small mb-2">
            {hotelInfo.hotelName} &bull; Navigation Error
          </p>
          <h1 className="display-1 fw-bold text-danger mb-2">404</h1>
          <h2 className="h4 fw-bold text-uppercase mb-3">Page Not Found</h2>
          <p className="text-muted mb-2">
            We couldn&apos;t find the page <code className="text-danger bg-light px-2 py-1 rounded">{pathname}</code>.
          </p>
          <p className="text-muted small mb-4">
            The link may be mistyped or no longer available. Use one of the verified destinations below to continue browsing.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link to="/" className="btn btn-danger fw-bold text-uppercase px-4 py-2">
              Back to Home
            </Link>
            <Link to="/accommodation" className="btn btn-outline-dark fw-bold text-uppercase px-4 py-2">
              View Rooms
            </Link>
            <Link to="/contact" className="btn btn-outline-danger fw-bold text-uppercase px-4 py-2">
              Book / Inquire
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;