import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { categoriesApi } from '../../api/catalog';
import { useAdminResource } from '../../utils/useAdminResource';
import { PageHeader, DataTable, Modal, ConfirmDialog } from '../../components/admin-ui';
import { Button, Input, Alert, Spinner } from '../../components/ui';

export default function AdminCategories() {
  const { items, isLoading, error, create, update, remove } = useAdminResource(categoriesApi, {
    listKey: 'categories',
  });

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [formError, setFormError] = useState(null);
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setName('');
    setFormError(null);
    setEditing({});
  };

  const openEdit = (item) => {
    setName(item.name);
    setFormError(null);
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFormError(null);
    try {
      if (editing.id) {
        await update(editing.id, { name });
      } else {
        await create({ name });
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

  return (
    <div>
      <PageHeader
        title="الفئات"
        subtitle="إدارة الفئات الرئيسية للمتجر"
        action={<Button onClick={openCreate} icon={Plus}>فئة جديدة</Button>}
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
            ]}
            rows={items}
            emptyMessage="لا توجد فئات بعد"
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
        <Modal title={editing.id ? 'تعديل الفئة' : 'فئة جديدة'} onClose={() => setEditing(null)}>
          {formError && (
            <div className="mb-4">
              <Alert>{formError}</Alert>
            </div>
          )}
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <Input label="اسم الفئة" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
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
          title="حذف الفئة"
          message={`هل أنت متأكد من حذف "${deleting.name}"؟ يمكن استعادتها لاحقاً من سلة المحذوفات.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
