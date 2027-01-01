import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Sparkles,
  Users,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminLayout() {
  const location = useLocation();
  const pageName = navigation.find((item) => item.to === location.pathname)?.label ?? "Overview";

  return (
    <div className="min-h-screen bg-[#f7f8f7] md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-black/[.07] bg-white px-4 py-6 md:flex">
        <Link to="/admin" className="mb-9 flex items-center gap-2 px-2 text-lg font-bold tracking-tight text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-lime text-brand"><Sparkles className="h-[18px] w-[18px]" /></span>
          shopivo <span className="ml-1 rounded bg-canvas px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted">admin</span>
        </Link>
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.13em] text-muted">Workspace</p>
        <nav className="space-y-1">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-[#edf4ee] text-brand" : "text-muted hover:bg-canvas hover:text-ink"
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
              {label === "Orders" && <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-ink">6</span>}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="mb-5 rounded-xl bg-canvas p-4">
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Need a hand?</p><CircleHelp className="h-4 w-4 text-muted" /></div>
            <p className="mt-1 text-xs leading-relaxed text-muted">Our support team is just a message away.</p>
            <button className="mt-3 text-xs font-semibold text-brand">Visit help center <ArrowUpRight className="ml-1 inline h-3 w-3" /></button>
          </div>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-canvas"><Settings className="h-[18px] w-[18px]" /> Settings</button>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-canvas"><LogOut className="h-[18px] w-[18px]" /> Sign out</button>
          <div className="mt-4 flex items-center gap-3 border-t border-black/[.07] px-2 pt-5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#f0dfd0] text-xs font-bold text-[#77523d]">JD</div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Jordan Davis</p><p className="truncate text-xs text-muted">jordan@shopivo.com</p></div>
            <ChevronDown className="h-4 w-4 text-muted" />
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-[72px] items-center justify-between border-b border-black/[.07] bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted">Workspace</span><span className="text-muted">/</span><span className="text-sm font-semibold">{pageName}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-canvas">View store <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></Link>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#f0dfd0] text-xs font-bold text-[#77523d] md:hidden">JD</div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 lg:px-10"><Outlet /></main>
      </div>
    </div>
  );
}
