import { useEffect, useState } from 'react';
import { api } from '../api';
import StatusTag from './StatusTag';

const emptyForm = { title: '', description: '', location: '', salary: '' };

export default function EmployerDashboard({ token }) {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState('');
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [applicantsError, setApplicantsError] = useState('');

  const loadJobs = async () => {
    try {
      const data = await api.getMyJobs(token);
      setJobs(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submitJob = async (e) => {
    e.preventDefault();
    setError('');
    setPosting(true);
    try {
      const payload = {
        ...form,
        salary: form.salary ? Number(form.salary) : null,
      };
      await api.createJob(payload, token);
      setForm(emptyForm);
      loadJobs();
    } catch (err) {
      setError(err.message);
    } finally {
      setPosting(false);
    }
  };

  const closeJob = async (id) => {
    try {
      await api.closeJob(id, token);
      loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteJob = async (id) => {
    try {
      await api.deleteJob(id, token);
      loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleApplicants = async (jobId) => {
    if (expandedJobId === jobId) {
      setExpandedJobId(null);
      return;
    }
    setApplicantsError('');
    try {
      const data = await api.getApplicantsForJob(jobId, token);
      setApplicants(data);
      setExpandedJobId(jobId);
    } catch (err) {
      setApplicantsError(err.message);
    }
  };

  const updateStatus = async (applicationId, status, jobId) => {
    try {
      await api.updateApplicationStatus(applicationId, status, token);
      const data = await api.getApplicantsForJob(jobId, token);
      setApplicants(data);
      if (status === 'HIRED') loadJobs(); // job auto-closes on hire
    } catch (err) {
      setApplicantsError(err.message);
    }
  };

  return (
    <div className="container">
      <div className="section-header">
        <h1 className="section-title">Post a job</h1>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="panel" style={{ marginBottom: 32 }}>
        <form onSubmit={submitJob}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" value={form.title} onChange={update('title')} required />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="location">Location</label>
              <input id="location" value={form.location} onChange={update('location')} />
            </div>
            <div className="field">
              <label htmlFor="salary">Salary (₹, optional)</label>
              <input id="salary" type="number" min="0" value={form.salary} onChange={update('salary')} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" value={form.description} onChange={update('description')} />
          </div>
          <button className="btn btn-primary" disabled={posting} type="submit">
            {posting ? 'Posting…' : 'Post job'}
          </button>
        </form>
      </div>

      <div className="section-header">
        <h2 className="section-title">Your postings</h2>
        <span className="section-count">{jobs.length} total</span>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">You haven't posted any jobs yet.</div>
      ) : (
        jobs.map((job) => (
          <div key={job.id}>
            <div className="job-row">
              <div className="job-row-main">
                <div className="job-title">{job.title}</div>
                <div className="job-meta">
                  <span>{job.location || 'Remote / unspecified'}</span>
                  {job.salary != null && <span>₹{job.salary.toLocaleString('en-IN')}</span>}
                </div>
              </div>
              <div className="job-row-actions">
                <StatusTag status={job.status} />
                <button className="btn btn-secondary btn-sm" onClick={() => toggleApplicants(job.id)}>
                  {expandedJobId === job.id ? 'Hide applicants' : 'View applicants'}
                </button>
                {job.status === 'OPEN' && (
                  <button className="btn btn-secondary btn-sm" onClick={() => closeJob(job.id)}>
                    Close job
                  </button>
                )}
                <button className="btn btn-danger btn-sm" onClick={() => deleteJob(job.id)}>
                  Delete
                </button>
              </div>
            </div>

            {expandedJobId === job.id && (
              <div className="panel" style={{ marginTop: -4, marginBottom: 14 }}>
                {applicantsError && <div className="error-banner">{applicantsError}</div>}
                {applicants.length === 0 ? (
                  <div className="empty-state">No applicants yet.</div>
                ) : (
                  applicants.map((app) => (
                    <div
                      key={app.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 0',
                        borderBottom: '1px solid var(--line)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{app.applicantName}</div>
                        <div className="job-meta">
                          applied {new Date(app.appliedDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <StatusTag status={app.status} />
                        {app.status !== 'HIRED' && app.status !== 'REJECTED' && (
                          <>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={() => updateStatus(app.id, 'SHORTLISTED', job.id)}
                            >
                              Shortlist
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={() => updateStatus(app.id, 'HIRED', job.id)}
                            >
                              Hire
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => updateStatus(app.id, 'REJECTED', job.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
