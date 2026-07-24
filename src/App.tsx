import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { JobDetailPage } from './pages/JobDetailPage';
import { PostJobPage } from './pages/PostJobPage';
import { ApplyPage } from './pages/ApplyPage';
import { SavedPage } from './pages/SavedPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProfilePage } from './pages/ProfilePage';
import { useJobs, useSavedJobs, useApplications } from './hooks/useStorage';
import { useAuth } from './context/AuthContext';

const AUTH_PATHS = ['/login', '/register'];

function AppRoutes() {
  const { user } = useAuth();
  const location = useLocation();
  const isAuthPage = AUTH_PATHS.includes(location.pathname);
  const { jobs, addJob, getJob, incrementApplications } = useJobs();
  const { savedIds, toggleSave, isSaved } = useSavedJobs();
  const { allApplications, submitApplication, hasApplied } = useApplications();

  return (
    <>
      {!isAuthPage && <Header savedCount={savedIds.length} />}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              jobs={jobs}
              isSaved={isSaved}
              onToggleSave={toggleSave}
            />
          }
        />
        <Route
          path="/job/:id"
          element={
            <JobDetailPage
              getJob={getJob}
              isSaved={isSaved}
              onToggleSave={toggleSave}
              hasApplied={hasApplied}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/post"
          element={
            <ProtectedRoute roles={['employer']}>
              <PostJobPage
                onSubmit={(job) => addJob(job, user?.id)}
                defaultCompany={user?.company}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/apply/:id"
          element={
            <ProtectedRoute roles={['freelancer']}>
              <ApplyPage
                getJob={getJob}
                onSubmit={(app) =>
                  submitApplication(app, incrementApplications)
                }
                hasApplied={hasApplied}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved"
          element={
            <ProtectedRoute roles={['freelancer']}>
              <SavedPage
                jobs={jobs}
                savedIds={savedIds}
                isSaved={isSaved}
                onToggleSave={toggleSave}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage jobs={jobs} applications={allApplications} />
            </ProtectedRoute>
          }
        />
      </Routes>
      {!isAuthPage && (
        <footer className="footer">
          <div className="container">
            © 2026 ФрилансБиржа — Платформа для поиска работы и заказов
          </div>
        </footer>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
