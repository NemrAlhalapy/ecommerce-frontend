import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid } from 'lucide-react';
import { categoriesApi } from '../api/catalog';
import { Spinner, EmptyState } from '../components/ui';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    categoriesApi
      .list()
      .then(({ data }) => setCategories(data.categories || []))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="mb-12">
        <span className="eyebrow text-mist">تصفح</span>
        <h1 className="font-display text-4xl md:text-5xl italic mt-2">الفئات</h1>
      </div>

      {isLoading ? (
        <Spinner />
      ) : categories.length === 0 ? (
        <EmptyState icon={LayoutGrid} title="لا توجد فئات" description="لم تتم إضافة أي فئات بعد." />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-stone">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category_id=${cat.id}`}
              className="group bg-paper hover:bg-ink transition-colors duration-300 aspect-[4/3] flex items-center justify-center p-6 text-center"
            >
              <span className="font-display text-2xl italic group-hover:text-paper transition-colors duration-300">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
