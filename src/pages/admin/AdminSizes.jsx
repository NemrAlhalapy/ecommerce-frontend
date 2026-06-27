import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { sizesApi } from '../../api/catalog';
import { useAdminResource } from '../../utils/useAdminResource';
import { PageHeader, DataTable, Modal, ConfirmDialog } from '../../components/admin-ui';
import { Button, Input, Alert, Spinner } from '../../components/ui';

export default function AdminSizes() {
  const { items, isLoading, error, create, update, remove } = useAdminResource(sizesApi, {
    listKey: 'sizes',
  });

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [formError, setFormError] = useState(null);
  const [form, setForm] = useState({ name: '', display_order: 0 });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setForm({ name: '', display_order: items.length });
    setFormError(null);
    setEditing({});
  };

  const openEdit = (item) => {
    setForm({ name: item.name, display_order: item.display_order ?? 0 });
    setFormError(null);
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFormError(null);
    try {
      const payload = { ...form, display_order: Number(form.display_order) };
      if (editing.id) {
        await update(editing.id, payload);
      } else {
        await create(payload);
      }
      setEditing(null);
    } catch (err) {
      setFormError(err.response?.data?.errors?.name?.[0] || err.response?.data?.message || 'حدث خطأ');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    await remove(deleting.id);
    setDeleting(null);
  };

  const sortedItems = [...items].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return (
    <div>
      <PageHeader
        title="المقاسات"
        subtitle="إدارة المقاسات المتاحة (S, M, L...) وترتيب عرضها"
        action={<Button onClick={openCreate} icon={Plus}>مقاس جديد</Button>}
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
              { key: 'display_order', label: 'ترتيب العرض' },
            ]}
            rows={sortedItems}
            emptyMessage="لا توجد مقاسات بعد"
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
        <Modal title={editing.id ? 'تعديل المقاس' : 'مقاس جديد'} onClose={() => setEditing(null)}>
          {formError && (
            <div className="mb-4">
              <Alert>{formError}</Alert>
            </div>
          )}
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <Input
              label="اسم المقاس"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              autoFocus
            />
            <Input
              label="ترتيب العرض"
              type="number"
              min="0"
              value={form.display_order}
              onChange={(e) => setForm((f) => ({ ...f, display_order: e.target.value }))}
            />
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
          title="حذف المقاس"
          message={`هل أنت متأكد من حذف "${deleting.name}"؟`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
