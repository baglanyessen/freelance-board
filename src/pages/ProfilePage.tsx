import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Job, Application } from '../types';
import { ROLE_LABELS } from '../types';
import { getInitials } from '../utils/auth';
import { formatDate, formatBudget } from '../utils/filters';

interface ProfilePageProps {
  jobs: Job[];
  applications: Application[];
}

export function ProfilePage({ jobs, applications }: ProfilePageProps) {
  const { user, logout } = useAuth();
  if (!user) return null;

  const myJobs = jobs.filter((j) => j.postedBy === user.id);
  const myApplications = applications.filter((a) => a.userId === user.id);

  return (
    <div className="page">
      <div className="container profile-page">
        <div className="profile-header">
          <div className="profile-avatar">{getInitials(user.name)}</div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <div className="profile-badges">
              <span className="tag">{ROLE_LABELS[user.role]}</span>
              {user.company && <span className="tag tag-type">{user.company}</span>}
            </div>
          </div>
          <button className="btn btn-secondary" onClick={logout}>
            Выйти
          </button>
        </div>

        {user.role === 'employer' ? (
          <section className="profile-section">
            <div className="profile-section-header">
              <h2>Мои вакансии</h2>
              <Link to="/post" className="btn btn-primary btn-sm">+ Новая</Link>
            </div>
            {myJobs.length === 0 ? (
              <div className="profile-empty">
                <p>Вы ещё не разместили вакансии</p>
                <Link to="/post" className="btn btn-primary">Разместить вакансию</Link>
              </div>
            ) : (
              <div className="profile-list">
                {myJobs.map((job) => (
                  <Link key={job.id} to={`/job/${job.id}`} className="profile-list-item">
                    <div>
                      <strong>{job.title}</strong>
                      <span>{formatDate(job.postedAt)} · {job.applications} откликов</span>
                    </div>
                    <span className="profile-list-budget">
                      {formatBudget(job.budget.min, job.budget.max, job.budget.currency)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section className="profile-section">
            <div className="profile-section-header">
              <h2>Мои отклики</h2>
              <Link to="/" className="btn btn-secondary btn-sm">Найти проекты</Link>
            </div>
            {myApplications.length === 0 ? (
              <div className="profile-empty">
                <p>Вы ещё не откликались на вакансии</p>
                <Link to="/" className="btn btn-primary">Смотреть вакансии</Link>
              </div>
            ) : (
              <div className="profile-list">
                {myApplications.map((app) => (
                  <Link key={app.id} to={`/job/${app.jobId}`} className="profile-list-item">
                    <div>
                      <strong>{app.jobTitle}</strong>
                      <span>Отправлено {formatDate(app.submittedAt)}</span>
                    </div>
                    <span className="tag tag-format">Отправлен</span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
