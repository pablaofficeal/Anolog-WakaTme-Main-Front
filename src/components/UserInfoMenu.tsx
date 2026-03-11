import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { type AuthUser, useAuth } from '../lib/useAuth';
import { getUserAvatar } from '../lib/user-avatar';

const getUserName = (user: AuthUser | null) => {
  if (!user) {
    return 'User';
  }

  const name = user.name;

  return typeof name === 'string' && name.trim() ? name : 'User';
};

function UserInfoMenu() {
  const { user, logout } = useAuth();
  const userName = useMemo(() => getUserName(user), [user]);
  const isActive = (path: string) => location.pathname === path;
  const avatarUrl = useMemo(() => getUserAvatar(user), [user]);



  return (
    <div className="user-menu">
      <div className="user-info">
        <div className="user-avatar">
          <img src={avatarUrl} alt="Avatar" loading="lazy" />
        </div>
        <span className="user-name">{userName}</span>
      </div>
    </div>
  );
};
export default UserInfoMenu;
