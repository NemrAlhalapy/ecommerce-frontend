import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Ruler, X } from 'lucide-react';
import { variantsApi, productsApi, colorsApi, sizesApi } from '../../api/catalog';
import { useAdminResource } from '../../utils/useAdminResource';
import { PageHeader, DataTable, Modal, ConfirmDialog } from '../../components/admin-ui';
import { Button, Input, Select, Alert, Spinner } from '../../components/ui';
import { formatPrice, getImageUrl } from '../../utils/format';

export default function AdminVariants() {
  const { items, isLoading, error, create, update, remove, refresh } = useAdminResource(
    variantsApi,
    { listKey: 'variants' }
  );
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    productsApi.list().then(({ data }) => setProducts(data.products || []));
    colorsApi.list().then(({ data }) => setColors(data.colors || []));
    sizesApi.list().then(({ data }) => setSizes(data.sizes || []));
  }, []);

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [managingSizes, setManagingSizes] = useState(null);
  const [formError, setFormError] = useState(null);
  const [form, setForm] = useState({
    name: '',
    image_url: '',
    description: '',
    price: '',
    stock_quantity: 0,
    product_id: '',
    color_id: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const openCreate = () => {
    setForm({
      name: '',
      image_url: '',
      description: '',
      price: '',
      stock_quantity: 0,
      product_id: products[0]?.id || '',
      color_id: colors[0]?.id || '',
    });
    setFormError(null);
    setEditing({});
  };

  const openEdit = (item) => {
    setForm({
      name: item.name,
      image_url: item.image_url || '',
      description: item.description || '',
      price: item.price,
      stock_quantity: item.stock_quantity,
      product_id: item.product_id || item.product?.id || '',
      color_id: item.color_id || item.color?.id || '',
    });
    setFormError(null);
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setFormError(null);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock_quantity: Number(form.stock_quantity),
        product_id: Number(form.product_id),
        color_id: Number(form.color_id),
      };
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
        title="المتغيرات (Variants)"
        subtitle="كل متغير يحمل اسمه وسعره وصورته المستقلة — هذا هو ما يراه العميل فعلياً"
        action={<Button onClick={openCreate} icon={Plus}>متغير جديد</Button>}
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
              {
                key: 'image',
                label: '',
                render: (row) => {
                  const url = getImageUrl(row.image_url);
                  return url ? (
                    <img src={url} alt={row.name} className="w-10 h-12 object-cover bg-stone" />
                  ) : (
                    <span className="w-10 h-12 bg-stone block" />
                  );
                },
              },
              { key: 'name', label: 'الاسم' },
              { key: 'product', label: 'المنتج', render: (row) => row.product?.name || '—' },
              {
                key: 'color',
                label: 'اللون',
                render: (row) =>
                  row.color ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-stone-dark"
                        style={{ backgroundColor: row.color.hex_color }}
                      />
                      {row.color.name}
                    </span>
                  ) : (
                    '—'
                  ),
              },
              { key: 'price', label: 'السعر', render: (row) => `${formatPrice(row.price)} $` },
              { key: 'stock_quantity', label: 'المخزون الأساسي' },
            ]}
            rows={items}
            emptyMessage="لا توجد متغيرات بعد"
            renderActions={(row) => (
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setManagingSizes(row)}
                  className="text-mist hover:text-ink transition-colors duration-300"
                  aria-label="المقاسات"
                  title="المقاسات"
                >
                  <Ruler size={15} strokeWidth={1.6} />
                </button>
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
        <Modal title={editing.id ? 'تعديل المتغير' : 'متغير جديد'} onClose={() => setEditing(null)}>
          {formError && (
            <div className="mb-4">
              <Alert>{formError}</Alert>
            </div>
          )}
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <Input
              label="اسم المتغير (مثال: Slim Fit Jeans - Dark Blue)"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              autoFocus
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="المنتج"
                value={form.product_id}
                onChange={(e) => setForm((f) => ({ ...f, product_id: e.target.value }))}
                required
              >
                <option value="" disabled>
                  اختر منتج
                </option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </Select>
              <Select
                label="اللون"
                value={form.color_id}
                onChange={(e) => setForm((f) => ({ ...f, color_id: e.target.value }))}
                required
              >
                <option value="" disabled>
                  اختر لون
                </option>
                {colors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="السعر"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                required
              />
              <Input
                label="المخزون الأساسي"
                type="number"
                min="0"
                value={form.stock_quantity}
                onChange={(e) => setForm((f) => ({ ...f, stock_quantity: e.target.value }))}
                required
              />
            </div>
            <p className="text-xs text-mist -mt-2">
              ملاحظة: إذا أضفت مقاسات لهذا المتغير من تبويب "المقاسات"، سيُعتمد مخزون كل مقاس
              بدلاً من المخزون الأساسي أعلاه.
            </p>
            <Input
              label="رابط الصورة (اختياري)"
              value={form.image_url}
              onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
              placeholder="/storage/products/example.jpg"
            />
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

      {managingSizes && (
        <VariantSizesModal
          variant={managingSizes}
          allSizes={sizes}
          onClose={() => setManagingSizes(null)}
          onChanged={refresh}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="حذف المتغير"
          message={`هل أنت متأكد من حذف "${deleting.name}"؟`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

function VariantSizesModal({ variant, allSizes, onClose, onChanged }) {
  const [variantSizes, setVariantSizes] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState('');
  const [stockQty, setStockQty] = useState(0);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadVariant = () => {
    variantsApi.get(variant.id).then(({ data }) => setVariantSizes(data.variant.sizes || []));
  };

  useEffect(() => {
    loadVariant();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant.id]);

  const availableToAdd = allSizes.filter(
    (s) => !variantSizes?.some((vs) => vs.id === s.id)
  );

  const handleAttach = async (e) => {
    e.preventDefault();
    if (!selectedSizeId) return;
    setIsSaving(true);
    setError(null);
    try {
      await variantsApi.attachSize(variant.id, {
        size_id: Number(selectedSizeId),
        stock_quantity: Number(stockQty),
      });
      setSelectedSizeId('');
      setStockQty(0);
      loadVariant();
      onChanged();
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDetach = async (sizeId) => {
    await variantsApi.detachSize(variant.id, sizeId);
    loadVariant();
    onChanged();
  };

  return (
    <Modal title={`مقاسات: ${variant.name}`} onClose={onClose}>
      {error && (
        <div className="mb-4">
          <Alert>{error}</Alert>
        </div>
      )}

      {variantSizes === null ? (
        <Spinner />
      ) : (
        <>
          {variantSizes.length > 0 ? (
            <div className="divide-y divide-stone mb-6">
              {variantSizes.map((s) => (
                <div key={s.id} className="flex items-center justify-between py-3">
                  <span className="text-sm">{s.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-mist">
                      المخزون: {s.pivot?.stock_quantity ?? 0}
                    </span>
                    <button
                      onClick={() => handleDetach(s.id)}
                      className="eyebrow flex items-center gap-1.5 text-mist hover:text-error transition-colors duration-300"
                    >
                      <X size={13} strokeWidth={1.75} />
                      فك الربط
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-mist mb-6">
              لا توجد مقاسات مرتبطة بهذا المتغير — يُعتمد المخزون الأساسي حالياً.
            </p>
          )}

          {availableToAdd.length > 0 && (
            <form onSubmit={handleAttach} className="border-t border-stone pt-5 flex gap-3 items-end">
              <Select
                label="ربط مقاس جديد"
                value={selectedSizeId}
                onChange={(e) => setSelectedSizeId(e.target.value)}
                className="flex-1"
              >
                <option value="" disabled>
                  اختر مقاس
                </option>
                {availableToAdd.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Select>
              <Input
                label="الكمية"
                type="number"
                min="0"
                value={stockQty}
                onChange={(e) => setStockQty(e.target.value)}
                className="w-28"
              />
              <Button type="submit" disabled={isSaving || !selectedSizeId} icon={Plus}>
                ربط
              </Button>
            </form>
          )}
        </>
      )}
    </Modal>
  );
}
