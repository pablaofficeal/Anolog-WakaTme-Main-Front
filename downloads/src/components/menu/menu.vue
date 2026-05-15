<template>
  <div class="download-layout">
    <h1>h</h1>
  </div>
</template>

<script setup lang="ts">
const downloadItems = [
  { to: '/VsCode', label: 'Download on VS Code Marketplace' },
  { to: '/JetBrains', label: 'Download on JetBrains Marketplace' },
] as const

</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg-primary);
}

.mobile-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 998;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.sidebar {
  width: 280px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 999;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow-y: auto;
}

.sidebar-header {
  padding: 24px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-group {
  padding: 8px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-tree {
  padding: 8px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-label {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nav-select {
  width: 100%;
  padding: 12px 16px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 16px;
}

.nav-select:hover {
  border-color: var(--border-light);
  background-color: var(--bg-hover);
}

.nav-select:focus {
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.2);
}

.nav-select option {
  background: var(--bg-secondary);
  color: var(--text-primary);
  padding: 12px;
}

.nav-tree-toggle {
  width: 100%;
  text-align: left;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
}

.nav-tree-toggle::after {
  content: '';
  position: absolute;
  right: 14px;
  top: 50%;
  width: 8px;
  height: 8px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-50%) rotate(-45deg);
  transition: transform 0.2s ease;
  opacity: 0.9;
}

.nav-tree-toggle:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  transform: translateX(4px);
}

.nav-tree-toggle.open {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.nav-tree-toggle.open::after {
  transform: translateY(-50%) rotate(45deg);
}

.nav-tree-children {
  margin-left: 14px;
  padding-left: 14px;
  border-left: 1px solid rgba(148, 163, 184, 0.22);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-tree-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
  font-size: 13px;
  font-weight: 600;
}

.nav-tree-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  transform: translateX(2px);
}

.nav-tree-item.router-link-active {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.logo-icon {
  width: 42px;
  height: 42px;
  background: var(--gradient-primary);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.sidebar-header h2 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.mobile-close {
  display: none;
  width: 36px;
  height: 36px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-primary);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.mobile-close:hover {
  background: var(--bg-hover);
}

.sidebar-nav {
  flex: 1;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
  font-size: 14px;
  font-weight: 600;
  position: relative;
  overflow: hidden;
}

.nav-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 0;
  background: var(--gradient-primary);
  border-radius: 0 3px 3px 0;
  transition: height 0.3s ease;
}

.nav-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  transform: translateX(4px);
}

.nav-item:hover::before {
  height: 60%;
}

.nav-item.router-link-active {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.nav-item.router-link-active::before {
  height: 60%;
}

.nav-item svg {
  flex-shrink: 0;
}

.sidebar-footer {
  padding: 20px 16px;
  border-top: 1px solid var(--border);
  background: var(--bg-tertiary);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  margin-bottom: 12px;
  border: 1px solid var(--border);
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--gradient-primary);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.user-details {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-email {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.main-content {
  flex: 1;
  margin-left: 280px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  padding: 24px 32px;
  position: sticky;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 20px;
}

.mobile-menu-btn {
  display: none;
  width: 40px;
  height: 40px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-primary);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  flex-shrink: 0;
}

.mobile-menu-btn:hover {
  background: var(--bg-hover);
  border-color: var(--border-light);
}

.header-content {
  flex: 1;
}

.main-header h1 {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.main-header p {
  color: var(--text-secondary);
  font-size: 14px;
}

.main-body {
  padding: 32px;
  flex: 1;
}

@media (max-width: 768px) {
  .mobile-overlay {
    display: block;
    opacity: 0;
    pointer-events: none;
  }

  .mobile-overlay {
    opacity: 1;
    pointer-events: all;
  }

  .sidebar {
    transform: translateX(-100%);
    box-shadow: none;
  }

  .sidebar.mobile-open {
    transform: translateX(0);
    box-shadow: var(--shadow-xl);
  }

  .mobile-close {
    display: flex;
  }

  .main-content {
    margin-left: 0;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .main-header {
    padding: 16px 20px;
  }

  .main-header h1 {
    font-size: 22px;
  }

  .main-body {
    padding: 20px 16px;
  }
}

@media (max-width: 480px) {
  .sidebar {
    width: 85vw;
    max-width: 300px;
  }

  .sidebar-header {
    padding: 20px 16px;
  }

  .logo-icon {
    width: 36px;
    height: 36px;
  }

  .sidebar-header h2 {
    font-size: 16px;
  }

  .sidebar-nav {
    padding: 16px 12px;
  }

  .nav-item {
    padding: 12px 14px;
    font-size: 13px;
  }

  .main-header {
    padding: 14px 16px;
  }

  .main-header h1 {
    font-size: 20px;
  }

  .main-header p {
    font-size: 13px;
  }

  .main-body {
    padding: 16px 12px;
  }

  .user-info {
    padding: 10px;
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }

  .user-name {
    font-size: 13px;
  }

  .user-email {
    font-size: 11px;
  }
}

@media (max-width: 768px) and (orientation: landscape) {
  .sidebar {
    width: 260px;
  }

  .sidebar-nav {
    padding: 12px;
  }

  .nav-item {
    padding: 10px 12px;
  }
}
</style>