"use client";
import { useEffect, useState } from "react";
import { Clock, Trash2, FileText, ChevronRight } from "lucide-react";
import { InvoiceData } from "@/types/invoice";
import { getInvoices, deleteInvoice } from "@/lib/storage";
import { formatCurrency, calculateTotal } from "@/lib/calculations";
import { toast } from "sonner";

interface Props { onLoad: (inv: InvoiceData) => void; }

export default function RecentInvoices({ onLoad }: Props) {
  const [invoices, setInvoices] = useState<InvoiceData[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => { setInvoices(getInvoices()); }, [open]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteInvoice(id);
    setInvoices(getInvoices());
    toast.success("Invoice deleted");
  };

  const statusColor: Record<string, string> = {
    draft: "text-slate-400 bg-slate-400/10",
    sent: "text-blue-400 bg-blue-400/10",
    paid: "text-emerald-400 bg-emerald-400/10",
    overdue: "text-red-400 bg-red-400/10",
  };

  if (invoices.length === 0) return null;

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/3 transition-colors"
      >
        <div className="flex items-center gap-2 text-sm text-white/50">
          <Clock size={14} />
          <span>Recent Invoices</span>
          <span className="bg-ink-600/30 text-ink-300 text-xs px-2 py-0.5 rounded-full">{invoices.length}</span>
        </div>
        <ChevronRight size={14} className={`text-white/30 transition-transform ${open ? "rotate-90" : ""}`} />
      </button>

      {open && (
        <div className="border-t border-white/5 max-h-64 overflow-y-auto">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              onClick={() => { onLoad(inv); setOpen(false); }}
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer group border-b border-white/3 last:border-0 transition-colors"
            >
              <FileText size={14} className="text-ink-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white/80 font-medium truncate">{inv.invoiceNumber}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${statusColor[inv.status] || statusColor.draft}`}>{inv.status}</span>
                </div>
                <div className="text-xs text-white/30 truncate">{inv.to.name || "—"} · {inv.issueDate}</div>
              </div>
              <div className="text-sm font-mono text-white/60 shrink-0">{formatCurrency(calculateTotal(inv), inv.currency)}</div>
              <button
                onClick={(e) => handleDelete(inv.id, e)}
                className="text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-1 rounded"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
