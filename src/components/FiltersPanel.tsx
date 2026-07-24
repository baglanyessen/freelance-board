import type { JobFilters } from '../types';
import {
  CATEGORIES,
  JOB_TYPE_LABELS,
  EXPERIENCE_LABELS,
  FORMAT_LABELS,
  SORT_LABELS,
} from '../types';

interface FiltersPanelProps {
  filters: JobFilters;
  onChange: (filters: JobFilters) => void;
  onReset: () => void;
}

export function FiltersPanel({ filters, onChange, onReset }: FiltersPanelProps) {
  const update = (patch: Partial<JobFilters>) =>
    onChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.category ||
    filters.type ||
    filters.experience ||
    filters.format ||
    filters.budgetMin > 0 ||
    filters.budgetMax < 500000;

  return (
    <div className="filters-panel">
      <div className="filters-header">
        <h3>🔍 Фильтры</h3>
        {hasActiveFilters && (
          <button className="btn btn-ghost btn-sm" onClick={onReset}>
            Сбросить
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label>Категория</label>
          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => update({ category: e.target.value })}
          >
            <option value="">Все категории</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Тип занятости</label>
          <select
            className="filter-select"
            value={filters.type}
            onChange={(e) => update({ type: e.target.value as JobFilters['type'] })}
          >
            <option value="">Любой</option>
            {Object.entries(JOB_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Опыт</label>
          <select
            className="filter-select"
            value={filters.experience}
            onChange={(e) => update({ experience: e.target.value as JobFilters['experience'] })}
          >
            <option value="">Любой</option>
            {Object.entries(EXPERIENCE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Формат работы</label>
          <select
            className="filter-select"
            value={filters.format}
            onChange={(e) => update({ format: e.target.value as JobFilters['format'] })}
          >
            <option value="">Любой</option>
            {Object.entries(FORMAT_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Бюджет от (₽)</label>
          <input
            type="number"
            className="form-input"
            value={filters.budgetMin || ''}
            placeholder="0"
            onChange={(e) => update({ budgetMin: Number(e.target.value) || 0 })}
          />
        </div>

        <div className="filter-group">
          <label>Бюджет до (₽)</label>
          <input
            type="number"
            className="form-input"
            value={filters.budgetMax === 500000 ? '' : filters.budgetMax}
            placeholder="500 000"
            onChange={(e) => update({ budgetMax: Number(e.target.value) || 500000 })}
          />
        </div>

        <div className="filter-group">
          <label>Сортировка</label>
          <select
            className="filter-select"
            value={filters.sortBy}
            onChange={(e) => update({ sortBy: e.target.value as JobFilters['sortBy'] })}
          >
            {Object.entries(SORT_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
