import { Link } from 'react-router-dom';
import { ImageOff, ArrowUpRight } from 'lucide-react';
import { formatPrice, getImageUrl } from '../utils/format';

export default function ProductCard({ product }) {
  const variants = product.variants || [];
  const firstVariant = variants[0];
  const prices = variants.map((v) => Number(v.price)).filter((n) => !Number.isNaN(n));
  const minPrice = prices.length ? Math.min(...prices) : null;
  const imageUrl = getImageUrl(firstVariant?.image_url);

  // ألوان فريدة لعرضها كـ swatches أسفل البطاقة
  const uniqueColors = [
    ...new Map(variants.filter((v) => v.color).map((v) => [v.color.id, v.color])).values(),
  ];

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="aspect-[3/4] bg-stone overflow-hidden mb-4 relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={firstVariant?.name || product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <ImageOff size={22} strokeWidth={1.4} className="text-stone-dark" />
            <span className="font-display italic text-mist text-lg">{product.name}</span>
          </div>
        )}

        {/* Quick-view affordance on hover */}
        <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-paper/0 group-hover:bg-paper/95 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100">
          <ArrowUpRight size={15} strokeWidth={1.75} className="text-ink" />
        </div>
      </div>

      <h3 className="draw-underline font-display text-lg leading-snug mb-1">
        {firstVariant?.name || product.name}
      </h3>
      <p className="eyebrow text-mist mb-2">{product.category?.name}</p>

      <div className="flex items-center justify-between">
        <p className="text-sm">
          {minPrice !== null ? (
            <>
              <span className="text-mist">من </span>
              {formatPrice(minPrice)} $
            </>
          ) : (
            <span className="text-mist">السعر غير متاح</span>
          )}
        </p>

        {uniqueColors.length > 0 && (
          <div className="flex gap-1.5">
            {uniqueColors.slice(0, 4).map((color) => (
              <span
                key={color.id}
                title={color.name}
                className="w-3.5 h-3.5 rounded-full border border-stone-dark"
                style={{ backgroundColor: color.hex_color }}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
