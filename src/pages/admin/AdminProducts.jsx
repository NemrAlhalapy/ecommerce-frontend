import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { productsApi, categoriesApi } from '../../api/catalog';
import { useAdminResource } from '../../utils/useAdminResource';
import { PageHeader, DataTable, Modal, ConfirmDialog } from '../../components/admin-ui';
import { Button, Input, Select, Alert, Spinner } from '../../components/ui';

export default function AdminProducts() {
  const { items, isLoading, error, create, update, remove } = useAdminResource(productsApi, {
    listKey: 'products',
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    categoriesApi.list().then(({ data }) => setCategories(data.categories || []));
  }, []);

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [formError, setFormError] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', category_id: '' });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setForm({ name: '', description: '', category_id: categories[0]?.id || '' });
    setFormError(null);
    setEditing({});
  };

  const openEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description || '',
      category_id: item.category_id || item.category?.id || '',
    });
    setFormError(null);
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFormError(null);
    try {
      const payload = { ...form, category_id: Number(form.category_id) };
      if (editing.id) {
        await update(editing.id, payload);
      } else {
        await create(payload);
      }
      setEditing(null);
    } catch (err) {
      setFormError(err.response?.data?.message || 'حدث خطأ');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    await remove(deleting.id);
    setDeleting(null);
  };

  return (
    <div>
      <PageHeader
        title="المنتجات"
        subtitle="التصنيفات الفرعية — كل منتج يحتوي عدة متغيرات (variants) بألوان وأسعار مستقلة"
        action={<Button onClick={openCreate} icon={Plus}>منتج جديد</Button>}
      />

      <div className="px-8 lg:px-12 py-8">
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
              { key: 'category', label: 'الفئة', render: (row) => row.category?.name || '—' },
              {
                key: 'variants_count',
                label: 'المتغيرات',
                render: (row) => (
                  <Link to="/admin/variants" className="underline">
                    {row.variants_count ?? 0}
                  </Link>
                ),
              },
            ]}
            rows={items}
            emptyMessage="لا توجد منتجات بعد"
            renderActions={(row) => (
              <div className="flex gap-3 justify-end">
                <button onClick={() => openEdit(row)} className="text-mist hover:text-ink transition-colors duration-300" aria-label="تعديل">
                  <Pencil size={15} strokeWidth={1.6} />
                </button>
                <button onClick={() => setDeleting(row)} className="text-mist hover:text-error transition-colors duration-300" aria-label="حذف">
                  <Trash2 size={15} strokeWidth={1.6} />
                </button>
              </div>
            )}
          />
        )}
      </div>

      {editing && (
        <Modal title={editing.id ? 'تعديل المنتج' : 'منتج جديد'} onClose={() => setEditing(null)}>
          {formError && (
            <div className="mb-4">
              <Alert>{formError}</Alert>
            </div>
          )}
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <Input
              label="اسم المنتج (التصنيف الفرعي)"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              autoFocus
            />
            <Select
              label="الفئة"
              value={form.category_id}
              onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
              required
            >
              <option value="" disabled>
                اختر فئة
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
            <label className="flex flex-col gap-2">
              <span className="eyebrow text-ink">الوصف (اختياري)</span>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={3}
                className="bg-transparent border border-stone-dark focus:border-ink px-4 py-3 text-sm outline-none resize-none"
              />
            </label>
            <div className="flex justify-end gap-3 mt-2">
              <Button type="button" variant="ghost" onClick={() => setEditing(null)}>
                إلغاء
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? 'جارٍ الحفظ...' : 'حفظ'}
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {deleting && (
        <ConfirmDialog
          title="حذف المنتج"
          message={`هل أنت متأكد من حذف "${deleting.name}"؟ سيتم حذف متغيراته (variants) المرتبطة أيضاً.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
