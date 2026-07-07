import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand"><Logo size={30} /></Link>
      <div className="nav-links">
        <Link to="/browse">Browse</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
          </>
        )}

        {user?.role === 'renter' && <Link to="/my-bookings">My Bookings</Link>}
        {user?.role === 'owner' && <Link to="/owner">Owner Dashboard</Link>}
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}

        {user && (
          <>
            <span className="nav-user">
              {user.name}
              <span className={`role-badge role-${user.role}`}>{user.role}</span>
            </span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
