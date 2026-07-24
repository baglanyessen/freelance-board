import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Job } from '../types';
import { useAuth } from '../context/AuthContext';

interface ApplyPageProps {
  getJob: (id: string) => Job | undefined;
  onSubmit: (app: {
    jobId: string;
    jobTitle: string;
    name: string;
    email: string;
    phone: string;
    portfolio: string;
    coverLetter: string;
  }) => void;
  hasApplied: (id: string) => boolean;
}

export function ApplyPage({ getJob, onSubmit, hasApplied }: ApplyPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const job = id ? getJob(id) : undefined;
  const [success, setSuccess] = useState(false);

  if (!job) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">😕</div>
            <h3>Вакансия не найдена</h3>
            <Link to="/" className="btn btn-primary">На главную</Link>
          </div>
        </div>
      </div>
    );
  }

  if (hasApplied(job.id)) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">✓</div>
            <h3>Вы уже откликнулись</h3>
            <p>На вакансию «{job.title}» уже отправлен отклик</p>
            <Link to={`/job/${job.id}`} className="btn btn-secondary">Вернуться к вакансии</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    onSubmit({
      jobId: job.id,
      jobTitle: job.title,
      name: fd.get('name') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string,
      portfolio: fd.get('portfolio') as string,
      coverLetter: fd.get('coverLetter') as string,
    });

    setSuccess(true);
    setTimeout(() => navigate(`/job/${job.id}`), 2500);
  };

  return (
    <div className="page">
      <div className="container form-page">
        <h1>Отклик на вакансию</h1>
        <p>
          <strong>{job.title}</strong> — {job.company}
        </p>

        {success && (
          <div className="success-banner">
            ✓ Отклик успешно отправлен! Перенаправляем...
          </div>
        )}

        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Имя и фамилия *</label>
              <input className="form-input" id="name" name="name" required placeholder="Иван Иванов" defaultValue={user?.name} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input className="form-input" id="email" name="email" type="email" required placeholder="ivan@example.com" defaultValue={user?.email} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Телефон</label>
              <input className="form-input" id="phone" name="phone" type="tel" placeholder="+7 (999) 123-45-67" />
            </div>
            <div className="form-group">
              <label htmlFor="portfolio">Портфолио / GitHub</label>
              <input className="form-input" id="portfolio" name="portfolio" type="url" placeholder="https://github.com/username" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="coverLetter">Сопроводительное письмо *</label>
            <textarea
              className="form-textarea"
              id="coverLetter"
              name="coverLetter"
              required
              placeholder="Расскажите, почему вы подходите на эту позицию..."
              style={{ minHeight: 160 }}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg">Отправить отклик</button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigate(-1)}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
