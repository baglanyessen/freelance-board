export type JobType = 'full-time' | 'part-time' | 'project' | 'contract';
export type ExperienceLevel = 'junior' | 'middle' | 'senior' | 'lead';
export type WorkFormat = 'remote' | 'office' | 'hybrid';
export type UserRole = 'employer' | 'freelancer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company?: string;
  createdAt: string;
}

export interface StoredUser extends User {
  passwordHash: string;
}

export interface Job {
  id: string;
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
  postedAt: string;
  applications: number;
  postedBy?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  portfolio: string;
  coverLetter: string;
  submittedAt: string;
}

export interface JobFilters {
  search: string;
  category: string;
  type: JobType | '';
  experience: ExperienceLevel | '';
  format: WorkFormat | '';
  budgetMin: number;
  budgetMax: number;
  sortBy: 'newest' | 'budget-high' | 'budget-low' | 'popular';
}

export const CATEGORIES = [
  'Разработка',
  'Дизайн',
  'Маркетинг',
  'Копирайтинг',
  'Переводы',
  'Аналитика',
  'DevOps',
  'Мобильная разработка',
] as const;

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  'full-time': 'Полная занятость',
  'part-time': 'Частичная занятость',
  project: 'Проект',
  contract: 'Контракт',
};

export const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior',
  lead: 'Lead',
};

export const FORMAT_LABELS: Record<WorkFormat, string> = {
  remote: 'Удалённо',
  office: 'В офисе',
  hybrid: 'Гибрид',
};

export const SORT_LABELS: Record<JobFilters['sortBy'], string> = {
  newest: 'Сначала новые',
  'budget-high': 'Бюджет: по убыванию',
  'budget-low': 'Бюджет: по возрастанию',
  popular: 'Популярные',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  employer: 'Заказчик',
  freelancer: 'Исполнитель',
};
