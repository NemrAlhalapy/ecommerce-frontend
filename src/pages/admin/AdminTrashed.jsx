import { useEffect, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { categoriesApi, productsApi, colorsApi, sizesApi, variantsApi } from '../../api/catalog';
import { PageHeader, DataTable, ConfirmDialog } from '../../components/admin-ui';
import { Alert, Spinner } from '../../components/ui';

const RESOURCES = [
  { key: 'categories', label: 'الفئات', api: categoriesApi, listKey: 'categories' },
  { key: 'products', label: 'المنتجات', api: productsApi, listKey: 'products' },
  { key: 'variants', label: 'المتغيرات', api: variantsApi, listKey: 'variants' },
  { key: 'colors', label: 'الألوان', api: colorsApi, listKey: 'colors' },
  { key: 'sizes', label: 'المقاسات', api: sizesApi, listKey: 'sizes' },
];

export default function AdminTrashed() {
  const [activeTab, setActiveTab] = useState(RESOURCES[0].key);
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [forceDeleting, setForceDeleting] = useState(null);

  const activeResource = RESOURCES.find((r) => r.key === activeTab);

  const load = () => {
    setIsLoading(true);
    setError(null);
    activeResource.api
      .trashed()
      .then(({ data }) => setItems(data[activeResource.listKey] || []))
      .catch((err) => setError(err.response?.data?.message || 'حدث خطأ أثناء التحميل'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleRestore = async (id) => {
    await activeResource.api.restore(id);
    load();
  };

  const handleForceDelete = async () => {
    await activeResource.api.forceDelete(forceDeleting.id);
    setForceDeleting(null);
    load();
  };

  return (
    <div>
      <PageHeader title="سلة المحذوفات" subtitle="العناصر المحذوفة ناعماً — يمكن استعادتها أو حذفها نهائياً" />

      <div className="px-8 lg:px-12 py-8">
        <div className="flex gap-2 mb-8 border-b border-stone">
          {RESOURCES.map((r) => (
            <button
              key={r.key}
              onClick={() => setActiveTab(r.key)}
              className={`eyebrow px-4 py-3 border-b-2 transition-colors ${
                activeTab === r.key ? 'border-ink text-ink' : 'border-transparent text-mist hover:text-ink'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6">
            <Alert>{error}</Alert>
          </div>
        )}

        {isLoading ? (
          <Spinner />
        ) : (
          <DataTable
            columns={[
              { key: 'id', label: '#' },
              { key: 'name', label: 'الاسم' },
              {
                key: 'deleted_at',
                label: 'تاريخ الحذف',
                render: (row) =>
                  row.deleted_at ? new Date(row.deleted_at).toLocaleDateString('ar-EG') : '—',
              },
            ]}
            rows={items}
            emptyMessage={`لا توجد عناصر محذوفة في "${activeResource.label}"`}
            renderActions={(row) => (
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => handleRestore(row.id)}
                  className="eyebrow flex items-center gap-1.5 text-mist hover:text-ink transition-colors duration-300"
                >
                  <RotateCcw size={13} strokeWidth={1.75} />
                  استعادة
                </button>
                <button
                  onClick={() => setForceDeleting(row)}
                  className="eyebrow flex items-center gap-1.5 text-mist hover:text-error transition-colors duration-300"
                >
                  <Trash2 size={13} strokeWidth={1.75} />
                  حذف نهائي
                </button>
              </div>
            )}
          />
        )}
      </div>

      {forceDeleting && (
        <ConfirmDialog
          title="حذف نهائي"
          message={`هل أنت متأكد من حذف "${forceDeleting.name}" نهائياً من قاعدة البيانات؟ هذا الإجراء لا يمكن التراجع عنه.`}
          onConfirm={handleForceDelete}
          onCancel={() => setForceDeleting(null)}
        />
      )}
    </div>
  );
}
