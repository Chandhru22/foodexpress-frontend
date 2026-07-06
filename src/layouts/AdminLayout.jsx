import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Tags,
  CreditCard,
  BarChart3,
  TrendingUp,
  FileText,
  Settings,
  ChevronLeft,
  Bell,
} from 'lucide-react';
import { ROUTES } from '@constants/routePaths';
import { cn } from '@utils/cn';

const NAV_ITEMS = [
  { label: 'Dashboard', to: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard, end: true },
  { label: 'Orders', to: ROUTES.ADMIN_ORDERS, icon: ShoppingBag },
  { label: 'Customers', to: ROUTES.ADMIN_CUSTOMERS, icon: Users },
  { label: 'Products', to: ROUTES.ADMIN_PRODUCTS, icon: Package },
  { label: 'Categories', to: ROUTES.ADMIN_CATEGORIES, icon: Tags },
  { label: 'Payments', to: ROUTES.ADMIN_PAYMENTS, icon: CreditCard },
  { label: 'Analytics', to: ROUTES.ADMIN_ANALYTICS, icon: BarChart3 },
  { label: 'Revenue', to: ROUTES.ADMIN_REVENUE, icon: TrendingUp },
  { label: 'Reports', to: ROUTES.ADMIN_REPORTS, icon: FileText },
  { label: 'Settings', to: ROUTES.ADMIN_SETTINGS, icon: Settings },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 256 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 h-screen shrink-0 overflow-hidden border-r border-slate-200 bg-white"
      >
        <div className="flex h-16 items-center justify-between px-4">
          {!collapsed && (
            <Link to={ROUTES.ADMIN_DASHBOARD} className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-sm font-black text-white">F</span>
              <span className="text-sm font-bold text-secondary">Admin</span>
            </Link>
          )}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="grid h-8 w-8 place-items-center rounded-lg text-secondary/50 hover:bg-secondary/5"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
          </button>
        </div>

        <nav className="mt-2 flex flex-col gap-1 px-3">
          {NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-primary-light text-primary' : 'text-secondary/60 hover:bg-secondary/5 hover:text-secondary'
                )
              }
              title={collapsed ? label : undefined}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>
      </motion.aside>

      {/* Main column */}
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur">
          <h1 className="text-sm font-semibold text-secondary/50">Food Express Admin</h1>
          <div className="flex items-center gap-3">
            <button className="grid h-9 w-9 place-items-center rounded-full text-secondary/60 hover:bg-secondary/5" aria-label="Notifications">
              <Bell className="h-[18px] w-[18px]" />
            </button>
            <Link to={ROUTES.ADMIN_PROFILE} className="grid h-9 w-9 place-items-center rounded-full bg-secondary/5 text-sm font-bold text-secondary">
              A
            </Link>
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
