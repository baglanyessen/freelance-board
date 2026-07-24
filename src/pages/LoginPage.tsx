import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/Logo';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const err = await login(email, password);
    setLoading(false);
    if (err) {
      setError(err);
      return;
    }
    navigate(from, { replace: true });
  };

  const fillDemo = (role: 'employer' | 'freelancer') => {
    setEmail(role === 'employer' ? 'employer@demo.ru' : 'freelancer@demo.ru');
    setPassword('demo123');
  };

  return (
    <div className="auth-layout">
      <div className="auth-panel auth-panel-brand">
        <Logo size={48} />
        <h2>Платформа для профессионалов</h2>
        <p>
          Находите проекты, размещайте заказы и управляйте откликами — всё в одном месте
        </p>
        <div className="auth-features">
          <div className="auth-feature">
            <span className="auth-feature-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <div>
              <strong>Умный поиск</strong>
              <span>Фильтры по навыкам, бюджету и формату</span>
            </div>
          </div>
          <div className="auth-feature">
            <span className="auth-feature-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <div>
              <strong>Безопасность</strong>
              <span>Защищённые аккаунты и история откликов</span>
            </div>
          </div>
          <div className="auth-feature">
            <span className="auth-feature-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            <div>
              <strong>Быстрые отклики</strong>
              <span>Откликайтесь на проекты за минуту</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-panel auth-panel-form">
        <div className="auth-form-wrap">
          <h1>Вход в аккаунт</h1>
          <p className="auth-subtitle">Добро пожаловать! Войдите, чтобы продолжить</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Пароль</label>
              <input
                id="password"
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>

          <div className="auth-demo">
            <span>Демо-аккаунты:</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('employer')}>
              Заказчик
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => fillDemo('freelancer')}>
              Исполнитель
            </button>
          </div>

          <p className="auth-switch">
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
