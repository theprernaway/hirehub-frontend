export default function Navbar({ user, view, setView, onLogout }) {
  return (
    <div className="navbar">
      <div className="navbar-inner">
        <button className="brand" onClick={() => setView('jobs')}>
          <span className="brand-mark">HH</span>
          <span className="brand-name">hirehub</span>
        </button>

        <div className="nav-right">
          <button
            className={`nav-link ${view === 'jobs' ? 'active' : ''}`}
            onClick={() => setView('jobs')}
          >
            Jobs
          </button>

          {user && user.role === 'EMPLOYER' && (
            <button
              className={`nav-link ${view === 'employer' ? 'active' : ''}`}
              onClick={() => setView('employer')}
            >
              My postings
            </button>
          )}

          {user && user.role === 'JOBSEEKER' && (
            <button
              className={`nav-link ${view === 'applications' ? 'active' : ''}`}
              onClick={() => setView('applications')}
            >
              My applications
            </button>
          )}

          {user ? (
            <>
              <span className="nav-role">{user.role}</span>
              <button className="btn btn-secondary btn-sm" onClick={onLogout}>
                Log out
              </button>
            </>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => setView('auth')}>
              Log in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
