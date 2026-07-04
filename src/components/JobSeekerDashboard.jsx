import { useEffect, useState } from 'react';
import { api } from '../api';
import StatusTag from './StatusTag';

export default function JobSeekerDashboard({ token }) {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.getMyApplications(token);
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const withdraw = async (id) => {
    try {
      await api.withdrawApplication(id, token);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <div className="section-header">
        <h1 className="section-title">Your applications</h1>
        <span className="section-count">{applications.length} total</span>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>Loading…</p>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          You haven't applied to any jobs yet. Browse open positions to get started.
        </div>
      ) : (
        applications.map((app) => (
          <div className="job-row" key={app.id}>
            <div className="job-row-main">
              <div className="job-title">{app.jobTitle}</div>
              <div className="job-meta">
                <span>applied {new Date(app.appliedDate).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="job-row-actions">
              <StatusTag status={app.status} />
              {app.status === 'APPLIED' && (
                <button className="btn btn-danger btn-sm" onClick={() => withdraw(app.id)}>
                  Withdraw
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
