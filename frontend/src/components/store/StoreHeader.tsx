import { ArrowUpRight, Search, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

interface StoreHeaderProps {
  cartCount: number;
  onCartClick: () => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function StoreHeader({
  cartCount,
  onCartClick,
  search,
  onSearchChange,
}: StoreHeaderProps) {
  return (
    <>
      <div className="bg-brand px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        A little something for your everyday. Enjoy free shipping over $75.
        <ArrowUpRight className="ml-1 inline h-3 w-3" />
      </div>
      <header className="sticky top-0 z-30 border-b border-black/[.06] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-ink">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-lime text-brand">
              <Sparkles className="h-[18px] w-[18px]" />
            </span>
            shopivo
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            <a href="#shop" className="hover:text-brand">Shop all</a>
            <a href="#shop" className="hover:text-brand">Home & living</a>
            <a href="#shop" className="hover:text-brand">Accessories</a>
            <a href="#about" className="hover:text-brand">Our story</a>
          </nav>
          <div className="flex items-center gap-2">
            <label className="hidden h-10 items-center gap-2 rounded-full bg-canvas px-4 sm:flex">
              <Search className="h-4 w-4 text-muted" />
              <input
                aria-label="Search products"
                className="w-32 bg-transparent text-sm outline-none placeholder:text-muted focus:w-44"
                placeholder="Search finds..."
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
              />
            </label>
            <button
              onClick={onCartClick}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-canvas"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
