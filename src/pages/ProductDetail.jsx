import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Check, ImageOff, Loader2, ArrowRight } from 'lucide-react';
import { productsApi, variantsApi } from '../api/catalog';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Button, Spinner, Alert } from '../components/ui';
import { formatPrice, getImageUrl } from '../utils/format';

function isLightColor(hex) {
  if (!hex) return false;
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150;
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState(null);
  const [variantDetail, setVariantDetail] = useState(null); // يحمل available_stock والمقاسات الدقيقة
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState(null); // { type: 'error'|'success', message }
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    productsApi
      .get(id)
      .then(({ data }) => {
        setProduct(data.product);
        const firstVariant = data.product.variants?.[0];
        if (firstVariant) setSelectedVariantId(firstVariant.id);
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  // عند تغيير الـ variant المختار، نجلب تفاصيله الدقيقة (مع available_stock والمقاسات)
  useEffect(() => {
    if (!selectedVariantId) return;
    setVariantDetail(null);
    setSelectedSizeId(null);
    setQuantity(1);
    setFeedback(null);
    variantsApi.get(selectedVariantId).then(({ data }) => {
      setVariantDetail(data.variant);
    });
  }, [selectedVariantId]);

  const uniqueColors = useMemo(() => {
    if (!product) return [];
    const map = new Map();
    (product.variants || []).forEach((v) => {
      if (v.color) map.set(v.id, { variantId: v.id, color: v.color, name: v.name });
    });
    return [...map.values()];
  }, [product]);

  const hasSizes = (variantDetail?.sizes || []).length > 0;

  const availableStock = useMemo(() => {
    if (!variantDetail) return 0;
    if (hasSizes) {
      if (!selectedSizeId) return 0;
      const sizePivot = variantDetail.sizes.find((s) => s.id === selectedSizeId);
      return sizePivot?.pivot?.stock_quantity ?? 0;
    }
    return variantDetail.stock_quantity ?? 0;
  }, [variantDetail, hasSizes, selectedSizeId]);

  const canAddToCart =
    variantDetail && (!hasSizes || selectedSizeId) && availableStock > 0 && quantity <= availableStock;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/products/${id}` } } });
      return;
    }
    setIsSubmitting(true);
    setFeedback(null);
    const result = await addToCart({
      variant_id: selectedVariantId,
      size_id: hasSizes ? selectedSizeId : null,
      quantity,
    });
    setIsSubmitting(false);
    if (result.success) {
      setFeedback({ type: 'success', message: 'تم إضافة المنتج إلى السلة بنجاح' });
    } else {
      setFeedback({ type: 'error', message: result.message });
    }
  };

  if (isLoading) return <Spinner className="py-32" />;
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <p className="font-display text-3xl italic">المنتج غير موجود</p>
        <Link
          to="/products"
          className="eyebrow draw-underline text-mist mt-4 inline-flex items-center gap-1.5"
        >
          <ArrowRight size={14} strokeWidth={1.75} />
          عودة إلى المتجر
        </Link>
      </div>
    );
  }

  const imageUrl = getImageUrl(variantDetail?.image_url);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 animate-fade-in-up">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="aspect-[3/4] bg-stone overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={variantDetail?.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
              <ImageOff size={28} strokeWidth={1.4} className="text-stone-dark" />
              <span className="font-display italic text-mist text-xl">{product.name}</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="eyebrow text-mist">{product.category?.name}</span>
          <h1 className="font-display text-4xl italic mt-2 mb-4">
            {variantDetail?.name || product.name}
          </h1>
          <p className="text-xl mb-8">
            {variantDetail ? `${formatPrice(variantDetail.price)} $` : '—'}
          </p>

          {product.description && (
            <p className="text-mist text-sm leading-relaxed mb-10">{product.description}</p>
          )}

          {/* Color selection */}
          {uniqueColors.length > 0 && (
            <div className="mb-8">
              <span className="eyebrow text-ink block mb-3">
                اللون{variantDetail?.color ? `: ${variantDetail.color.name}` : ''}
              </span>
              <div className="flex gap-2.5">
                {uniqueColors.map(({ variantId, color }) => (
                  <button
                    key={variantId}
                    onClick={() => setSelectedVariantId(variantId)}
                    title={color.name}
                    className={`relative w-9 h-9 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                      selectedVariantId === variantId ? 'border-ink scale-110' : 'border-stone-dark hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex_color }}
                    aria-label={color.name}
                  >
                    {selectedVariantId === variantId && (
                      <Check
                        size={14}
                        strokeWidth={2.5}
                        className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                        style={{ color: isLightColor(color.hex_color) ? '#0A0A0A' : '#FAFAF8' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size selection */}
          {hasSizes && (
            <div className="mb-8">
              <span className="eyebrow text-ink block mb-3">المقاس</span>
              <div className="flex flex-wrap gap-2">
                {variantDetail.sizes
                  .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
                  .map((size) => {
                    const stock = size.pivot?.stock_quantity ?? 0;
                    const disabled = stock <= 0;
                    return (
                      <button
                        key={size.id}
                        disabled={disabled}
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`eyebrow px-4 py-2.5 border transition-colors ${
                          disabled
                            ? 'border-stone text-stone-dark cursor-not-allowed line-through'
                            : selectedSizeId === size.id
                            ? 'border-ink bg-ink text-paper'
                            : 'border-stone-dark text-ink hover:border-ink'
                        }`}
                      >
                        {size.name}
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Stock info */}
          {variantDetail && (!hasSizes || selectedSizeId) && (
            <p className={`text-xs mb-6 ${availableStock > 0 ? 'text-mist' : 'text-error'}`}>
              {availableStock > 0 ? `متوفر: ${availableStock} قطعة` : 'غير متوفر حالياً'}
            </p>
          )}

          {/* Quantity */}
          {availableStock > 0 && (
            <div className="mb-8">
              <span className="eyebrow text-ink block mb-3">الكمية</span>
              <div className="flex items-center border border-stone-dark w-fit">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-stone transition-colors duration-300"
                  aria-label="تقليل الكمية"
                >
                  <Minus size={14} strokeWidth={2} />
                </button>
                <span className="w-12 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(availableStock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-stone transition-colors duration-300"
                  aria-label="زيادة الكمية"
                >
                  <Plus size={14} strokeWidth={2} />
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <div className="mb-6">
              <Alert variant={feedback.type === 'success' ? 'success' : 'error'}>
                {feedback.message}
              </Alert>
            </div>
          )}

          <Button
            onClick={handleAddToCart}
            disabled={!canAddToCart || isSubmitting}
            icon={isSubmitting ? Loader2 : ShoppingBag}
            className={`w-full md:w-auto ${isSubmitting ? '[&_svg]:animate-spin' : ''}`}
          >
            {isSubmitting ? 'جارٍ الإضافة...' : 'أضف إلى السلة'}
          </Button>

          {!isAuthenticated && (
            <p className="text-xs text-mist mt-4">
              يلزم{' '}
              <Link to="/login" className="underline">
                تسجيل الدخول
              </Link>{' '}
              لإضافة منتجات إلى السلة.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
