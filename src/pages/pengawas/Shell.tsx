import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AppShell from '../../components/layout/AppShell';

export default function PengawasShell() {
  const { user, role } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (role !== 'pengawas') return <Navigate to="/" replace />;

  return (
    <AppShell
      title="Pengawas"
      roleLabel="PENGAWAS"
      nav={[
        { label: 'Dashboard', to: '/pengawas', exact: true },
        { label: 'Evaluasi Kepsek', to: '/pengawas/evaluate-principal' },
        // { label: "Monitoring", to: "/pengawas/monitoring" },
      ]}
    >
      <Outlet />
    </AppShell>
  );
}
