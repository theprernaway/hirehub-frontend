import { useEffect, useState } from 'react';
import { api } from '../api';
import StatusTag from './StatusTag';

export default function JobList({ user, token }) {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadJobs = async (search) => {
    setLoading(true);
    setError('');
    try {
      const data = search ? await api.searchJobs(search) : await api.getOpenJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs('');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadJobs(keyword.trim());
  };

  const handleApply = async (jobId) => {
    setMessage('');
    setError('');
    try {
      await api.applyToJob(jobId, token);
      setMessage('Application submitted.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <div className="section-header">
        <h1 className="section-title">Open positions</h1>
        <span className="section-count">{jobs.length} open</span>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          placeholder="Search by title or location…"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="btn btn-secondary" type="submit">Search</button>
        {keyword && (
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => {
              setKeyword('');
              loadJobs('');
            }}
          >
            Clear
          </button>
        )}
      </form>

      {error && <div className="error-banner">{error}</div>}
      {message && <div className="success-banner">{message}</div>}

      {loading ? (
        <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>Loading…</p>
      ) : jobs.length === 0 ? (
        <div className="empty-state">No open jobs match this search.</div>
      ) : (
        jobs.map((job) => (
          <div className="job-row" key={job.id}>
            <div className="job-row-main">
              <div className="job-title">{job.title}</div>
              <div className="job-meta">
                <span>{job.location || 'Remote / unspecified'}</span>
                {job.salary != null && <span>₹{job.salary.toLocaleString('en-IN')}</span>}
                <span>posted by {job.postedByName}</span>
              </div>
              {job.description && <div className="job-desc">{job.description}</div>}
            </div>
            <div className="job-row-actions">
              <StatusTag status={job.status} />
              {user?.role === 'JOBSEEKER' && (
                <button className="btn btn-primary btn-sm" onClick={() => handleApply(job.id)}>
                  Apply
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
