import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('renter');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const endpoint = role === 'owner' ? '/auth/register/owner' : '/auth/register/renter';
      const { data } = await api.post(endpoint, form);

      if (role === 'owner') {
        // Owner must be approved by admin before they can list — don't auto-login into dashboard.
        setNotice('Owner account created! An admin must approve you before you can list properties.');
        login(data.data);
        setTimeout(() => navigate('/owner'), 1500);
      } else {
        login(data.data);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create your account</h1>

        <div className="role-toggle">
          <button
            type="button"
            className={role === 'renter' ? 'active' : ''}
            onClick={() => setRole('renter')}
          >
            I'm a Renter
          </button>
          <button
            type="button"
            className={role === 'owner' ? 'active' : ''}
            onClick={() => setRole('owner')}
          >
            I'm an Owner
          </button>
        </div>

        {error && <p className="alert alert-error">{error}</p>}
        {notice && <p className="alert alert-success">{notice}</p>}

        <label>
          Full name
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Creating…' : 'Sign Up'}
        </button>
        <p className="muted center">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
