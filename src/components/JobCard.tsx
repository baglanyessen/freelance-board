import { Link } from 'react-router-dom';
import type { Job } from '../types';
import {
  JOB_TYPE_LABELS,
  EXPERIENCE_LABELS,
  FORMAT_LABELS,
} from '../types';
import { formatBudget, formatDate } from '../utils/filters';
import { useAuth } from '../context/AuthContext';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export function JobCard({ job, isSaved, onToggleSave }: JobCardProps) {
  const { user } = useAuth();

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (user?.role === 'freelancer') {
      onToggleSave(job.id);
    }
  };

  return (
    <Link to={`/job/${job.id}`} className="job-card">
      <div className="job-card-header">
        <div>
          <h3 className="job-card-title">{job.title}</h3>
          <p className="job-card-company">{job.company}</p>
        </div>
        {user?.role === 'freelancer' ? (
          <button
            className={`save-btn btn-icon ${isSaved ? 'saved' : ''}`}
            onClick={handleSave}
            aria-label={isSaved ? 'Убрать из избранного' : 'Сохранить'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </button>
        ) : !user ? (
          <Link
            to="/login"
            className="save-btn btn-icon"
            onClick={(e) => e.stopPropagation()}
            aria-label="Войти для сохранения"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </Link>
        ) : null}
      </div>

      <p className="job-card-budget">
        {formatBudget(job.budget.min, job.budget.max, job.budget.currency)}
      </p>

      <p className="job-card-desc">{job.description}</p>

      <div className="job-card-tags">
        <span className="tag">{job.category}</span>
        <span className="tag tag-format">{FORMAT_LABELS[job.format]}</span>
        <span className="tag tag-type">{JOB_TYPE_LABELS[job.type]}</span>
        <span className="tag">{EXPERIENCE_LABELS[job.experience]}</span>
      </div>

      <div className="job-card-footer">
        <div className="job-card-skills">
          {job.skills.slice(0, 3).map((s) => (
            <span key={s} className="skill-pill">{s}</span>
          ))}
          {job.skills.length > 3 && (
            <span className="skill-pill">+{job.skills.length - 3}</span>
          )}
        </div>
        <span>{formatDate(job.postedAt)}</span>
      </div>
    </Link>
  );
}
