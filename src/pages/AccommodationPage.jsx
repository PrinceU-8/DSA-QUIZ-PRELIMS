import { useState } from 'react';
import { accommodationRooms, hotelInfo } from '../data/hotelData';
import RoomCard from '../components/RoomCard';
import SectionHeader from '../components/SectionHeader';

function AccommodationPage() {
  const [guestFilter, setGuestFilter] = useState('all');

  const filteredRooms =
    guestFilter === 'all'
      ? accommodationRooms
      : accommodationRooms.filter((room) => room.maxOccupancy === Number(guestFilter));

  return (
    <section className="py-5 bg-light">
      <div className="container-fluid px-3 px-lg-5">
        <SectionHeader
          eyebrow="Airo Hotel Manila"
          title="Accommodation & Rooms"
          subtitle="Well-appointed air-conditioned rooms and clean bathrooms in the heart of Ermita, Manila."
        />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center bg-white p-3 rounded shadow-sm mb-4 gap-3">
          <div>
            <span className="badge bg-danger me-2">{hotelInfo.promoDeal.promoCode}</span>
            <span className="small fw-semibold">{hotelInfo.promoDeal.description}</span>
          </div>

          <div className="btn-group" role="group" aria-label="Filter rooms by occupancy">
            <button
              type="button"
              className={`btn btn-sm ${guestFilter === 'all' ? 'btn-danger' : 'btn-outline-dark'}`}
              onClick={() => setGuestFilter('all')}
            >
              All Rooms (5)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${guestFilter === '1' ? 'btn-danger' : 'btn-outline-dark'}`}
              onClick={() => setGuestFilter('1')}
            >
              Solo (1 Guest)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${guestFilter === '2' ? 'btn-danger' : 'btn-outline-dark'}`}
              onClick={() => setGuestFilter('2')}
            >
              Double / Twin (2 Guests)
            </button>
          </div>
        </div>

        <div className="row g-4">
          {filteredRooms.map((room) => (
            <div key={room.roomId} className="col-md-6 col-lg-4">
              <RoomCard room={room} showFullAmenities={true} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccommodationPage;