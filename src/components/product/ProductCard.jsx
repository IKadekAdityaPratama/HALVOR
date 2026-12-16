import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { formatIDR } from '../../utils/formatters';
import ProductImage from '../common/ProductImage';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group flex flex-col h-full bg-white border border-neutral-200 hover:border-neutral-900 transition-colors duration-300">
      <Link to={`/products/${product.slug}`} className="block relative">
        <ProductImage
          src={product.image_url}
          fallbackSrc={product.fallback_image_url}
          alt={`${product.brand} - ${product.name}`}
          containerClassName="aspect-[4/5] bg-[#FAF9F7]"
          className="group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-neutral-700 border border-neutral-200">
          {product.volume_ml} ml
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B3E] font-semibold">
              {product.brand}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-neutral-400">
              {product.concentration}
            </p>
          </div>
          <Link to={`/products/${product.slug}`} className="block">
            <h3 className="font-display text-2xl font-medium text-neutral-950 group-hover:text-neutral-600 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-neutral-500 line-clamp-1">{product.scent_character}</p>
        </div>

        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
          <p className="font-mono text-sm font-semibold text-neutral-950">
            {formatIDR(product.price)}
          </p>
          {onAddToCart && (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] bg-neutral-950 text-white hover:bg-[#C6A464] hover:text-neutral-950 transition-colors duration-200 shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Tambah</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
