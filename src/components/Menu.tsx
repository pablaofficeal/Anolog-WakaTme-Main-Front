import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Menu() {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);
  const closeMobile = () => setIsMobileOpen(false);

  // Здесь потом можно будет добавить проверку авторизации
  // Пока оставим заглушку (можно взять из context, zustand, localStorage и т.д.)
  const isAuthenticated = false; // ← замени на реальную логику
  const user = { name: 'DemoUser', avatar: null }; // заглушка

  return (
    <nav className="navbar">
      <div className="navbar-content">

        {/* Логотип + название */}
        <Link to="/" className="navbar-brand" onClick={closeMobile}>
          <img
            src="./icon-flash.png"
            alt="logo"
            width={28}
            height={28}
            style={{ marginRight: 10 }}
          />
          <span>Analog WakaTime</span>
        </Link>

        {/* Бургер */}
        <button
          className="burger-btn"
          onClick={toggleMobile}
          aria-expanded={isMobileOpen}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? '✕' : '☰'}
        </button>

        {/* Навигация */}
        <div className={`navbar-nav ${isMobileOpen ? 'open' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={closeMobile}
          >
            Home
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={closeMobile}
              >
                Dashboard
              </Link>
              <Link
                to="/leaderboard"
                className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}
                onClick={closeMobile}
              >
                Leaderboard
              </Link>
              <Link
                to="/profile"
                className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                onClick={closeMobile}
              >
                Profile
              </Link>

              {/* User block справа */}
              <div className="user-menu">
                <div className="user-info">
                  {user.avatar ? (
                    <img src={user.avatar} alt="avatar" className="user-avatar" />
                  ) : (
                    <div className="user-avatar-placeholder" />
                  )}
                  <span className="user-name">{user.name || 'User'}</span>
                </div>
                <button className="btn-logout">Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-secondary"
                onClick={closeMobile}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-primary"
                onClick={closeMobile}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Menu;