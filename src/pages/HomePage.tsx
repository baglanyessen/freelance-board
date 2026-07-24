import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Job, JobFilters } from '../types';
import { JobCard } from '../components/JobCard';
import { FiltersPanel } from '../components/FiltersPanel';
import { useFilteredJobs, DEFAULT_FILTERS } from '../utils/filters';
import { useAuth } from '../context/AuthContext';

interface HomePageProps {
  jobs: Job[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

export function HomePage({ jobs, isSaved, onToggleSave }: HomePageProps) {
  const { user } = useAuth();
  const [filters, setFilters] = useState<JobFilters>(DEFAULT_FILTERS);
  const filtered = useFilteredJobs(jobs, filters);

  return (
    <div className="page">
      <div className="container">
        {!user && (
          <div className="guest-banner">
            <div className="guest-banner-text">
              <strong>Войдите или зарегистрируйтесь</strong>
              <span>чтобы откликаться на проекты, сохранять вакансии и размещать заказы</span>
            </div>
            <div className="guest-banner-actions">
              <Link to="/login" className="btn btn-secondary btn-sm">Войти</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Регистрация</Link>
            </div>
          </div>
        )}

        <section className="hero">
          <h1>Найди идеальный проект</h1>
          <p>
            Биржа фриланса с лучшими заказами в IT, дизайне, маркетинге и других сферах
          </p>

          <div className="search-bar">
            <div className="search-input-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                className="search-input"
                type="text"
                placeholder="Поиск по названию, компании, навыкам..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">{jobs.length}</div>
              <div className="hero-stat-label">активных вакансий</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">8</div>
              <div className="hero-stat-label">категорий</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">удалённых</div>
            </div>
          </div>
        </section>

        <FiltersPanel
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        <div className="jobs-header">
          <p className="jobs-count">
            Найдено: <strong>{filtered.length}</strong> {pluralize(filtered.length, 'вакансия', 'вакансии', 'вакансий')}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить параметры поиска или сбросить фильтры</p>
            <button
              className="btn btn-secondary"
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="jobs-grid">
            {filtered.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={isSaved(job.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function pluralize(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 19) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}
