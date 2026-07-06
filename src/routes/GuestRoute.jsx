import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '@constants/routePaths';

/**
 * Guards auth pages (login/register/forgot-password) from
 * already-authenticated users — redirects them home instead.
 */
export default function GuestRoute() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
}
