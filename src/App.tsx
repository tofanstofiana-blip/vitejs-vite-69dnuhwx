import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import AuthPage from './pages/Auth';
import AuthCallback from './pages/AuthCallback';
import Dashboard from './pages/Dashboard';

// Teacher
import TeacherShell from './pages/teacher/Shell';
import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherDocs from './pages/teacher/Docs';
import TeacherReflections from './pages/teacher/Reflections';

// Kepsek
import KepsekShell from './pages/kepsek/Shell';
import KepsekDashboard from './pages/kepsek/Dashboard';
import EvaluateTeacher from './pages/kepsek/EvaluateTeacher';

// Pengawas
import PengawasShell from './pages/pengawas/Shell';
import PengawasDashboard from './pages/pengawas/Dashboard';
import EvaluatePrincipal from './pages/pengawas/EvaluatePrincipal';

function Guard({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-6">Memuat…</div>;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing & Auth */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route
            path="/dashboard"
            element={
              <Guard>
                <Dashboard />
              </Guard>
            }
          />

          {/* Guru */}
          <Route
            path="/teacher"
            element={
              <Guard>
                <TeacherShell />
              </Guard>
            }
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="docs" element={<TeacherDocs />} />
            <Route path="reflections" element={<TeacherReflections />} />
          </Route>

          {/* Kepsek */}
          <Route
            path="/kepsek"
            element={
              <Guard>
                <KepsekShell />
              </Guard>
            }
          >
            <Route index element={<KepsekDashboard />} />
            <Route path="evaluate-teacher" element={<EvaluateTeacher />} />
          </Route>

          {/* Pengawas */}
          <Route
            path="/pengawas"
            element={
              <Guard>
                <PengawasShell />
              </Guard>
            }
          >
            <Route index element={<PengawasDashboard />} />
            <Route path="evaluate-principal" element={<EvaluatePrincipal />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
