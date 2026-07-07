import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Guards routes by auth + optional role. `role` can be a string or array.
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (role) {
    const allowed = Array.isArray(role) ? role : [role];
    if (!allowed.includes(user.role)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
}
