import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JobType, ExperienceLevel, WorkFormat } from '../types';
import { CATEGORIES, JOB_TYPE_LABELS, EXPERIENCE_LABELS, FORMAT_LABELS } from '../types';

interface PostJobPageProps {
  onSubmit: (job: {
    title: string;
    company: string;
    description: string;
    category: string;
    budget: { min: number; max: number; currency: string };
    type: JobType;
    experience: ExperienceLevel;
    format: WorkFormat;
    skills: string[];
    location: string;
  }) => void;
  defaultCompany?: string;
}

export function PostJobPage({ onSubmit, defaultCompany }: PostJobPageProps) {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    onSubmit({
      title: fd.get('title') as string,
      company: fd.get('company') as string,
      description: fd.get('description') as string,
      category: fd.get('category') as string,
      budget: {
        min: Number(fd.get('budgetMin')),
        max: Number(fd.get('budgetMax')),
        currency: '₽',
      },
      type: fd.get('type') as JobType,
      experience: fd.get('experience') as ExperienceLevel,
      format: fd.get('format') as WorkFormat,
      skills: (fd.get('skills') as string).split(',').map((s) => s.trim()).filter(Boolean),
      location: fd.get('location') as string,
    });

    setSuccess(true);
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="page">
      <div className="container form-page">
        <h1>Разместить вакансию</h1>
        <p>Заполните форму, чтобы опубликовать новую вакансию на бирже</p>

        {success && (
          <div className="success-banner">
            ✓ Вакансия успешно опубликована! Перенаправляем...
          </div>
        )}

        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Название вакансии *</label>
            <input className="form-input" id="title" name="title" required placeholder="Frontend-разработчик React" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Компания *</label>
              <input className="form-input" id="company" name="company" required placeholder="Название компании" defaultValue={defaultCompany} />
            </div>
            <div className="form-group">
              <label htmlFor="location">Локация *</label>
              <input className="form-input" id="location" name="location" required placeholder="Москва / Удалённо" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Описание *</label>
            <textarea
              className="form-textarea"
              id="description"
              name="description"
              required
              placeholder="Подробное описание вакансии, требования, условия..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Категория *</label>
              <select className="filter-select" id="category" name="category" required>
                <option value="">Выберите категорию</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="type">Тип занятости *</label>
              <select className="filter-select" id="type" name="type" required>
                {Object.entries(JOB_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="experience">Уровень *</label>
              <select className="filter-select" id="experience" name="experience" required>
                {Object.entries(EXPERIENCE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="format">Формат работы *</label>
              <select className="filter-select" id="format" name="format" required>
                {Object.entries(FORMAT_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="budgetMin">Бюджет от (₽) *</label>
              <input className="form-input" id="budgetMin" name="budgetMin" type="number" required min={0} placeholder="50000" />
            </div>
            <div className="form-group">
              <label htmlFor="budgetMax">Бюджет до (₽) *</label>
              <input className="form-input" id="budgetMax" name="budgetMax" type="number" required min={0} placeholder="150000" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="skills">Навыки *</label>
            <input className="form-input" id="skills" name="skills" required placeholder="React, TypeScript, CSS (через запятую)" />
            <p className="hint">Перечислите навыки через запятую</p>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg">Опубликовать</button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigate('/')}>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
