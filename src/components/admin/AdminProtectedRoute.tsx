import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PageMeta } from '../ui/PageMeta';

export function AdminProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-cool flex items-center justify-center p-6">
        <PageMeta title="Admin Console" description="Authenticated administration console." />
        <div className="bg-white border border-border-cool rounded-sm px-8 py-6 text-center space-y-2">
          <div className="w-6 h-6 border-2 border-forest border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-[14px] text-ink-muted">Verifying administrator session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
