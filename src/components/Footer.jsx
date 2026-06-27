import { Link } from 'react-router-dom';
import { Code2, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-paper mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl italic mb-4">Maison</h3>
            <p className="text-mist text-sm leading-relaxed max-w-sm mb-6">
              قطع مختارة بعناية، تصميم هادئ، وحرفية تدوم. مشروع تجريبي لعرض إمكانيات
              واجهة برمجية متكاملة لمتجر إلكتروني.
            </p>
            <a
              href="https://github.com/NemrAlhalapy/Laravel-ecommerce-Api"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 eyebrow text-ink hover:text-clay transition-colors duration-300"
            >
              <Code2 size={15} strokeWidth={1.6} />
              مصدر الـ API
              <ArrowUpRight size={12} strokeWidth={1.75} />
            </a>
          </div>

          <div>
            <h4 className="eyebrow mb-5">تصفح</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <Link to="/products" className="text-ink/80 hover:text-clay transition-colors">
                  كل المنتجات
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-ink/80 hover:text-clay transition-colors">
                  الفئات
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-ink/80 hover:text-clay transition-colors">
                  السلة
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-5">الحساب</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <Link to="/login" className="text-ink/80 hover:text-clay transition-colors">
                  تسجيل الدخول
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-ink/80 hover:text-clay transition-colors">
                  إنشاء حساب
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone mt-14 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-xs text-mist">© 2026 Maison — مشروع تجريبي لأغراض العرض فقط</p>
          <p className="text-xs text-mist flex items-center gap-1.5">
            <Code2 size={13} strokeWidth={1.75} />
            Laravel REST API + React
          </p>
        </div>
      </div>
    </footer>
  );
}
