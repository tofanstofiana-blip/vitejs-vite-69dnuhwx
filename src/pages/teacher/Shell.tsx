import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AppShell from '../../components/layout/AppShell';

export default function TeacherShell() {
  const { user, role } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (role !== 'guru') return <Navigate to="/" replace />;

  return (
    <AppShell
      title="Guru"
      roleLabel="GURU"
      nav={[
        { label: 'Dashboard', to: '/teacher', exact: true },
        { label: 'Dokumentasi Mengajar', to: '/teacher/docs' },
        { label: 'Refleksi & Umpan Balik', to: '/teacher/reflections' },
      ]}
    >
      <Outlet />
    </AppShell>
  );
}
