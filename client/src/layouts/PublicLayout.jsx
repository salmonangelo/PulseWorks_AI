import { Navigate, Outlet, useLocation } from 'react-router-dom';
import SystemBanner from '../components/SystemBanner';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="page-message">Loading...</p>;
  if (user) return <Navigate to={location.state?.from || '/tasks'} replace />;

  return (
    <div className="public-layout">
      <SystemBanner />
      <main className="public-main">
        <div className="card auth-card">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
