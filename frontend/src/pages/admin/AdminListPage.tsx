import { useMemo, useState } from "react";
import { Download, Plus, Search, SlidersHorizontal } from "lucide-react";
import productsData from "../../data/products.json";
import ordersData from "../../data/orders.json";
import customersData from "../../data/customers.json";
import { StatusBadge } from "../../components/admin/OrdersTable";
import type { Customer, Order, Product } from "../../types";
import { formatCurrency } from "../../utils/format";

type Section = "products" | "orders" | "customers" | "analytics";

const content: Record<Section, { title: string; description: string; primary: string }> = {
  products: { title: "Products", description: "Manage your products, prices, and inventory.", primary: "Add product" },
  orders: { title: "Orders", description: "See what’s coming in and keep things moving.", primary: "Export orders" },
  customers: { title: "Customers", description: "Get to know the people who make your store.", primary: "Export customers" },
  analytics: { title: "Analytics", description: "Understand your store performance at a glance.", primary: "Export report" },
};

export default function AdminListPage({ section }: { section: Section }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const title = content[section];

  const filteredProducts = useMemo(() => (productsData as Product[]).filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredOrders = useMemo(() => (ordersData as Order[]).filter((order) => `${order.id} ${order.customer} ${order.status}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredCustomers = useMemo(() => (customersData as Customer[]).filter((customer) => `${customer.name} ${customer.email}`.toLowerCase().includes(query.toLowerCase())), [query]);

  const showAction = () => {
    setMessage(section === "products" ? "Product creation will be available when the store is connected." : `${title.primary} is ready once the store is connected.`);
    window.setTimeout(() => setMessage(""), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title.title}</h1><p className="mt-2 text-sm text-muted">{title.description}</p></div>
        <button onClick={showAction} className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand/90">{section === "products" ? <Plus className="h-4 w-4" /> : <Download className="h-4 w-4" />}{title.primary}</button>
      </div>
      {section === "analytics" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[{ label: "Gross sales", value: "$24,580", delta: "+12.8%" }, { label: "Orders", value: "384", delta: "+8.2%" }, { label: "Average order value", value: "$64.01", delta: "+3.4%" }, { label: "Conversion rate", value: "3.24%", delta: "+0.6%" }, { label: "Returning customers", value: "38.6%", delta: "+4.1%" }, { label: "Refund rate", value: "1.2%", delta: "-0.3%" }].map((metric) => <article key={metric.label} className="rounded-xl border border-black/[.07] bg-white p-5"><p className="text-sm text-muted">{metric.label}</p><p className="mt-3 text-2xl font-semibold">{metric.value}</p><p className="mt-2 text-xs font-semibold text-brand">{metric.delta} <span className="font-normal text-muted">vs. last month</span></p></article>)}
          <section className="rounded-xl border border-black/[.07] bg-white p-5 sm:col-span-2 xl:col-span-3"><div className="flex justify-between"><div><h2 className="font-semibold">Sales overview</h2><p className="mt-1 text-xs text-muted">Daily sales for the last 30 days</p></div><span className="text-sm font-semibold text-brand">$24,580</span></div><div className="mt-6 flex h-48 items-end gap-1 border-b border-l border-black/[.07] px-2">{[30,40,34,52,47,63,52,70,62,75,60,82,72,89,75,66,92,78,87,74,96,81,90,69,85,97,77,89,75,100].map((height, index) => <div key={index} className="flex h-full flex-1 items-end"><span className={`w-full rounded-t-sm ${index === 29 ? "bg-brand" : "bg-[#dce9df]"}`} style={{ height: `${height}%` }} /></div>)}</div></section>
        </div>
      ) : (
        <section className="overflow-hidden rounded-xl border border-black/[.07] bg-white">
          <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
            <label className="flex h-10 max-w-sm items-center gap-2 rounded-lg border border-black/10 px-3"><Search className="h-4 w-4 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${section}...`} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" /></label>
            <button className="inline-flex w-fit items-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-sm text-ink hover:bg-canvas"><SlidersHorizontal className="h-4 w-4" /> Filters</button>
          </div>
          {section === "products" && <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-y border-black/[.07] text-[11px] font-semibold uppercase tracking-wider text-muted"><th className="py-3 pl-5">Product</th><th className="py-3">Category</th><th className="py-3">Price</th><th className="py-3">Inventory</th><th className="py-3 pr-5 text-right">Status</th></tr></thead><tbody className="divide-y divide-black/[.06]">{filteredProducts.map((product) => <tr key={product.id} className="text-sm hover:bg-[#fbfcfa]"><td className="py-3 pl-5"><div className="flex items-center gap-3"><img src={product.image} alt="" className="h-11 w-11 rounded-lg object-cover" /><span className="font-medium">{product.name}</span></div></td><td className="py-3 text-muted">{product.category}</td><td className="py-3 font-medium">{formatCurrency(product.price)}</td><td className="py-3 text-muted">{product.stock} in stock</td><td className="py-3 pr-5 text-right"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.stock < 10 ? "bg-[#fff4df] text-[#a56808]" : "bg-[#eaf4ed] text-[#246b4b]"}`}>{product.stock < 10 ? "Low stock" : "Active"}</span></td></tr>)}</tbody></table></div>}
          {section === "orders" && <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-y border-black/[.07] text-[11px] font-semibold uppercase tracking-wider text-muted"><th className="py-3 pl-5">Order</th><th className="py-3">Customer</th><th className="py-3">Date</th><th className="py-3">Status</th><th className="py-3">Items</th><th className="py-3 pr-5 text-right">Amount</th></tr></thead><tbody className="divide-y divide-black/[.06]">{filteredOrders.map((order) => <tr key={order.id} className="text-sm hover:bg-[#fbfcfa]"><td className="py-4 pl-5 font-medium">{order.id}</td><td className="py-4"><p className="font-medium">{order.customer}</p><p className="mt-0.5 text-xs text-muted">{order.email}</p></td><td className="py-4 text-muted">{order.date}</td><td className="py-4"><StatusBadge status={order.status} /></td><td className="py-4 text-muted">{order.items}</td><td className="py-4 pr-5 text-right font-medium">{formatCurrency(order.total)}</td></tr>)}</tbody></table></div>}
          {section === "customers" && <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-y border-black/[.07] text-[11px] font-semibold uppercase tracking-wider text-muted"><th className="py-3 pl-5">Customer</th><th className="py-3">Orders</th><th className="py-3">Total spent</th><th className="py-3 pr-5 text-right">Joined</th></tr></thead><tbody className="divide-y divide-black/[.06]">{filteredCustomers.map((customer, index) => <tr key={customer.id} className="text-sm hover:bg-[#fbfcfa]"><td className="py-4 pl-5"><div className="flex items-center gap-3"><span className={`grid h-9 w-9 place-items-center rounded-full text-xs font-semibold ${["bg-[#f0dfd0] text-[#77523d]", "bg-[#dce9df] text-brand", "bg-[#e4e0f3] text-[#5b4b91]"][index % 3]}`}>{customer.name.split(" ").map((part) => part[0]).join("")}</span><div><p className="font-medium">{customer.name}</p><p className="mt-0.5 text-xs text-muted">{customer.email}</p></div></div></td><td className="py-4 text-muted">{customer.orders}</td><td className="py-4 font-medium">{formatCurrency(customer.spent)}</td><td className="py-4 pr-5 text-right text-muted">{customer.joined}</td></tr>)}</tbody></table></div>}
          {((section === "products" && filteredProducts.length === 0) || (section === "orders" && filteredOrders.length === 0) || (section === "customers" && filteredCustomers.length === 0)) && <p className="px-5 py-12 text-center text-sm text-muted">No {section} match that search.</p>}
        </section>
      )}
      {message && <div role="status" className="fixed bottom-5 right-5 z-40 max-w-sm rounded-xl bg-ink px-5 py-3 text-sm text-white shadow-soft">{message}</div>}
    </div>
  );
}
