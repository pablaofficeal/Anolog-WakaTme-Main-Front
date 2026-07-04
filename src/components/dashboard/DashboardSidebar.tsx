import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../lib/useAuth'
import logo from '../../assets/icon/lllll/icon-flash.webp'
import documentation from '../../assets/icon/lllll/menu/documentation.webp'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'grid', match: 'dashboard' },
  { to: '/projectss', label: 'Projects', icon: 'folder', match: 'projectss' },
  { to: '/blog', label: 'Blogs', icon: 'chart', match: 'blog' },
  { to: '/profile', label: 'Profile', icon: 'user', match: 'profile' },
  { to: '/settings', label: 'Settings', icon: 'settings', match: 'settings' },
  // { to: '/team/dashboard', label: 'Team Dashboard', icon: 'team', match: 'team' },
] as const

interface DashboardSidebarProps {
  isOpen?: boolean
  onToggle?: () => void
}

function NavIcon({ name }: { name: (typeof NAV_ITEMS)[number]['icon'] }) {
  if (name === 'grid') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </svg>
    )
  }

  if (name === 'folder') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H9l2 2h6.5A2.5 2.5 0 0 1 20 9.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17V7.5Z" />
      </svg>
    )
  }

  if (name === 'chart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" />
      </svg>
    )
  }

  if (name === 'user') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M6 19c1.2-3 3.4-4.5 6-4.5s4.8 1.5 6 4.5" />
      </svg>
    )
  }
    
  return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" />
        </svg>
      )
  
}

function DashboardSidebar({ isOpen = true, onToggle }: DashboardSidebarProps) {
  const location = useLocation()
  const { logout } = useAuth()

  const isActive = (match: (typeof NAV_ITEMS)[number]['match']) => {
    if (match === 'dashboard') {
      return location.pathname === '/dashboard'
    }
    if (match === 'projectss') {
      return location.pathname === '/projectss'
    }
    if (match === 'blog') return location.pathname === '/blog'
    if (match === 'profile') return location.pathname === '/profile'
    {/* if (match === 'team') return location.pathname === '/team/dashboard'*/}
    return location.pathname === '/settings' || location.pathname.startsWith('/settings/')
  }

  return (
    <aside className={`dashboard-sidebar ${!isOpen ? 'sidebar-closed' : ''}`}>
      <div className="dashboard-sidebar__header">
        <Link className="dashboard-sidebar__brand" to="/">
          <img src={logo} alt="Analog WakaTime logo" className="analog-wakatime-logo" />
          <span>Analog WakaTime</span>
        </Link>
        <button 
          className="sidebar-toggle-btn"
          onClick={onToggle}
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      <nav className="dashboard-sidebar__nav" aria-label="Dashboard navigation">
        {NAV_ITEMS.map((item) => (
          <Link
            key={`${item.to}-${item.label}`}
            className={`dashboard-sidebar__link ${isActive(item.match) ? 'is-active' : ''}`}
            to={item.to}
          >
            <span className="dashboard-sidebar__link-icon">
              <NavIcon name={item.icon} />
            </span>
            <span className="dashboard-sidebar__link-text">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="dashboard-sidebar__footer">
        <a className="dashboard-sidebar__link" href="/faq">
          <span className="dashboard-sidebar__link-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M9.5 9.5a2.7 2.7 0 0 1 4.8 1.4c0 2-2.3 2.4-2.3 4.1" />
              <circle cx="12" cy="17.2" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="dashboard-sidebar__link-text">Support</span>
        </a>
        <button
          className="dashboard-sidebar__link dashboard-sidebar__logout"
          type="button"
          onClick={() => logout('/login')}
        >
          <span className="dashboard-sidebar__link-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 6V5a2 2 0 0 1 2-2h5v16h-5a2 2 0 0 1-2-2v-1" />
              <path d="M14 12H4M7.5 8.5 4 12l3.5 3.5" />
            </svg>
          </span>
          <span className="dashboard-sidebar__link-text">Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default DashboardSidebar