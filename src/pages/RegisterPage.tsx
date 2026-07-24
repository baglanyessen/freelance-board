import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/Logo';
import type { UserRole } from '../types';
import { ROLE_LABELS } from '../types';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('freelancer');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const err = await register({
      email,
      password,
      name,
      role,
      company: role === 'employer' ? company : undefined,
    });
    setLoading(false);
    if (err) {
      setError(err);
      return;
    }
    navigate('/', { replace: true });
  };

  return (
    <div className="auth-layout">
      <div className="auth-panel auth-panel-brand">
        <Logo size={48} />
        <h2>Начните за 2 минуты</h2>
        <p>
          Создайте аккаунт как заказчик или исполнитель и получите доступ ко всем возможностям платформы
        </p>
        <div className="auth-stats">
          <div><strong>2 400+</strong><span>исполнителей</span></div>
          <div><strong>850+</strong><span>компаний</span></div>
          <div><strong>12K+</strong><span>проектов</span></div>
        </div>
      </div>

      <div className="auth-panel auth-panel-form">
        <div className="auth-form-wrap">
          <h1>Регистрация</h1>
          <p className="auth-subtitle">Создайте бесплатный аккаунт</p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Тип аккаунта</label>
              <div className="role-picker">
                {(['freelancer', 'employer'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`role-option ${role === r ? 'active' : ''}`}
                    onClick={() => setRole(r)}
                  >
                    <span className="role-option-icon">
                      {r === 'freelancer' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3" />
                        </svg>
                      )}
                    </span>
                    <span className="role-option-label">{ROLE_LABELS[r]}</span>
                    <span className="role-option-desc">
                      {r === 'freelancer' ? 'Ищу проекты' : 'Ищу специалистов'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="name">Имя и фамилия</label>
              <input
                id="name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Иван Иванов"
                required
              />
            </div>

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
              />
            </div>

            {role === 'employer' && (
              <div className="form-group">
                <label htmlFor="company">Компания</label>
                <input
                  id="company"
                  className="form-input"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Название компании"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="password">Пароль</label>
              <input
                id="password"
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 6 символов"
                required
                minLength={6}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
              {loading ? 'Создание...' : 'Создать аккаунт'}
            </button>
          </form>

          <p className="auth-switch">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
