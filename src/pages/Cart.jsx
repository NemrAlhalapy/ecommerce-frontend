import { Link } from 'react-router-dom';
import { ShoppingBag, Minus, Plus, X, Trash2, ImageOff } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button, EmptyState, Alert, Spinner } from '../components/ui';
import { formatPrice, getImageUrl } from '../utils/format';

export default function Cart() {
  const { cart, total, isLoading, error, updateQuantity, removeItem, clearCart } = useCart();
  const items = cart?.items || [];

  if (isLoading) {
    return <Spinner className="py-32" />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="سلتك فارغة"
        description="لم تقم بإضافة أي منتجات إلى السلة بعد."
        action={
          <Button as={Link} to="/products">
            تصفح المتجر
          </Button>
        }
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-16 animate-fade-in-up">
      <div className="mb-12 flex items-baseline justify-between">
        <h1 className="font-display text-4xl md:text-5xl italic">السلة</h1>
        <button
          onClick={clearCart}
          className="eyebrow flex items-center gap-1.5 text-mist hover:text-error transition-colors duration-300"
        >
          <Trash2 size={13} strokeWidth={1.75} />
          إفراغ السلة
        </button>
      </div>

      {error && (
        <div className="mb-6">
          <Alert>{error}</Alert>
        </div>
      )}

      <div className="divide-y divide-stone border-y border-stone">
        {items.map((item) => {
          const imageUrl = getImageUrl(item.variant?.image_url);
          return (
            <div key={item.id} className="flex gap-6 py-8 group">
              <div className="w-28 h-36 bg-stone flex-shrink-0 overflow-hidden">
                {imageUrl ? (
                  <img src={imageUrl} alt={item.variant?.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageOff size={20} strokeWidth={1.5} className="text-stone-dark" />
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl italic mb-1">{item.variant?.name}</h3>
                  {item.size && <p className="eyebrow text-mist mb-1">المقاس: {item.size.name}</p>}
                  <p className="text-sm text-mist">{formatPrice(item.price_at_add)} $ / للوحدة</p>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center border border-stone-dark w-fit">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-stone transition-colors duration-300"
                      aria-label="تقليل الكمية"
                    >
                      <Minus size={13} strokeWidth={2} />
                    </button>
                    <span className="w-10 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-stone transition-colors duration-300"
                      aria-label="زيادة الكمية"
                    >
                      <Plus size={13} strokeWidth={2} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="eyebrow flex items-center gap-1.5 text-mist hover:text-error transition-colors duration-300"
                  >
                    <X size={13} strokeWidth={1.75} />
                    إزالة
                  </button>
                </div>
              </div>

              <p className="text-sm self-start pt-1 font-medium">
                {formatPrice(item.price_at_add * item.quantity)} $
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-end mt-10 gap-2">
        <div className="flex items-center gap-8">
          <span className="eyebrow text-mist">الإجمالي</span>
          <span className="font-display text-2xl italic">{formatPrice(total)} $</span>
        </div>
        <p className="text-xs text-mist max-w-sm text-right">
          هذا مشروع تجريبي لعرض إمكانيات الواجهة البرمجية، ولا يتضمن خطوة دفع فعلية.
        </p>
      </div>
    </div>
  );
}
