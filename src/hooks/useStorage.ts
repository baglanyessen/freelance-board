import { useState, useEffect, useCallback } from 'react';
import type { Job, Application } from '../types';
import { SEED_JOBS } from '../data/seedJobs';
import { useAuth } from '../context/AuthContext';

const JOBS_KEY = 'freelance_jobs';
const APPLICATIONS_KEY = 'freelance_applications';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

function savedKey(userId: string) {
  return `freelance_saved_${userId}`;
}

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>(() =>
    loadFromStorage(JOBS_KEY, SEED_JOBS)
  );

  useEffect(() => {
    saveToStorage(JOBS_KEY, jobs);
  }, [jobs]);

  const addJob = useCallback(
    (job: Omit<Job, 'id' | 'postedAt' | 'applications'>, postedBy?: string) => {
      const newJob: Job = {
        ...job,
        id: crypto.randomUUID(),
        postedAt: new Date().toISOString(),
        applications: 0,
        postedBy,
      };
      setJobs((prev) => [newJob, ...prev]);
      return newJob;
    },
    []
  );

  const getJob = useCallback(
    (id: string) => jobs.find((j) => j.id === id),
    [jobs]
  );

  const incrementApplications = useCallback((jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, applications: j.applications + 1 } : j
      )
    );
  }, []);

  return { jobs, addJob, getJob, incrementApplications };
}

export function useSavedJobs() {
  const { user } = useAuth();
  const userId = user?.id;

  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    if (userId) {
      setSavedIds(loadFromStorage(savedKey(userId), []));
    } else {
      setSavedIds([]);
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      saveToStorage(savedKey(userId), savedIds);
    }
  }, [savedIds, userId]);

  const toggleSave = useCallback((jobId: string) => {
    setSavedIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  }, []);

  const isSaved = useCallback(
    (jobId: string) => savedIds.includes(jobId),
    [savedIds]
  );

  return { savedIds, toggleSave, isSaved };
}

export function useApplications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>(() =>
    loadFromStorage(APPLICATIONS_KEY, [])
  );

  useEffect(() => {
    saveToStorage(APPLICATIONS_KEY, applications);
  }, [applications]);

  const submitApplication = useCallback(
    (
      app: Omit<Application, 'id' | 'submittedAt' | 'userId'>,
      onJobApplied?: (jobId: string) => void
    ) => {
      if (!user) return null;
      const newApp: Application = {
        ...app,
        userId: user.id,
        id: crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
      };
      setApplications((prev) => [newApp, ...prev]);
      onJobApplied?.(app.jobId);
      return newApp;
    },
    [user]
  );

  const hasApplied = useCallback(
    (jobId: string) => {
      if (!user) return false;
      return applications.some((a) => a.jobId === jobId && a.userId === user.id);
    },
    [applications, user]
  );

  const userApplications = applications.filter((a) => a.userId === user?.id);

  return { applications: userApplications, allApplications: applications, submitApplication, hasApplied };
}
