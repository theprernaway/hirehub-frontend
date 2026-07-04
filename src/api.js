// Base URL of the deployed backend. Set VITE_API_URL as an environment
// variable on Vercel; falls back to localhost for local development.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // 204 No Content has no body to parse
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message || data?.errors ? JSON.stringify(data.errors) : 'Something went wrong';
    throw new Error(data?.message || message);
  }

  return data;
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),

  getOpenJobs: () => request('/api/jobs'),
  searchJobs: (keyword) => request(`/api/jobs/search?keyword=${encodeURIComponent(keyword)}`),
  getJob: (id) => request(`/api/jobs/${id}`),
  getMyJobs: (token) => request('/api/jobs/my', { token }),
  createJob: (payload, token) => request('/api/jobs', { method: 'POST', body: payload, token }),
  updateJob: (id, payload, token) => request(`/api/jobs/${id}`, { method: 'PUT', body: payload, token }),
  deleteJob: (id, token) => request(`/api/jobs/${id}`, { method: 'DELETE', token }),
  closeJob: (id, token) => request(`/api/jobs/${id}/close`, { method: 'PATCH', token }),

  applyToJob: (jobId, token) => request(`/api/applications/${jobId}`, { method: 'POST', token }),
  withdrawApplication: (id, token) => request(`/api/applications/${id}`, { method: 'DELETE', token }),
  getMyApplications: (token) => request('/api/applications/my', { token }),
  getApplicantsForJob: (jobId, token) => request(`/api/applications/job/${jobId}`, { token }),
  updateApplicationStatus: (id, status, token) =>
    request(`/api/applications/${id}/status`, { method: 'PUT', body: { status }, token }),
};
