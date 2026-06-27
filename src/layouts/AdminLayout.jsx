import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  FolderTree,
  Palette,
  Ruler,
  Trash2,
  LogOut,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/admin', label: 'نظرة عامة', end: true, icon: LayoutDashboard },
  { to: '/admin/products', label: 'المنتجات', icon: Package },
  { to: '/admin/variants', label: 'المتغيرات (Variants)', icon: Layers },
  { to: '/admin/categories', label: 'الفئات', icon: FolderTree },
  { to: '/admin/colors', label: 'الألوان', icon: Palette },
  { to: '/admin/sizes', label: 'المقاسات', icon: Ruler },
  { to: '/admin/trashed', label: 'سلة المحذوفات', icon: Trash2 },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-paper text-ink font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 border-l border-stone flex-shrink-0 hidden lg:flex flex-col">
        <div className="px-8 py-8 border-b border-stone">
          <Link to="/" className="font-display text-2xl italic">
            Maison
          </Link>
          <p className="eyebrow text-mist mt-1">لوحة التحكم</p>
        </div>

        <nav className="flex-1 px-6 py-8 flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm transition-colors duration-300 ${
                  isActive ? 'bg-ink text-paper' : 'text-ink/80 hover:bg-stone'
                }`
              }
            >
              <item.icon size={16} strokeWidth={1.6} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-8 py-6 border-t border-stone">
          <Link
            to="/"
            className="eyebrow flex items-center gap-1.5 text-mist hover:text-ink transition-colors duration-300 mb-4"
          >
            <ArrowRight size={13} strokeWidth={1.75} />
            عودة للمتجر
          </Link>
          <p className="eyebrow text-mist mb-3">{user?.name}</p>
          <button
            onClick={logout}
            className="eyebrow flex items-center gap-1.5 text-mist hover:text-error transition-colors duration-300"
          >
            <LogOut size={14} strokeWidth={1.75} />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
