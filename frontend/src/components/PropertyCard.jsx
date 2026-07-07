import { Link } from 'react-router-dom';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="20" fill="#94a3b8" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>`
  );

export default function PropertyCard({ property }) {
  const img = property.images?.[0] || PLACEHOLDER;

  return (
    <Link to={`/property/${property._id}`} className="property-card">
      <img
        src={img}
        alt={property.title}
        onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
      />
      <div className="property-card-body">
        <div className="property-card-top">
          <h3>{property.title}</h3>
          <span className={`avail-badge ${property.availability ? 'available' : 'taken'}`}>
            {property.availability ? 'Available' : 'Rented'}
          </span>
        </div>
        <p className="location">📍 {property.location}</p>
        <div className="property-card-meta">
          <span>{property.propertyType}</span>
          <span>{property.bedrooms} bed</span>
          <span>{property.bathrooms} bath</span>
        </div>
        <p className="rent">₹{Number(property.rent).toLocaleString('en-IN')}<span>/mo</span></p>
      </div>
    </Link>
  );
}
