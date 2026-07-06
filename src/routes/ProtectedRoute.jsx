import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '@constants/routePaths';

/**
 * Guards customer-only routes (checkout, orders, profile...).
 * Unauthenticated users are bounced to /login with the original
 * destination preserved in location.state so we can bounce back
 * after a successful login.
 */
export default function ProtectedRoute() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
