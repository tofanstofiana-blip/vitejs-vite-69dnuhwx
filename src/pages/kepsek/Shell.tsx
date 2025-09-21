import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AppShell from '../../components/layout/AppShell';

export default function KepsekShell() {
  const { user, role } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (role !== 'kepsek') return <Navigate to="/" replace />;

  return (
    <AppShell
      title="Kepala Sekolah"
      roleLabel="KEPSEK"
      nav={[
        { label: 'Dashboard', to: '/kepsek', exact: true },
        { label: 'Evaluasi Guru', to: '/kepsek/evaluate-teacher' },
        // Tambah menu lain jika ada:
        // { label: "Laporan", to: "/kepsek/reports" },
      ]}
    >
      <Outlet />
    </AppShell>
  );
}
