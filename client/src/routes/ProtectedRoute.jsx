import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
  const { user, loading, signedOut } = useAuth();
  const location = useLocation();

  if (loading) return <p className="page-message">Loading...</p>;

  if (!user) {
    const state = signedOut ? undefined : { from: location };
    return <Navigate to="/login" state={state} replace />;
  }

  return <Outlet />;
}
