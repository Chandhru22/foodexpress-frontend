import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Search, ShoppingCart, Heart, User, Menu, X, Sun, Moon, LogOut, Package } from 'lucide-react';
import { ROUTES } from '@constants/routePaths';
import { toggleTheme, closeMobileMenu, toggleMobileMenu } from '@redux/slices/uiSlice';
import { logoutUser } from '@redux/slices/authSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const theme = useSelector((state) => state.ui.theme);
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector((state) => state.cart.totalItems);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`${ROUTES.SEARCH}?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    setIsUserMenuOpen(false);
    await dispatch(logoutUser());
    navigate(ROUTES.HOME);
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/60 dark:border-white/5">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="flex shrink-0 items-center gap-2">
          <motion.span
            whileHover={{ rotate: -8, scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand text-lg font-black text-white"
          >
            F
          </motion.span>
          <span className="hidden text-lg font-extrabold tracking-tight text-secondary sm:block">
            Food<span className="text-primary">Express</span>
          </span>
        </Link>

        {/* Search — desktop */}
        <form onSubmit={handleSearchSubmit} className="hidden flex-1 max-w-xl md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="search"
              placeholder="Search for dishes, restaurants, cuisines…"
              aria-label="Search"
              className="h-11 w-full rounded-full border border-slate-200 bg-white/80 pl-10 pr-4 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {/* Theme toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark mode"
            className="grid h-10 w-10 place-items-center rounded-full text-secondary/70 transition hover:bg-secondary/5"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Wishlist */}
          <Link
            to={ROUTES.WISHLIST}
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-secondary/70 transition hover:bg-secondary/5"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to={ROUTES.CART}
            aria-label={`Cart, ${cartCount} items`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-secondary/70 transition hover:bg-secondary/5"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>

          {/* User menu */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen((o) => !o)}
                className="grid h-10 w-10 place-items-center rounded-full bg-secondary/5 text-secondary transition hover:bg-secondary/10"
                aria-label="Account menu"
                aria-expanded={isUserMenuOpen}
              >
                <User className="h-5 w-5" />
              </button>
              <AnimatePresence>
                {isUserMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-100 bg-white p-1.5 shadow-card-hover"
                    >
                      <p className="truncate px-3 py-2 text-sm font-semibold text-secondary">
                        {user?.first_name ? `${user.first_name} ${user.last_name || ''}` : user?.email}
                      </p>
                      <div className="my-1 h-px bg-slate-100" />
                      <Link
                        to={ROUTES.PROFILE}
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-secondary hover:bg-secondary/5"
                      >
                        <User className="h-4 w-4" /> My Profile
                      </Link>
                      <Link
                        to={ROUTES.ORDERS}
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-secondary hover:bg-secondary/5"
                      >
                        <Package className="h-4 w-4" /> My Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm text-danger hover:bg-danger/5"
                      >
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to={ROUTES.LOGIN}
              className="ml-1 hidden rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-secondary-hover sm:block"
            >
              Sign in
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => dispatch(toggleMobileMenu())}
            className="grid h-10 w-10 place-items-center rounded-full text-secondary md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-100 md:hidden"
          >
            <div className="space-y-3 px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  type="search"
                  placeholder="Search dishes…"
                  className="h-11 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-accent"
                />
              </form>
              {!isAuthenticated && (
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => dispatch(closeMobileMenu())}
                  className="block rounded-xl bg-secondary px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Sign in
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
