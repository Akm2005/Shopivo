import type { Order } from "../../types";
import { formatCurrency } from "../../utils/format";

interface OrdersTableProps {
  orders: Order[];
  compact?: boolean;
}

export default function OrdersTable({ orders, compact = false }: OrdersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr className="border-y border-black/[.07] text-[11px] font-semibold uppercase tracking-wider text-muted">
            <th className="py-3 pl-5">Order</th><th className="py-3">Customer</th><th className="py-3">Date</th><th className="py-3">Status</th><th className="py-3 pr-5 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[.06]">
          {(compact ? orders.slice(0, 5) : orders).map((order) => (
            <tr key={order.id} className="text-sm hover:bg-[#fbfcfa]">
              <td className="py-4 pl-5 font-medium text-ink">{order.id}</td>
              <td className="py-4"><p className="font-medium text-ink">{order.customer}</p><p className="mt-0.5 text-xs text-muted">{order.email}</p></td>
              <td className="py-4 text-muted">{order.date}</td>
              <td className="py-4"><StatusBadge status={order.status} /></td>
              <td className="py-4 pr-5 text-right font-medium">{formatCurrency(order.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatusBadge({ status }: { status: Order["status"] }) {
  const styles: Record<Order["status"], string> = {
    Delivered: "bg-[#eaf4ed] text-[#246b4b]",
    Processing: "bg-[#fff4df] text-[#a56808]",
    Shipped: "bg-[#eaf1fb] text-[#3d65a2]",
    Cancelled: "bg-[#fbeaea] text-[#b14343]",
  };

  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}
