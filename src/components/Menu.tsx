import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import UserInfoMenu from './UserInfoMenu';
import logo from '../assets/icon/lllll/icon-flash.webp';

function Menu() {
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);
  const closeMobile = () => setIsMobileOpen(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const nav = document.querySelector('.navbar-nav');
      const burger = document.querySelector('.burger-btn');

      if (
        isMobileOpen &&
        nav &&
        !nav.contains(target) &&
        burger &&
        !burger.contains(target)
      ) {
        closeMobile();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileOpen]);

  useEffect(() => {
    closeMobile();
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`navbar ${isMobileOpen ? 'open' : ''}`}>
      <div className="navbar-content">
        <Link to="/" className="navbar-brand" onClick={closeMobile}>
          <img
            src={logo}
            alt="logo"
            className='analog-wakatime-logo'
          />
          <span>Analog WakaTime</span>
        </Link>

        <button
          className="burger-btn"
          onClick={toggleMobile}
          aria-expanded={isMobileOpen}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`navbar-nav ${isMobileOpen ? 'open' : ''}`}>
        <div className="mobile-header">
          <div className="mobile-logo">
            <img
              src={logo}
              alt="logo"
              className='analog-wakatime-logo'
            />
            <span>Analog WakaTime</span>
          </div>
          <button className="close-btn" onClick={closeMobile}>
            ✕
          </button>
        </div>

        <Link
          to="/"
          className={`nav-link ${isActive('/') ? 'active' : ''}`}
          onClick={closeMobile}
        >
          Home
        </Link>

        {isAuthenticated ? (
          <>
            <a href="/blog" className="nav-link">Blog</a>
            <Link
              to="/dashboard"
              className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
              onClick={closeMobile}
            >
              Dashboard
            </Link>
            <Link
              to="/projectss"
              className={`nav-link ${isActive('/projectss') ? 'active' : ''}`}
              onClick={closeMobile}
            >
              Projects
            </Link>

            <Link
              to="/profile"
              className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
              onClick={closeMobile}
            >
              Profile
            </Link>

            <UserInfoMenu />
            <button
              className="btn-logout"
              onClick={() => {
                closeMobile();
                logout('/login');
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/blog" className="nav-link">Blog</a>

            <Link
              to="/login"
              className="btn btn-secondary"
              onClick={closeMobile}
            >
              Login
            </Link>
            <Link to="/register" className="btn" onClick={closeMobile}>
              Register
            </Link>
          </>
        )}
      </div>

      {isMobileOpen && (
        <div className="mobile-backdrop" onClick={closeMobile} />
      )}
    </nav>
  );
}

export default Menu;