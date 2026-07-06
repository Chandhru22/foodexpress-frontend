import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import MainLayout from '@layouts/MainLayout';
import AuthLayout from '@layouts/AuthLayout';
import AdminLayout from '@layouts/AdminLayout';
import ProtectedRoute from '@routes/ProtectedRoute';
import GuestRoute from '@routes/GuestRoute';
import AdminRoute from '@routes/AdminRoute';
import LoadingScreen from '@components/common/LoadingScreen';
import PageTransition from '@components/animations/PageTransition';
import { ROUTES } from '@constants/routePaths';

// ---- Lazy-loaded pages (code splitting per route) --------------------------
const HomePage = lazy(() => import('@pages/customer/HomePage'));
const ProductListPage = lazy(() => import('@pages/customer/ProductListPage'));
const ProductDetailPage = lazy(() => import('@pages/customer/ProductDetailPage'));
const SearchPage = lazy(() => import('@pages/customer/SearchPage'));
const CategoryPage = lazy(() => import('@pages/customer/CategoryPage'));
const WishlistPage = lazy(() => import('@pages/customer/WishlistPage'));
const CartPage = lazy(() => import('@pages/customer/CartPage'));
const CheckoutAddressPage = lazy(() => import('@pages/customer/CheckoutAddressPage'));
const CheckoutPaymentPage = lazy(() => import('@pages/customer/CheckoutPaymentPage'));
const PaymentSuccessPage = lazy(() => import('@pages/customer/PaymentSuccessPage'));
const PaymentFailedPage = lazy(() => import('@pages/customer/PaymentFailedPage'));
const OrderSuccessPage = lazy(() => import('@pages/customer/OrderSuccessPage'));
const OrdersPage = lazy(() => import('@pages/customer/OrdersPage'));
const OrderDetailPage = lazy(() => import('@pages/customer/OrderDetailPage'));
const OrderTrackingPage = lazy(() => import('@pages/customer/OrderTrackingPage'));
const ProfilePage = lazy(() => import('@pages/customer/ProfilePage'));
const SettingsPage = lazy(() => import('@pages/customer/SettingsPage'));
const NotificationsPage = lazy(() => import('@pages/customer/NotificationsPage'));
const ContactPage = lazy(() => import('@pages/customer/ContactPage'));
const AboutPage = lazy(() => import('@pages/customer/AboutPage'));

