import { useEffect, useState } from 'react';
import { FolderTree, Package, Layers, Palette, Ruler, Sparkles } from 'lucide-react';
import { categoriesApi, productsApi, colorsApi, sizesApi, variantsApi } from '../../api/catalog';
import { PageHeader, StatCard } from '../../components/admin-ui';
import { Spinner } from '../../components/ui';

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      categoriesApi.list(),
      productsApi.list(),
      colorsApi.list(),
      sizesApi.list(),
      variantsApi.list(),
    ])
      .then(([cats, prods, colors, sizes, variants]) => {
        setStats({
          categories: (cats.data.categories || []).length,
          products: (prods.data.products || []).length,
          colors: (colors.data.colors || []).length,
          sizes: (sizes.data.sizes || []).length,
          variants: (variants.data.variants || []).length,
        });
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      <PageHeader title="نظرة عامة" subtitle="ملخص سريع لحالة المتجر" />
      <div className="px-8 lg:px-12 py-10">
        {isLoading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 animate-fade-in-up">
            <StatCard label="الفئات" value={stats.categories} icon={FolderTree} />
            <StatCard label="المنتجات" value={stats.products} icon={Package} />
            <StatCard label="المتغيرات" value={stats.variants} icon={Layers} />
            <StatCard label="الألوان" value={stats.colors} icon={Palette} />
            <StatCard label="المقاسات" value={stats.sizes} icon={Ruler} />
          </div>
        )}

        <div className="mt-12 border border-stone p-8 max-w-2xl">
          <div className="flex items-center gap-2.5 mb-3">
            <Sparkles size={18} strokeWidth={1.6} className="text-clay" />
            <h3 className="font-display text-xl italic">ملاحظة</h3>
          </div>
          <p className="text-sm text-mist leading-relaxed">
            هذه لوحة تحكم لإدارة كتالوج المتجر بالكامل: الفئات، المنتجات، المتغيرات
            (الألوان المستقلة لكل تصميم)، المقاسات، والمخزون. التغييرات هنا تنعكس
            مباشرة على واجهة المتجر العامة عبر الواجهة البرمجية.
          </p>
        </div>
      </div>
    </div>
  );
}
