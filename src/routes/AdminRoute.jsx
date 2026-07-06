import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROUTES } from '@constants/routePaths';

/**
 * Guards /admin/* routes — requires authentication AND an admin/staff role.
 * Adjust the role field below to match your Django user serializer
 * (e.g. is_staff, is_superuser, or a role string).
 */
export default function AdminRoute() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  const isAdmin = user?.is_staff || user?.is_superuser || user?.role === 'admin';
  if (!isAdmin) {
    return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  }

  return <Outlet />;
}
