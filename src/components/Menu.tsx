import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import UserInfoMenu from './UserInfoMenu';

function Menu() {
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  
  // Состояние для открытия/закрытия бокового меню
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 
  // Состояние для мобилки (выезд справа)
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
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

  // --- 2. ВАРИАНТ ДЛЯ АВТОРИЗОВАННЫХ (Sidebar + Mobile) ---
  return (
    <>
      {/* Верхняя тонкая плашка с кнопкой бургера для управления сайдбаром */}
      <header className="app-header">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <div className="header-logo">
           <span>Dashboard</span>
        </div>
        <button className="mobile-burger" onClick={toggleMobile}>
          ☰
        </button>
      </header>

      {/* Основной Сайдбар */}
      <nav className={`sidebar ${isSidebarOpen ? 'expanded' : 'collapsed'} ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
          <Link to="/" className="sidebar-brand">
            <img src="/icon-flash.png" alt="logo" width={32} height={32} />
            {isSidebarOpen && <span>Analog WakaTime</span>}
          </Link>

          <div className="sidebar-links">
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
               <span className="icon">📊</span>
               {isSidebarOpen && <span>Dashboard</span>}
            </Link>
            <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
               <span className="icon">👤</span>
               {isSidebarOpen && <span>Profile</span>}
            </Link>
            <a href="/blog" className="nav-link">
               <span className="icon">📝</span>
               {isSidebarOpen && <span>Blog</span>}
            </a>
          </div>
        </div>

        <div className="sidebar-bottom">
          <UserInfoMenu />
          <button className="btn-logout" onClick={() => logout('/login')}>
            {isSidebarOpen ? 'Logout' : '➞'}
          </button>
        </div>
        
        {/* Кнопка закрытия только для мобилки (выезд справа) */}
        {isMobileOpen && <button className="mobile-close" onClick={toggleMobile}>✕</button>}
      </nav>

      {/* Бэкдроп для мобилки */}
      {isMobileOpen && <div className="mobile-overlay" onClick={toggleMobile} />}
    </>
  );
}

export default Menu;