const LoginPage = lazy(() => import('@pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('@pages/auth/ResetPasswordPage'));

const AdminDashboardPage = lazy(() => import('@pages/admin/AdminDashboardPage'));
const AdminOrdersPage = lazy(() => import('@pages/admin/AdminOrdersPage'));
const AdminOrderDetailPage = lazy(() => import('@pages/admin/AdminOrderDetailPage'));
const AdminCustomersPage = lazy(() => import('@pages/admin/AdminCustomersPage'));
const AdminCustomerDetailPage = lazy(() => import('@pages/admin/AdminCustomerDetailPage'));
const AdminProductsPage = lazy(() => import('@pages/admin/AdminProductsPage'));
const AdminCategoriesPage = lazy(() => import('@pages/admin/AdminCategoriesPage'));
const AdminPaymentsPage = lazy(() => import('@pages/admin/AdminPaymentsPage'));
const AdminAnalyticsPage = lazy(() => import('@pages/admin/AdminAnalyticsPage'));
const AdminRevenuePage = lazy(() => import('@pages/admin/AdminRevenuePage'));
const AdminReportsPage = lazy(() => import('@pages/admin/AdminReportsPage'));
const AdminSettingsPage = lazy(() => import('@pages/admin/AdminSettingsPage'));
const AdminProfilePage = lazy(() => import('@pages/admin/AdminProfilePage'));

const NotFoundPage = lazy(() => import('@pages/errors/NotFoundPage'));
const ServerErrorPage = lazy(() => import('@pages/errors/ServerErrorPage'));
const UnauthorizedPage = lazy(() => import('@pages/errors/UnauthorizedPage'));

const withTransition = (Element) => (
  <PageTransition>
    <Element />
  </PageTransition>
);

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingScreen />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Customer-facing */}
          <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={withTransition(HomePage)} />
            <Route path={ROUTES.PRODUCT_LIST} element={withTransition(ProductListPage)} />
            <Route path={ROUTES.PRODUCT_DETAIL()} element={withTransition(ProductDetailPage)} />
            <Route path={ROUTES.SEARCH} element={withTransition(SearchPage)} />
            <Route path={ROUTES.CATEGORY()} element={withTransition(CategoryPage)} />
            <Route path={ROUTES.CONTACT} element={withTransition(ContactPage)} />
            <Route path={ROUTES.ABOUT} element={withTransition(AboutPage)} />

            {/* Requires auth */}
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.WISHLIST} element={withTransition(WishlistPage)} />
              <Route path={ROUTES.CART} element={withTransition(CartPage)} />
              <Route path={ROUTES.CHECKOUT_ADDRESS} element={withTransition(CheckoutAddressPage)} />
              <Route path={ROUTES.CHECKOUT_PAYMENT} element={withTransition(CheckoutPaymentPage)} />
              <Route path={ROUTES.PAYMENT_SUCCESS} element={withTransition(PaymentSuccessPage)} />
              <Route path={ROUTES.PAYMENT_FAILED} element={withTransition(PaymentFailedPage)} />
              <Route path={ROUTES.ORDER_SUCCESS()} element={withTransition(OrderSuccessPage)} />
              <Route path={ROUTES.ORDERS} element={withTransition(OrdersPage)} />
              <Route path={ROUTES.ORDER_DETAIL()} element={withTransition(OrderDetailPage)} />
              <Route path={ROUTES.ORDER_TRACKING()} element={withTransition(OrderTrackingPage)} />
              <Route path={ROUTES.PROFILE} element={withTransition(ProfilePage)} />
              <Route path={ROUTES.SETTINGS} element={withTransition(SettingsPage)} />
              <Route path={ROUTES.NOTIFICATIONS} element={withTransition(NotificationsPage)} />
            </Route>
          </Route>

          {/* Auth (guest-only) */}
          <Route element={<AuthLayout />}>
            <Route element={<GuestRoute />}>
              <Route path={ROUTES.LOGIN} element={withTransition(LoginPage)} />
              <Route path={ROUTES.REGISTER} element={withTransition(RegisterPage)} />
              <Route path={ROUTES.FORGOT_PASSWORD} element={withTransition(ForgotPasswordPage)} />
              <Route path={ROUTES.RESET_PASSWORD} element={withTransition(ResetPasswordPage)} />
            </Route>
          </Route>

          {/* Admin */}
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path={ROUTES.ADMIN_DASHBOARD} element={withTransition(AdminDashboardPage)} />
              <Route path={ROUTES.ADMIN_ORDERS} element={withTransition(AdminOrdersPage)} />
              <Route path={ROUTES.ADMIN_ORDER_DETAIL()} element={withTransition(AdminOrderDetailPage)} />
              <Route path={ROUTES.ADMIN_CUSTOMERS} element={withTransition(AdminCustomersPage)} />
              <Route path={ROUTES.ADMIN_CUSTOMER_DETAIL()} element={withTransition(AdminCustomerDetailPage)} />
              <Route path={ROUTES.ADMIN_PRODUCTS} element={withTransition(AdminProductsPage)} />
              <Route path={ROUTES.ADMIN_CATEGORIES} element={withTransition(AdminCategoriesPage)} />
              <Route path={ROUTES.ADMIN_PAYMENTS} element={withTransition(AdminPaymentsPage)} />
              <Route path={ROUTES.ADMIN_ANALYTICS} element={withTransition(AdminAnalyticsPage)} />
              <Route path={ROUTES.ADMIN_REVENUE} element={withTransition(AdminRevenuePage)} />
              <Route path={ROUTES.ADMIN_REPORTS} element={withTransition(AdminReportsPage)} />
              <Route path={ROUTES.ADMIN_SETTINGS} element={withTransition(AdminSettingsPage)} />
              <Route path={ROUTES.ADMIN_PROFILE} element={withTransition(AdminProfilePage)} />
            </Route>
          </Route>

          {/* Errors */}
          <Route path={ROUTES.UNAUTHORIZED} element={withTransition(UnauthorizedPage)} />
          <Route path={ROUTES.SERVER_ERROR} element={withTransition(ServerErrorPage)} />
          <Route path="*" element={withTransition(NotFoundPage)} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
