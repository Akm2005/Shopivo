import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, Heart, Leaf, PackageCheck, Search, ShieldCheck, Sparkles, Truck } from "lucide-react";
import productsData from "../data/products.json";
import ProductCard from "../components/store/ProductCard";
import StoreHeader from "../components/store/StoreHeader";
import CartDrawer from "../components/store/CartDrawer";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types";

const products = productsData as Product[];
const categories = ["Everything", "Home & Living", "Accessories", "Kitchen"];

export default function Storefront() {
  const [category, setCategory] = useState("Everything");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const cart = useCart();

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "Everything" || product.category === category;
      const matchesSearch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const addToCart = (product: Product) => {
    cart.addItem(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 1200);
  };

  const checkout = () => {
    cart.clearCart();
    setCartOpen(false);
    setNotice("Order placed — thanks for shopping with Shopivo!");
    window.setTimeout(() => setNotice(""), 4000);
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <StoreHeader cartCount={cart.count} onCartClick={() => setCartOpen(true)} search={search} onSearchChange={setSearch} />
      <main>
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-8 lg:pb-16 lg:pt-12">
          <div className="relative min-h-[430px] overflow-hidden rounded-[28px] bg-[#edf1e9] md:min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90"
              alt="A calm, sunlit living room with thoughtful everyday details"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#18271e]/75 via-[#18271e]/35 to-transparent" />
            <div className="relative flex min-h-[430px] max-w-xl flex-col justify-center px-7 py-12 text-white md:min-h-[500px] md:px-14">
              <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-sm"><Sparkles className="h-3.5 w-3.5 text-lime" /> Good things, thoughtfully found</span>
              <h1 className="max-w-lg text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl">Make room for <span className="font-serif italic text-lime">everyday</span> lovely.</h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/80 md:text-base">Considered essentials for slower mornings, softer spaces, and all the little moments in between.</p>
              <a href="#shop" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-white">Find your favorite <ArrowRight className="h-4 w-4" /></a>
              <div className="mt-12 flex items-center gap-2 text-xs text-white/75"><span className="flex -space-x-2"><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#d6b7a3] text-[9px] text-ink">A</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#c4d2bc] text-[9px] text-ink">M</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#e6d6a9] text-[9px] text-ink">J</span></span><span>Loved by 2,400+ happy homes</span></div>
            </div>
          </div>
        </section>

        <section id="shop" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 lg:px-8 lg:pb-24">
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-brand">A good place to start</p><h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">Little things, big joy.</h2><p className="mt-2 text-sm text-muted">The pieces everyone keeps coming back for.</p></div>
            <a href="#shop" className="hidden items-center gap-2 text-sm font-semibold text-brand sm:inline-flex">Explore all <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="mb-7 flex flex-wrap items-center gap-2">
            {categories.map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2.5 text-xs font-medium transition ${category === item ? "bg-ink text-white" : "bg-canvas text-muted hover:bg-[#edf1e9] hover:text-ink"}`}>{item}</button>
            ))}
            <label className="ml-auto flex h-10 w-full items-center gap-2 rounded-full bg-canvas px-4 sm:hidden"><Search className="h-4 w-4 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} added={addedId === product.id} />)}
            </div>
          ) : <div className="rounded-2xl bg-canvas py-16 text-center"><p className="font-medium">No finds just yet</p><p className="mt-1 text-sm text-muted">Try another search or category.</p></div>}
        </section>

        <section id="about" className="bg-[#f5f7f3]">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-[1fr_1.2fr] md:items-center md:py-20 lg:px-8">
            <div><span className="text-xs font-semibold uppercase tracking-[.16em] text-brand">A little more thoughtful</span><h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">Good things should feel good.</h2><p className="mt-4 max-w-md text-sm leading-6 text-muted">We seek out useful, lovely things made with care. Less, but better — for you, and for the places we call home.</p><a href="#shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">A bit about us <ArrowRight className="h-4 w-4" /></a></div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[{ icon: Leaf, title: "Made with care", copy: "Thoughtful materials, better choices." }, { icon: PackageCheck, title: "Small-batch finds", copy: "Chosen for quality, not quantity." }, { icon: Truck, title: "A lighter footprint", copy: "Carbon-conscious delivery, always." }, { icon: Heart, title: "Here for the long run", copy: "Pieces you’ll love for years." }].map(({ icon: Icon, title, copy }) => <div key={title} className="rounded-2xl bg-white p-5 sm:p-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf4ee] text-brand"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-muted">{copy}</p></div>)}
            </div>
          </div>
        </section>
        <section className="mx-auto flex max-w-7xl flex-col items-center px-5 py-14 text-center lg:px-8">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-brand"><ShieldCheck className="h-6 w-6" /></span>
          <h2 className="mt-4 text-2xl font-medium">A little peace of mind.</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">Easy 30-day returns, secure checkout, and a real human ready to help whenever you need us.</p>
          <a href="#shop" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">Shop with confidence <ChevronDown className="h-4 w-4 -rotate-90" /></a>
        </section>
      </main>
      <footer className="bg-ink px-5 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center lg:px-3">
          <a href="#" className="flex items-center gap-2 text-lg font-bold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-lime text-brand"><Sparkles className="h-4 w-4" /></span>shopivo</a>
          <p className="text-xs text-white/60">Little things for a lovely everyday. © 2026 Shopivo.</p>
          <a href="/admin" className="text-xs text-white/70 transition hover:text-lime">Store admin <ArrowRight className="ml-1 inline h-3 w-3" /></a>
        </div>
      </footer>
      {notice && <div role="status" className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-soft"><Check className="h-4 w-4 text-lime" />{notice}</div>}
      <CartDrawer open={cartOpen} items={cart.items} subtotal={cart.subtotal} onClose={() => setCartOpen(false)} onUpdate={cart.updateQuantity} onCheckout={checkout} />
    </div>
  );
}
