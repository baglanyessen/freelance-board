import { useMemo } from 'react';
import type { Job, JobFilters } from '../types';

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  let result = [...jobs];

  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (filters.category) {
    result = result.filter((j) => j.category === filters.category);
  }

  if (filters.type) {
    result = result.filter((j) => j.type === filters.type);
  }

  if (filters.experience) {
    result = result.filter((j) => j.experience === filters.experience);
  }

  if (filters.format) {
    result = result.filter((j) => j.format === filters.format);
  }

  if (filters.budgetMin > 0) {
    result = result.filter((j) => j.budget.max >= filters.budgetMin);
  }

  if (filters.budgetMax < 500000) {
    result = result.filter((j) => j.budget.min <= filters.budgetMax);
  }

  switch (filters.sortBy) {
    case 'newest':
      result.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
      break;
    case 'budget-high':
      result.sort((a, b) => b.budget.max - a.budget.max);
      break;
    case 'budget-low':
      result.sort((a, b) => a.budget.min - b.budget.min);
      break;
    case 'popular':
      result.sort((a, b) => b.applications - a.applications);
      break;
  }

  return result;
}

export function useFilteredJobs(jobs: Job[], filters: JobFilters) {
  return useMemo(() => filterJobs(jobs, filters), [jobs, filters]);
}

export function formatBudget(min: number, max: number, currency: string): string {
  const fmt = (n: number) => n.toLocaleString('ru-RU');
  return `${fmt(min)} – ${fmt(max)} ${currency}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Сегодня';
  if (days === 1) return 'Вчера';
  if (days < 7) return `${days} дн. назад`;
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}

export const DEFAULT_FILTERS: JobFilters = {
  search: '',
  category: '',
  type: '',
  experience: '',
  format: '',
  budgetMin: 0,
  budgetMax: 500000,
  sortBy: 'newest',
};
