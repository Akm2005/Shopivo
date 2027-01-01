import { Check, Plus, Star } from "lucide-react";
import type { Product } from "../../types";
import { formatCurrency } from "../../utils/format";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  added: boolean;
}

export default function ProductCard({ product, onAdd, added }: ProductCardProps) {
  return (
    <article className="group min-w-0">
      <div className={`relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-gradient-to-br ${product.color}`}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft transition hover:bg-brand hover:text-white"
        >
          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>
      <div className="pt-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium leading-snug text-ink">{product.name}</p>
            <p className="mt-1 text-xs text-muted">{product.category}</p>
          </div>
          <span className="whitespace-nowrap text-sm font-semibold text-ink">{formatCurrency(product.price)}</span>
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs text-muted">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-medium text-ink">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>
      </div>
    </article>
  );
}
