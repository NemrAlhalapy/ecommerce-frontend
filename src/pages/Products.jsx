import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { categoriesApi, productsApi } from '../api/catalog';
import ProductCard from '../components/ProductCard';
import { Spinner, EmptyState } from '../components/ui';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category_id') || '';

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    categoriesApi.list().then(({ data }) => setCategories(data.categories || []));
  }, []);

  useEffect(() => {
    setIsLoading(true);
    productsApi
      .list(categoryId || undefined)
      .then(({ data }) => setProducts(data.products || []))
      .finally(() => setIsLoading(false));
  }, [categoryId]);

  const activeCategory = categories.find((c) => String(c.id) === categoryId);

  const handleCategoryClick = (id) => {
    if (id === categoryId) {
      searchParams.delete('category_id');
    } else {
      searchParams.set('category_id', id);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="mb-12">
        <span className="eyebrow text-mist">المتجر</span>
        <h1 className="font-display text-4xl md:text-5xl italic mt-2">
          {activeCategory ? activeCategory.name : 'كل المنتجات'}
        </h1>
      </div>

      {/* Category filters */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-12 border-b border-stone pb-8">
          <button
            onClick={() => {
              searchParams.delete('category_id');
              setSearchParams(searchParams);
            }}
            className={`eyebrow px-4 py-2 border transition-colors ${
              !categoryId ? 'border-ink bg-ink text-paper' : 'border-stone-dark text-mist hover:border-ink hover:text-ink'
            }`}
          >
            الكل
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(String(cat.id))}
              className={`eyebrow px-4 py-2 border transition-colors ${
                categoryId === String(cat.id)
                  ? 'border-ink bg-ink text-paper'
                  : 'border-stone-dark text-mist hover:border-ink hover:text-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {isLoading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="لا توجد منتجات"
          description="لم نجد أي منتجات تطابق هذا التصفية حالياً."
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
