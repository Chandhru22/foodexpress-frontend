import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';

import AppRoutes from '@routes/AppRoutes';
import ErrorBoundary from '@components/common/ErrorBoundary';
import ScrollToTop from '@components/common/ScrollToTop';
import { fetchCurrentUser } from '@redux/slices/authSlice';
import { getAccessToken } from '@utils/tokenStorage';

function ThemeSync() {
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return null;
}

function AuthBootstrap() {
  const dispatch = useDispatch();

  useEffect(() => {
    // If a token exists from a previous session, re-hydrate the user
    // so refreshing the page doesn't silently log the person out.
    if (getAccessToken()) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <ThemeSync />
          <AuthBootstrap />
          <ScrollToTop />
          <AppRoutes />
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3200,
              style: {
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 500,
              },
              success: { iconTheme: { primary: '#16A34A', secondary: '#fff' } },
              error: { iconTheme: { primary: '#DC2626', secondary: '#fff' } },
            }}
          />
        </BrowserRouter>
      </ErrorBoundary>
    </HelmetProvider>
  );
}
