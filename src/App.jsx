import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import AuthForm from './components/AuthForm';
import JobList from './components/JobList';
import EmployerDashboard from './components/EmployerDashboard';
import JobSeekerDashboard from './components/JobSeekerDashboard';

const STORAGE_KEY = 'hirehub_session';

export default function App() {
  const [user, setUser] = useState(null); // { token, name, email, role }
  const [view, setView] = useState('jobs');

  // restore session on page load
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleAuthed = (result) => {
    setUser(result);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    setView(result.role === 'EMPLOYER' ? 'employer' : 'jobs');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
    setView('jobs');
  };

  return (
    <div className="app-shell">
      <Navbar user={user} view={view} setView={setView} onLogout={handleLogout} />

      <div className="main-content">
        {view === 'auth' && <AuthForm onAuthed={handleAuthed} />}

        {view === 'jobs' && <JobList user={user} token={user?.token} />}

        {view === 'employer' && user?.role === 'EMPLOYER' && (
          <EmployerDashboard token={user.token} />
        )}

        {view === 'applications' && user?.role === 'JOBSEEKER' && (
          <JobSeekerDashboard token={user.token} />
        )}
      </div>

      <div className="footer-note">hirehub — built by Prerna Singh</div>
    </div>
  );
}
