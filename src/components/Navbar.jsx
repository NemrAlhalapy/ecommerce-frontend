import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, X, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `eyebrow draw-underline ${isActive ? 'is-active text-ink' : 'text-mist'} hover:text-ink transition-colors`;

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-stone">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="font-display text-3xl tracking-wide italic">
            Maison
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            <NavLink to="/" className={navLinkClass} end>
              الرئيسية
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              المتجر
            </NavLink>
            <NavLink to="/categories" className={navLinkClass}>
              الفئات
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={`${navLinkClass({ isActive: false })} flex items-center gap-1.5`}>
                <LayoutDashboard size={14} strokeWidth={1.75} />
                لوحة التحكم
              </NavLink>
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-6">
            <Link
              to="/cart"
              className="relative text-ink hover:text-clay transition-colors duration-300"
              aria-label="السلة"
            >
              <ShoppingBag size={21} strokeWidth={1.6} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-ink text-paper text-[10px] w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center font-sans leading-none">
                  {itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-5">
                <span className="eyebrow text-mist flex items-center gap-1.5">
                  <User size={14} strokeWidth={1.75} />
                  {user?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-mist hover:text-error transition-colors duration-300"
                  aria-label="تسجيل الخروج"
                  title="تسجيل الخروج"
                >
                  <LogOut size={18} strokeWidth={1.6} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-1.5 eyebrow draw-underline text-mist hover:text-ink"
              >
                <User size={14} strokeWidth={1.75} />
                تسجيل دخول
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-ink"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="فتح القائمة"
            >
              {menuOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone bg-paper px-6 py-6 flex flex-col gap-5 animate-[fadeIn_0.2s_ease-out]">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={navLinkClass} end>
            الرئيسية
          </NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            المتجر
          </NavLink>
          <NavLink to="/categories" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            الفئات
          </NavLink>
          {isAdmin && (
            <NavLink
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className={`${navLinkClass({ isActive: false })} flex items-center gap-1.5`}
            >
              <LayoutDashboard size={14} strokeWidth={1.75} />
              لوحة التحكم
            </NavLink>
          )}
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="eyebrow text-mist text-right flex items-center gap-1.5"
            >
              <LogOut size={14} strokeWidth={1.75} />
              تسجيل خروج ({user?.name})
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="eyebrow text-mist flex items-center gap-1.5"
            >
              <User size={14} strokeWidth={1.75} />
              تسجيل دخول
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
