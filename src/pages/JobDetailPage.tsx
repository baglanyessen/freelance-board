import { Link, useParams, useNavigate } from 'react-router-dom';
import type { Job } from '../types';
import {
  JOB_TYPE_LABELS,
  EXPERIENCE_LABELS,
  FORMAT_LABELS,
} from '../types';
import { formatBudget, formatDate } from '../utils/filters';
import { useAuth } from '../context/AuthContext';

interface JobDetailPageProps {
  getJob: (id: string) => Job | undefined;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  hasApplied: (id: string) => boolean;
}

export function JobDetailPage({
  getJob,
  isSaved,
  onToggleSave,
  hasApplied,
}: JobDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const job = id ? getJob(id) : undefined;

  if (!job) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">😕</div>
            <h3>Вакансия не найдена</h3>
            <p>Возможно, она была удалена или ссылка неверна</p>
            <Link to="/" className="btn btn-primary">На главную</Link>
          </div>
        </div>
      </div>
    );
  }

  const applied = hasApplied(job.id);
  const saved = isSaved(job.id);

  return (
    <div className="page">
      <div className="container job-detail">
        <button className="job-detail-back" onClick={() => navigate(-1)}>
          ← Назад к списку
        </button>

        <div className="job-detail-header">
          <h1 className="job-detail-title">{job.title}</h1>
          <p className="job-detail-company">{job.company}</p>

          <div className="job-detail-meta">
            <span className="meta-item">📍 {job.location}</span>
            <span className="meta-item">📅 {formatDate(job.postedAt)}</span>
            <span className="meta-item">👥 {job.applications} откликов</span>
          </div>

          <div className="job-card-tags">
            <span className="tag">{job.category}</span>
            <span className="tag tag-format">{FORMAT_LABELS[job.format]}</span>
            <span className="tag tag-type">{JOB_TYPE_LABELS[job.type]}</span>
            <span className="tag">{EXPERIENCE_LABELS[job.experience]}</span>
          </div>

          <p className="job-detail-budget">
            {formatBudget(job.budget.min, job.budget.max, job.budget.currency)}
          </p>

          <div className="job-detail-actions">
            {user?.role === 'freelancer' ? (
              applied ? (
                <button className="btn btn-secondary btn-lg" disabled>
                  ✓ Вы уже откликнулись
                </button>
              ) : (
                <Link to={`/apply/${job.id}`} className="btn btn-primary btn-lg">
                  Откликнуться
                </Link>
              )
            ) : user?.role === 'employer' ? (
              <span className="auth-hint">Отклики доступны исполнителям</span>
            ) : (
              <Link to="/login" state={{ from: `/apply/${job.id}` }} className="btn btn-primary btn-lg">
                Войти, чтобы откликнуться
              </Link>
            )}

            {user?.role === 'freelancer' ? (
              <button
                className={`btn btn-secondary btn-lg ${saved ? 'saved' : ''}`}
                onClick={() => onToggleSave(job.id)}
              >
                {saved ? '★ В избранном' : '☆ В избранное'}
              </button>
            ) : !user ? (
              <Link to="/login" state={{ from: `/job/${job.id}` }} className="btn btn-secondary btn-lg">
                Войти для сохранения
              </Link>
            ) : null}
          </div>
        </div>

        <div className="job-detail-body">
          <h3>Описание</h3>
          <p>{job.description}</p>

          <h3>Требуемые навыки</h3>
          <div className="skills-list">
            {job.skills.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
