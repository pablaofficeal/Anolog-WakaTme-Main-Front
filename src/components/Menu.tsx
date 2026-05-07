import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import UserInfoMenu from './UserInfoMenu';

function Menu() {
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  // --- 1. ВАРИАНТ ДЛЯ ГОСТЕЙ (Лендинг, Логин, Регистрация) ---
  if (!isAuthenticated) {
    return (
      <nav className="navbar landing-nav">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <img src="/icon-flash.png" alt="logo" width={32} height={32} />
            <span>Analog WakaTime</span>
          </Link>
          
          <div className="nav-links-horizontal">
            <a href="/blog" className="nav-link">Blog</a>
            <Link to="/login" className="btn btn-secondary">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </div>
        </div>
      </nav>
    );
  }

  // --- 2. ВАРИАНТ ДЛЯ АВТОРИЗОВАННЫХ (Sidebar слева + Mobile справа) ---
  return (
    <>
      {/* Верхняя плашка */}
      <header className="app-header">
        <div></div>
        <div className="header-logo">
           Dashboard
        </div>
        <a href="#" className="mobile-burger" onClick={(event) => { event.preventDefault(); toggleMobile(); }}>
          ☰
        </a>
      </header>

      {/* Сайдбар - ВСЕГДА ВИДИМ НА ДЕСКТОПЕ */}
      <nav className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
          <Link to="/" className="sidebar-brand">
            <img src="/icon-flash.png" alt="logo" width={32} height={32} />
            <span>Analog WakaTime</span>
          </Link>

          <div className="sidebar-links">
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
               <span className="icon">📊</span>
               <span>Dashboard</span>
            </Link>
            <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
               <span className="icon">👤</span>
               <span>Profile</span>
            </Link>
            <a href="/blog" className="nav-link">
               <span className="icon">📝</span>
               <span>Blog</span>
            </a>
          </div>
        </div>

        <div className="sidebar-bottom">
          <UserInfoMenu />
          <a href="#" className="nav-link logout-link" onClick={(event) => { event.preventDefault(); logout('/login'); }}>
            <span className="icon">⏻</span>
            <span>Logout</span>
          </a>
        </div>
        
        {/* Кнопка закрытия только для мобилки */}
        {isMobileOpen && <a href="#" className="mobile-close" onClick={(event) => { event.preventDefault(); toggleMobile(); }}>✕</a>}
      </nav>

      {/* Бэкдроп для мобилки */}
      {isMobileOpen && <div className="mobile-overlay" onClick={toggleMobile} />}
    </>
  );
}

export default Menu;