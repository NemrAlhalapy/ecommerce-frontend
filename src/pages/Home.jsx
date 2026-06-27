import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import { categoriesApi, productsApi } from '../api/catalog';
import ProductCard from '../components/ProductCard';
import { Spinner } from '../components/ui';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([categoriesApi.list(), productsApi.list()])
      .then(([catRes, prodRes]) => {
        if (!mounted) return;
        setCategories(catRes.data.categories || []);
        setProducts((prodRes.data.products || []).slice(0, 8));
      })
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-28 lg:py-40 flex flex-col items-start relative z-10">
          <span className="eyebrow text-stone-dark mb-6 animate-fade-in-up">تشكيلة جديدة</span>
          <h1
            className="font-display text-6xl md:text-8xl leading-[0.95] italic max-w-3xl mb-8 animate-fade-in-up"
            style={{ animationDelay: '0.08s' }}
          >
            هدوء التصميم،
            <br />
            <span className="not-italic">دقّة الحرفة.</span>
          </h1>
          <p
            className="text-stone-dark/80 max-w-md mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.16s' }}
          >
            قطع مختارة بعناية لخزانة تدوم. كل تصميم مستقل بألوانه ومقاساته،
            مبني على تجربة تسوّق هادئة وواضحة.
          </p>
          <Link
            to="/products"
            className="group eyebrow border border-paper px-8 py-4 hover:bg-paper hover:text-ink transition-all duration-300 flex items-center gap-3 animate-fade-in-up"
            style={{ animationDelay: '0.24s' }}
          >
            استعرض المجموعة
            <ArrowLeft size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Subtle decorative glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-clay/10 blur-3xl pointer-events-none" />
      </section>

      {/* Categories strip */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl italic">تصفح حسب الفئة</h2>
            <Link
              to="/categories"
              className="eyebrow draw-underline text-mist hover:text-ink flex items-center gap-1.5"
            >
              كل الفئات
              <ArrowLeft size={13} strokeWidth={1.75} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category_id=${cat.id}`}
                className="group bg-paper hover:bg-ink transition-colors duration-300 aspect-square flex items-center justify-center p-6 text-center relative overflow-hidden"
              >
                <span className="font-display text-xl italic group-hover:text-paper transition-colors duration-300 relative z-10">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="font-display text-3xl italic">مختارات حديثة</h2>
          <Link
            to="/products"
            className="eyebrow draw-underline text-mist hover:text-ink flex items-center gap-1.5"
          >
            عرض الكل
            <ArrowLeft size={13} strokeWidth={1.75} />
          </Link>
        </div>

        {isLoading ? (
          <Spinner />
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16">
            <Package size={24} strokeWidth={1.5} className="text-stone-dark" />
            <p className="text-mist text-center">لا توجد منتجات لعرضها حالياً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product, i) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${Math.min(i * 0.05, 0.3)}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
