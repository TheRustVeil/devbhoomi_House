import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';

export default function AdminDashboard() {
  const [tab, setTab] = useState('pending');
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState({ renters: [], owners: [], admins: [] });
  const [error, setError] = useState('');

  const loadPending = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/pendingOwners');
      setPending(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load pending owners');
    }
  }, []);

  const loadUsers = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/allUsers');
      setUsers(data.data || { renters: [], owners: [], admins: [] });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    }
  }, []);

  useEffect(() => {
    loadPending();
    loadUsers();
  }, [loadPending, loadUsers]);

  const approve = async (id) => {
    try {
      await api.put(`/admin/approveOwner/${id}`);
      loadPending();
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Approve failed');
    }
  };

  const reject = async (id) => {
    if (!window.confirm('Reject and remove this owner?')) return;
    try {
      await api.put(`/admin/rejectOwner/${id}`);
      loadPending();
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Reject failed');
    }
  };

  const totalUsers =
    (users.renters?.length || 0) + (users.owners?.length || 0) + (users.admins?.length || 0);

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      <div className="stat-row">
        <div className="stat"><strong>{pending.length}</strong><span>Pending owners</span></div>
        <div className="stat"><strong>{users.renters?.length || 0}</strong><span>Renters</span></div>
        <div className="stat"><strong>{users.owners?.length || 0}</strong><span>Owners</span></div>
        <div className="stat"><strong>{totalUsers}</strong><span>Total users</span></div>
      </div>

      <div className="tabs">
        <button className={tab === 'pending' ? 'active' : ''} onClick={() => setTab('pending')}>
          Pending Approvals ({pending.length})
        </button>
        <button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>
          All Users ({totalUsers})
        </button>
      </div>

      {error && <p className="alert alert-error">{error}</p>}

      {tab === 'pending' && (
        <>
          {pending.length === 0 && (
            <div className="empty-state"><p>No owners awaiting approval. 🎉</p></div>
          )}
          <div className="booking-list">
            {pending.map((o) => (
              <div key={o._id} className="booking-row">
                <div>
                  <h3>{o.name}</h3>
                  <p className="muted">{o.email}</p>
                  <p className="muted">Registered: {o.createdAt ? new Date(o.createdAt).toLocaleDateString() : '—'}</p>
                </div>
                <div className="row-actions">
                  <button className="btn btn-primary btn-sm" onClick={() => approve(o._id)}>Approve</button>
                  <button className="btn btn-danger btn-sm" onClick={() => reject(o._id)}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'users' && (
        <div className="user-tables">
          {['renters', 'owners', 'admins'].map((group) => (
            <div key={group}>
              <h3 className="cap">{group}</h3>
              {(users[group]?.length || 0) === 0 ? (
                <p className="muted">None.</p>
              ) : (
                <table className="user-table">
                  <thead>
                    <tr><th>Name</th><th>Email</th>{group === 'owners' && <th>Approved</th>}</tr>
                  </thead>
                  <tbody>
                    {users[group].map((u) => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        {group === 'owners' && (
                          <td>{u.isApproved
                            ? <span className="status-badge status-approved">yes</span>
                            : <span className="status-badge status-pending">no</span>}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
