import { useEffect, useState } from 'react';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';

const emptyFilters = {
  location: '',
  minRent: '',
  maxRent: '',
  propertyType: '',
  bedrooms: '',
};

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProperties = async (activeFilters = {}) => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(activeFilters).filter(([, v]) => v !== '' && v != null)
      );
      const { data } = await api.get('/properties', { params });
      setProperties(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const applyFilters = (e) => {
    e.preventDefault();
    fetchProperties(filters);
  };

  const clearFilters = () => {
    setFilters(emptyFilters);
    fetchProperties();
  };

  return (
    <div className="container">
      <header className="page-hero">
        <h1>Browse Rental Homes</h1>
        <p>Verified listings from trusted property owners — filter to find your fit.</p>
      </header>

      <form className="filters" onSubmit={applyFilters}>
        <input
          name="location"
          placeholder="Location"
          value={filters.location}
          onChange={handleChange}
        />
        <input
          name="minRent"
          type="number"
          placeholder="Min ₹"
          value={filters.minRent}
          onChange={handleChange}
        />
        <input
          name="maxRent"
          type="number"
          placeholder="Max ₹"
          value={filters.maxRent}
          onChange={handleChange}
        />
        <select name="propertyType" value={filters.propertyType} onChange={handleChange}>
          <option value="">Any type</option>
          <option value="house">House</option>
          <option value="flat">Flat</option>
          <option value="room">Room</option>
        </select>
        <input
          name="bedrooms"
          type="number"
          placeholder="Beds"
          value={filters.bedrooms}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary">Search</button>
        <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear</button>
      </form>

      {loading && <p className="muted">Loading properties…</p>}
      {error && <p className="alert alert-error">{error}</p>}
      {!loading && !error && properties.length === 0 && (
        <div className="empty-state">
          <p>No properties found.</p>
          <span className="muted">Try adjusting your filters, or check back later.</span>
        </div>
      )}

      <div className="grid">
        {properties.map((p) => (
          <PropertyCard key={p._id} property={p} />
        ))}
      </div>
    </div>
  );
}
