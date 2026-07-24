import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { User, UserRole, StoredUser } from '../types';
import { hashPassword, validateEmail, validatePassword } from '../utils/auth';

const USERS_KEY = 'freelance_users';
const SESSION_KEY = 'freelance_session';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  register: (data: {
    email: string;
    password: string;
    name: string;
    role: UserRole;
    company?: string;
  }) => Promise<string | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function seedDemoUsers() {
  const users = loadUsers();
  if (users.length > 0) return;

  const demo: Array<Omit<StoredUser, 'id' | 'createdAt'>> = [
    {
      email: 'employer@demo.ru',
      name: 'Алексей Петров',
      role: 'employer',
      company: 'TechFlow Studio',
      passwordHash: await hashPassword('demo123'),
    },
    {
      email: 'freelancer@demo.ru',
      name: 'Мария Соколова',
      role: 'freelancer',
      passwordHash: await hashPassword('demo123'),
    },
  ];

  saveUsers(
    demo.map((u) => ({
      ...u,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }))
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedDemoUsers().then(() => {
      setUser(loadSession());
      setLoading(false);
    });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    if (!validateEmail(normalized)) return 'Некорректный email';

    const users = loadUsers();
    const found = users.find((u) => u.email === normalized);
    if (!found) return 'Пользователь не найден';

    const hash = await hashPassword(password);
    if (hash !== found.passwordHash) return 'Неверный пароль';

    const { passwordHash: _, ...sessionUser } = found;
    setUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return null;
  }, []);

  const register = useCallback(
    async (data: {
      email: string;
      password: string;
      name: string;
      role: UserRole;
      company?: string;
    }) => {
      const email = data.email.trim().toLowerCase();
      if (!validateEmail(email)) return 'Некорректный email';
      const pwErr = validatePassword(data.password);
      if (pwErr) return pwErr;
      if (!data.name.trim()) return 'Введите имя';

      const users = loadUsers();
      if (users.some((u) => u.email === email)) return 'Email уже зарегистрирован';

      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        email,
        name: data.name.trim(),
        role: data.role,
        company: data.company?.trim(),
        passwordHash: await hashPassword(data.password),
        createdAt: new Date().toISOString(),
      };

      saveUsers([...users, newUser]);
      const { passwordHash: _, ...sessionUser } = newUser;
      setUser(sessionUser);
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      return null;
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
