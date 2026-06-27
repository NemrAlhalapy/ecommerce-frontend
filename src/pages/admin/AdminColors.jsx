import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { colorsApi } from '../../api/catalog';
import { useAdminResource } from '../../utils/useAdminResource';
import { PageHeader, DataTable, Modal, ConfirmDialog } from '../../components/admin-ui';
import { Button, Input, Alert, Spinner } from '../../components/ui';

const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

export default function AdminColors() {
  const { items, isLoading, error, create, update, remove } = useAdminResource(colorsApi, {
    listKey: 'colors',
  });

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [formError, setFormError] = useState(null);
  const [form, setForm] = useState({ name: '', hex_color: '#000000' });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setForm({ name: '', hex_color: '#000000' });
    setFormError(null);
    setEditing({});
  };

  const openEdit = (item) => {
    setForm({ name: item.name, hex_color: item.hex_color });
    setFormError(null);
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!HEX_REGEX.test(form.hex_color)) {
      setFormError('صيغة اللون غير صحيحة، يجب أن تكون مثل #FFFFFF');
      return;
    }
    setIsSaving(true);
    setFormError(null);
    try {
      if (editing.id) {
        await update(editing.id, form);
      } else {
        await create(form);
      }
      setEditing(null);
    } catch (err) {
      const errors = err.response?.data?.errors;
      setFormError(
        errors?.name?.[0] || errors?.hex_color?.[0] || err.response?.data?.message || 'حدث خطأ'
      );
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
        title="الألوان"
        subtitle="إدارة الألوان المتاحة لمتغيرات المنتجات"
        action={<Button onClick={openCreate} icon={Plus}>لون جديد</Button>}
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
              {
                key: 'swatch',
                label: '',
                render: (row) => (
                  <span
                    className="w-6 h-6 rounded-full border border-stone-dark inline-block"
                    style={{ backgroundColor: row.hex_color }}
                  />
                ),
              },
              { key: 'name', label: 'الاسم' },
              { key: 'hex_color', label: 'الكود' },
            ]}
            rows={items}
            emptyMessage="لا توجد ألوان بعد"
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
        <Modal title={editing.id ? 'تعديل اللون' : 'لون جديد'} onClose={() => setEditing(null)}>
          {formError && (
            <div className="mb-4">
              <Alert>{formError}</Alert>
            </div>
          )}
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <Input
              label="اسم اللون"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              autoFocus
            />
            <div className="flex flex-col gap-2">
              <span className="eyebrow text-ink">الكود (Hex)</span>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={/^#[0-9A-Fa-f]{6}$/.test(form.hex_color) ? form.hex_color : '#000000'}
                  onChange={(e) => setForm((f) => ({ ...f, hex_color: e.target.value }))}
                  className="w-12 h-12 border border-stone-dark cursor-pointer"
                />
                <Input
                  value={form.hex_color}
                  onChange={(e) => setForm((f) => ({ ...f, hex_color: e.target.value }))}
                  placeholder="#FFFFFF"
                  className="flex-1"
                />
              </div>
            </div>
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
          title="حذف اللون"
          message={`هل أنت متأكد من حذف "${deleting.name}"؟`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
