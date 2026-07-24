import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/auth';
import { ROLE_LABELS } from '../types';

interface HeaderProps {
  savedCount: number;
}

export function Header({ savedCount }: HeaderProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <Logo />
        </Link>

        <nav className="nav">
          <Link to="/" className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}>
            <span>Вакансии</span>
          </Link>

          {user?.role === 'freelancer' && (
            <Link to="/saved" className={`nav-link ${isActive('/saved') ? 'active' : ''}`}>
              <span>Избранное {savedCount > 0 && `(${savedCount})`}</span>
            </Link>
          )}

          {user?.role === 'employer' && (
            <Link to="/post" className="btn btn-primary btn-sm">
              + Разместить
            </Link>
          )}

          {user ? (
            <div className="user-menu" ref={menuRef}>
              <button
                className="user-menu-trigger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
              >
                <span className="user-avatar">{getInitials(user.name)}</span>
                <span className="user-name">{user.name.split(' ')[0]}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M3 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </button>

              {menuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                    <span className="tag tag-format">{ROLE_LABELS[user.role]}</span>
                  </div>
                  <Link to="/profile" className="user-dropdown-item" onClick={() => setMenuOpen(false)}>
                    Мой профиль
                  </Link>
                  {user.role === 'freelancer' && (
                    <Link to="/saved" className="user-dropdown-item" onClick={() => setMenuOpen(false)}>
                      Избранное
                    </Link>
                  )}
                  {user.role === 'employer' && (
                    <Link to="/post" className="user-dropdown-item" onClick={() => setMenuOpen(false)}>
                      Разместить вакансию
                    </Link>
                  )}
                  <button className="user-dropdown-item user-dropdown-logout" onClick={handleLogout}>
                    Выйти
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost btn-sm">Войти</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Регистрация</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
