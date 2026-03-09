// Menu.tsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Menu() {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);
  const closeMobile = () => setIsMobileOpen(false);

  // Закрытие по клику вне меню (на overlay)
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

  // Пока заглушка — потом замени на реальную авторизацию (context / zustand / redux / cookies и т.д.)
  const isAuthenticated = false; // ← здесь должна быть реальная проверка
  const user = {
    name: 'Pavlo Horoshko',
    avatar: null, // или 'https://example.com/avatar.jpg'
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`navbar ${isMobileOpen ? 'open' : ''}`}>
      <div className="navbar-content">
        {/* Логотип и название — всегда видны */}
        <Link to="/" className="navbar-brand" onClick={closeMobile}>
          <img
            src="/icon-flash.png" // положи файл в public/
            alt="logo"
            width={32}
            height={32}
          />
          <span>Analog WakaTime</span>
        </Link>

        {/* Бургер — виден только на мобильных */}
        <button
          className="burger-btn"
          onClick={toggleMobile}
          aria-expanded={isMobileOpen}
          aria-label="Открыть/закрыть меню"
        >
          {isMobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Мобильное меню (slide справа) */}
      <div className={`navbar-nav ${isMobileOpen ? 'open' : ''}`}>
        {/* Шапка мобильного меню */}
        <div className="mobile-header">
          <div className="mobile-logo">
            <img
              src="/icon-flash.png"
              alt="logo"
              width={40}
              height={40}
            />
            <span>Analog-WakaTime</span>
          </div>
          <button className="close-btn" onClick={closeMobile}>
            ✕
          </button>
        </div>

        {/* Основные ссылки */}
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
            <Link
              to="/support"
              className={`nav-link ${isActive('/support') ? 'active' : ''}`}
              onClick={closeMobile}
            >
              Support
            </Link>

            {/* Блок пользователя */}
            <div className="user-menu">
              <div className="user-info">
                {user.avatar ? (
                  <img src={user.avatar} alt="avatar" className="user-avatar" />
                ) : (
                  <div className="user-avatar-placeholder" />
                )}
                <span className="user-name">{user.name || 'User'}</span>
              </div>
              <button
                className="btn-logout"
                onClick={() => {
                  // здесь логика выхода
                  console.log('Logout');
                  closeMobile();
                }}
              >
                logout
              </button>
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
            <Link to="/register" className="btn" onClick={closeMobile}>
              Register
            </Link>
          </>
        )}
      </div>

      {/* Затемнение фона при открытом меню */}
      {isMobileOpen && (
        <div className="mobile-backdrop" onClick={closeMobile} />
      )}
    </nav>
  );
}

export default Menu;