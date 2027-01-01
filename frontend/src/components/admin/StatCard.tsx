import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: LucideIcon;
}

export default function StatCard({ label, value, change, positive = true, icon: Icon }: StatCardProps) {
  return (
    <article className="rounded-xl border border-black/[.07] bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf4ee] text-brand"><Icon className="h-[18px] w-[18px]" /></span>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 flex items-center gap-1 text-xs">
        <span className={`inline-flex items-center font-semibold ${positive ? "text-brand" : "text-red-600"}`}>
          {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}{change}
        </span>
        <span className="text-muted">vs. last month</span>
      </p>
    </article>
  );
}
