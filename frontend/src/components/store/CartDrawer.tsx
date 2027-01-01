import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { CartItem } from "../../types";
import { formatCurrency } from "../../utils/format";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  subtotal: number;
  onClose: () => void;
  onUpdate: (productId: number, quantity: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  open,
  items,
  subtotal,
  onClose,
  onUpdate,
  onCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button aria-label="Close cart" onClick={onClose} className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/[.07] px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Your bag <span className="text-muted">({items.length})</span></h2>
          </div>
          <button onClick={onClose} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-canvas">
            <X className="h-5 w-5" />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-canvas"><ShoppingBag className="h-7 w-7 text-muted" /></div>
            <h3 className="mt-5 text-lg font-semibold">Your bag is taking a break</h3>
            <p className="mt-2 text-sm text-muted">Find something lovely to bring home.</p>
            <button onClick={onClose} className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand/90">Keep exploring</button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4">
                  <img src={product.image} alt="" className="h-24 w-20 rounded-xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                    <div className="flex justify-between gap-2">
                      <div><p className="text-sm font-medium">{product.name}</p><p className="mt-1 text-xs text-muted">{product.category}</p></div>
                      <p className="text-sm font-semibold">{formatCurrency(product.price * quantity)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button aria-label="Decrease quantity" onClick={() => onUpdate(product.id, quantity - 1)} className="grid h-7 w-7 place-items-center rounded-full border border-black/10"><Minus className="h-3 w-3" /></button>
                      <span className="text-sm">{quantity}</span>
                      <button aria-label="Increase quantity" onClick={() => onUpdate(product.id, quantity + 1)} className="grid h-7 w-7 place-items-center rounded-full border border-black/10"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-black/[.07] p-6">
              <div className="mb-4 flex justify-between text-sm"><span className="text-muted">Subtotal</span><span className="font-semibold">{formatCurrency(subtotal)}</span></div>
              <p className="mb-4 text-xs text-muted">Shipping and taxes calculated at checkout.</p>
              <button onClick={onCheckout} className="w-full rounded-full bg-brand py-3.5 text-sm font-semibold text-white transition hover:bg-brand/90">Continue to checkout · {formatCurrency(subtotal)}</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
