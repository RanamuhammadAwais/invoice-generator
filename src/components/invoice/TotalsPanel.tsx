"use client";
import { InvoiceData } from "@/types/invoice";
import { calculateSubtotal, calculateDiscount, calculateTax, calculateTotal, formatCurrency } from "@/lib/calculations";

export default function TotalsPanel({ invoice }: { invoice: InvoiceData }) {
  const subtotal = calculateSubtotal(invoice);
  const discount = calculateDiscount(invoice);
  const tax = calculateTax(invoice);
  const total = calculateTotal(invoice);
  const fmt = (n: number) => formatCurrency(n, invoice.currency);

  const rows = [
    { label: "Subtotal", value: fmt(subtotal), highlight: false },
    ...(invoice.discountRate > 0 ? [{ label: `Discount (${invoice.discountRate}%)`, value: `-${fmt(discount)}`, highlight: false, negative: true }] : []),
    ...(invoice.taxRate > 0 ? [{ label: `Tax (${invoice.taxRate}%)`, value: fmt(tax), highlight: false }] : []),
  ];

  return (
    <div className="glass rounded-2xl p-5">
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-white/5">
            <span className="text-sm text-white/50">{r.label}</span>
            <span className={`text-sm font-mono ${"negative" in r && r.negative ? "text-red-400" : "text-white/70"}`}>{r.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between items-center p-4 rounded-xl bg-ink-950/50 border border-ink-500/20 glow-ink">
        <div>
          <div className="text-xs text-white/40 uppercase tracking-wider">Total Due</div>
          <div className="text-xs text-ink-400/60 mt-0.5">{invoice.currency}</div>
        </div>
        <div className="text-2xl font-bold text-ink-300 font-display">{fmt(total)}</div>
      </div>
    </div>
  );
}
