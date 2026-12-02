import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { accommodationRooms, hotelInfo } from '../data/hotelData';
import SectionHeader from '../components/SectionHeader';

function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedRoom = searchParams.get('room');
  const initialRoom = accommodationRooms.some((r) => r.roomId === requestedRoom)
    ? requestedRoom
    : accommodationRooms[0].roomId;

  const [formData, setFormData] = useState({
    guestName: '',
    guestEmail: '',
    roomId: initialRoom,
    checkInDate: '',
    nights: 1,
    promoCode: hotelInfo.promoDeal.promoCode,
    specialNotes: ''
  });
  const [submittedBooking, setSubmittedBooking] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenRoom = accommodationRooms.find((r) => r.roomId === formData.roomId);
    setSubmittedBooking({ ...formData, roomTitle: chosenRoom?.roomTitle || 'Selected Room' });
  };

  return (
    <section className="py-5 bg-light">
      <div className="container-fluid px-3 px-lg-5">
        <SectionHeader
          eyebrow="Reservations & Inquiries"
          title="Book Your Stay at Airo Hotel"
          subtitle="Direct booking inquiries and corporate/maritime reservations in Ermita, Manila."
        />

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="bg-white p-4 rounded shadow-sm h-100">
              <h5 className="fw-bold text-uppercase mb-3">Hotel Details</h5>
              <p className="small text-muted mb-2">
                <strong className="text-dark">Address:</strong> {hotelInfo.contactDetails.address}
              </p>
              <p className="small text-muted mb-2">
                <strong className="text-dark">Telephone:</strong> {hotelInfo.contactDetails.phone}
              </p>
              <p className="small text-muted mb-2">
                <strong className="text-dark">Email:</strong> {hotelInfo.contactDetails.email}
              </p>
              <p className="small text-muted mb-4">
                <strong className="text-dark">Check-In / Out:</strong> {hotelInfo.contactDetails.checkInTime} /{' '}
                {hotelInfo.contactDetails.checkOutTime}
              </p>

              <div className="alert alert-danger mb-0">
                <strong>Active Promo:</strong> Use code <strong>{hotelInfo.promoDeal.promoCode}</strong> for our 2-for-1 &amp; 50% off seasonal offer.
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="bg-white p-4 rounded shadow-sm">
              {submittedBooking ? (
                <div className="alert alert-success mb-0">
                  <h5 className="fw-bold">Reservation Inquiry Received!</h5>
                  <p className="mb-2">
                    Thank you, <strong>{submittedBooking.guestName}</strong>. Our front desk has logged your inquiry for{' '}
                    <strong>{submittedBooking.roomTitle}</strong> ({submittedBooking.nights} night/s starting{' '}
                    {submittedBooking.checkInDate}).
                  </p>
                  <p className="small mb-3">
                    Applied Promo Code: <span className="badge bg-danger">{submittedBooking.promoCode || 'None'}</span>
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => setSubmittedBooking(null)}
                  >
                    Make Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Full Name</label>
                      <input
                        type="text"
                        name="guestName"
                        className="form-control"
                        placeholder="Juan Dela Cruz"
                        value={formData.guestName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Email Address</label>
                      <input
                        type="email"
                        name="guestEmail"
                        className="form-control"
                        placeholder="juan@example.com"
                        value={formData.guestEmail}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Room Type</label>
                      <select
                        name="roomId"
                        className="form-select"
                        value={formData.roomId}
                        onChange={handleChange}
                      >
                        {accommodationRooms.map((room) => (
                          <option key={room.roomId} value={room.roomId}>
                            {room.roomTitle} — ₱{room.ratePerNightPhp.toLocaleString()}/night
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-bold">Check-In Date</label>
                      <input
                        type="date"
                        name="checkInDate"
                        className="form-control"
                        value={formData.checkInDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small fw-bold">Nights</label>
                      <input
                        type="number"
                        name="nights"
                        min="1"
                        max="30"
                        className="form-control"
                        value={formData.nights}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Promo Code</label>
                      <input
                        type="text"
                        name="promoCode"
                        className="form-control"
                        value={formData.promoCode}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Notes / Maritime Agency (Optional)</label>
                      <input
                        type="text"
                        name="specialNotes"
                        className="form-control"
                        placeholder="Early check-in, corporate rate, etc."
                        value={formData.specialNotes}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-danger px-5 py-2 fw-bold text-uppercase">
                        Submit Booking Inquiry
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;