import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '@constants/routePaths';

/** Split-screen shell for login/register/forgot-password/reset-password. */
export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden gradient-dark lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Link to={ROUTES.HOME} className="flex items-center gap-2 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand text-lg font-black">F</span>
          <span className="text-lg font-extrabold">Food<span className="text-primary">Express</span></span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md"
        >
          <h2 className="text-3xl font-extrabold leading-tight text-white">
            Great food,<br />delivered <span className="text-primary">fast</span>.
          </h2>
          <p className="mt-3 text-sm text-white/60">
            Order from thousands of restaurants and track every delivery in real time.
          </p>
        </motion.div>

        <p className="text-xs text-white/30">© {new Date().getFullYear()} Food Express</p>

        {/* Decorative gradient blobs */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-bg px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
