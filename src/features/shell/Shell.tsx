import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../core/services/auth';
import './Shell.css';

export function Shell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    queueMicrotask(() => setSidebarOpen(false));
  }, [location.pathname]);

  async function handleLogout() {
    await signOut();
    navigate('/login');
  }

  return (
    <div className="shell">
      <header className="title-bar">
        <button
          type="button"
          className="hamburger"
          aria-label="Toggle menu"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <Link className="logo" to="/">
          Logo
        </Link>
        <div className="user">
          <span className="email">{user?.email ?? ''}</span>
          <button type="button" className="logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <nav onClick={() => setSidebarOpen(false)}>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
            Dashboard
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </nav>
      </aside>

      <div
        className={`backdrop ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <main className="main">
        <Outlet />
      </main>

      <footer className="app-footer">© {currentYear}</footer>
    </div>
  );
}
