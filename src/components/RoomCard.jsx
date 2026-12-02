import { Link } from 'react-router-dom';

function RoomCard({ room, showFullAmenities = false }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <div className="position-relative overflow-hidden" style={{ height: '230px' }}>
        <img
          src={room.imageSrc}
          alt={room.roomTitle}
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
        <span className="badge bg-dark position-absolute top-0 end-0 m-3 px-3 py-2">
          ₱{room.ratePerNightPhp.toLocaleString()} / night
        </span>
      </div>

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title fw-bold mb-0">{room.roomTitle}</h5>
          <span className="badge bg-light text-dark border">
            Up to {room.maxOccupancy} {room.maxOccupancy === 1 ? 'Guest' : 'Guests'}
          </span>
        </div>

        <p className="text-danger small fw-semibold mb-2">{room.bedType}</p>
        <p className="card-text text-muted small mb-3">{room.description}</p>

        {showFullAmenities && (
          <ul className="list-unstyled small mb-4">
            {room.amenities.map((amenity) => (
              <li key={amenity} className="mb-1 text-secondary">
                ✓ {amenity}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto d-flex gap-2 pt-2">
          <Link
            to="/accommodation"
            className="btn btn-outline-dark btn-sm flex-fill"
          >
            View Room
          </Link>
          <Link
            to={`/contact?room=${room.roomId}`}
            className="btn btn-danger btn-sm flex-fill"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;