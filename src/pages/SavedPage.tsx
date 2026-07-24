import { Link } from 'react-router-dom';
import type { Job } from '../types';
import { JobCard } from '../components/JobCard';

interface SavedPageProps {
  jobs: Job[];
  savedIds: string[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}

export function SavedPage({ jobs, savedIds, isSaved, onToggleSave }: SavedPageProps) {
  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));

  return (
    <div className="page">
      <div className="container">
        <section className="hero" style={{ paddingBottom: 24 }}>
          <h1>Избранные вакансии</h1>
          <p>Ваши сохранённые вакансии для быстрого доступа</p>
        </section>

        {savedJobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">☆</div>
            <h3>Нет избранных вакансий</h3>
            <p>Нажмите на закладку на карточке вакансии, чтобы сохранить её</p>
            <Link to="/" className="btn btn-primary">Смотреть вакансии</Link>
          </div>
        ) : (
          <div className="jobs-grid">
            {savedJobs.map((job) => (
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
