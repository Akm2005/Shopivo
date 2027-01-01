import { ArrowRight, Download, Package, ShoppingCart, Users, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import ordersData from "../../data/orders.json";
import type { Order } from "../../types";
import OrdersTable from "../../components/admin/OrdersTable";
import StatCard from "../../components/admin/StatCard";

const orders = ordersData as Order[];
const chartValues = [36, 44, 38, 57, 48, 63, 54, 72, 58, 67, 82, 74, 91, 76, 86, 71, 95, 78, 89, 73, 99, 85, 94, 80];

export default function AdminDashboard() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-sm text-muted">Friday, December 18, 2026</p><h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Good morning, Jordan <span aria-hidden="true">✦</span></h1><p className="mt-2 text-sm text-muted">Here’s what’s happening with your store today.</p></div>
        <button className="inline-flex w-fit items-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm font-medium hover:bg-canvas"><Download className="h-4 w-4" /> Export report</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value="$24,580" change="12.8%" icon={Wallet} />
        <StatCard label="Total orders" value="384" change="8.2%" icon={ShoppingCart} />
        <StatCard label="Products sold" value="1,248" change="4.3%" icon={Package} />
        <StatCard label="New customers" value="76" change="2.1%" positive={false} icon={Users} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr]">
        <section className="rounded-xl border border-black/[.07] bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="font-semibold">Revenue over time</h2><p className="mt-1 text-xs text-muted">Track how your store is performing</p></div>
            <select aria-label="Revenue time period" className="rounded-lg border border-black/10 bg-white px-3 py-2 text-xs font-medium text-ink outline-none"><option>Last 30 days</option><option>Last 7 days</option><option>This year</option></select>
          </div>
          <div className="mt-6 flex h-56 items-end gap-1.5 border-b border-l border-black/[.07] px-2 pb-0 pt-3 sm:gap-2">
            {chartValues.map((height, index) => <div key={index} className="group relative flex h-full flex-1 items-end"><span className={`w-full rounded-t-sm transition ${index === 20 ? "bg-brand" : "bg-[#dce9df] hover:bg-brand/60"}`} style={{ height: `${height}%` }} /></div>)}
          </div>
          <div className="mt-3 flex justify-between pl-2 text-[10px] text-muted"><span>Nov 19</span><span>Nov 26</span><span>Dec 3</span><span>Dec 10</span><span>Dec 18</span></div>
        </section>
        <section className="rounded-xl border border-black/[.07] bg-white p-5 md:p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-semibold">Top products</h2><p className="mt-1 text-xs text-muted">Best performing this month</p></div><Link to="/admin/products" aria-label="View all products" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-canvas"><ArrowRight className="h-4 w-4" /></Link></div>
          <div className="mt-5 space-y-4">
            {[{ name: "Everyday Ceramic Mug", category: "Home & Living", sales: 148, value: "$3,552", image: "photo-1514228742587-6b1558fcca3d" }, { name: "Sculpted Table Lamp", category: "Home & Living", sales: 96, value: "$8,544", image: "photo-1507473885765-e6ed057f782c" }, { name: "Canvas Weekend Tote", category: "Accessories", sales: 82, value: "$3,936", image: "photo-1544816155-12df9643f363" }, { name: "Soft Knit Throw", category: "Home & Living", sales: 64, value: "$4,864", image: "photo-1600210492486-724fe5c67fb0" }].map((product, index) => <div key={product.name} className="flex items-center gap-3"><span className="text-xs font-medium text-muted">0{index + 1}</span><img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=100&q=75`} alt="" className="h-11 w-11 rounded-lg object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{product.name}</p><p className="mt-0.5 text-xs text-muted">{product.category} · {product.sales} sold</p></div><p className="text-sm font-semibold">{product.value}</p></div>)}
          </div>
        </section>
      </div>
      <section className="overflow-hidden rounded-xl border border-black/[.07] bg-white">
        <div className="flex items-center justify-between px-5 py-5 md:px-6"><div><h2 className="font-semibold">Recent orders</h2><p className="mt-1 text-xs text-muted">Keep an eye on your latest orders.</p></div><Link to="/admin/orders" className="inline-flex items-center gap-1 text-xs font-semibold text-brand">View all <ArrowRight className="h-3.5 w-3.5" /></Link></div>
        <OrdersTable orders={orders} compact />
      </section>
    </div>
  );
}
