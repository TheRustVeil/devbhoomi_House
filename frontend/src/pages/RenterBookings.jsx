import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function RenterBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/bookings/renter/my-bookings');
        setBookings(data.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="container">
      <h1>My Bookings</h1>

      {loading && <p className="muted">Loading…</p>}
      {error && <p className="alert alert-error">{error}</p>}
      {!loading && bookings.length === 0 && (
        <div className="empty-state">
          <p>You haven't requested any bookings yet.</p>
          <Link to="/" className="btn btn-primary">Browse properties</Link>
        </div>
      )}

      <div className="booking-list">
        {bookings.map((b) => (
          <div key={b._id} className="booking-row">
            <div>
              <h3>{b.propertyId?.title || 'Property'}</h3>
              <p className="muted">📍 {b.propertyId?.location}</p>
              <p className="muted">
                Move-in: {b.moveInDate ? new Date(b.moveInDate).toLocaleDateString() : '—'}
              </p>
              {b.propertyId?.rent != null && (
                <p className="rent">₹{Number(b.propertyId.rent).toLocaleString('en-IN')}/mo</p>
              )}
            </div>
            <span className={`status-badge status-${b.status}`}>{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
