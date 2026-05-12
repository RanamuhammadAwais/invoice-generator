"use client";
import { forwardRef } from "react";
import { InvoiceData, CURRENCIES } from "@/types/invoice";
import { calculateSubtotal, calculateDiscount, calculateTax, calculateTotal, formatCurrency } from "@/lib/calculations";

interface Props {
  invoice: InvoiceData;
}

const InvoicePreview = forwardRef<HTMLDivElement, Props>(({ invoice }, ref) => {
  const subtotal = calculateSubtotal(invoice);
  const discount = calculateDiscount(invoice);
  const tax = calculateTax(invoice);
  const total = calculateTotal(invoice);
  const fmt = (n: number) => formatCurrency(n, invoice.currency);
  const curr = CURRENCIES.find((c) => c.code === invoice.currency);

  const statusColors: Record<string, string> = {
    draft: "#94a3b8",
    sent: "#3b82f6",
    paid: "#10b981",
    overdue: "#ef4444",
  };

  return (
    <div
      ref={ref}
      id="invoice-preview"
      className="print-area bg-white text-gray-900 rounded-2xl overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "842px", maxWidth: "794px", margin: "0 auto" }}
    >
      {/* Top accent bar */}
      <div style={{ height: 6, background: "linear-gradient(90deg, #4550ea 0%, #7c96ff 50%, #4550ea 100%)" }} />

      {/* Header */}
      <div style={{ padding: "40px 48px 32px", background: "linear-gradient(135deg, #0f1523 0%, #1a1d52 100%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: "#ffffff", letterSpacing: "-1px", fontFamily: "'Syne', sans-serif" }}>
              INVOICE
            </div>
            <div style={{ color: "#7c96ff", fontSize: 14, marginTop: 4, fontFamily: "monospace" }}>
              #{invoice.invoiceNumber}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            {invoice.from.name ? (
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#ffffff" }}>{invoice.from.name}</div>
                {invoice.from.website && (
                  <div style={{ fontSize: 12, color: "#7c96ff", marginTop: 2 }}>{invoice.from.website}</div>
                )}
              </div>
            ) : (
              <div style={{ width: 120, height: 40, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>LOGO</span>
              </div>
            )}
            <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 999, background: `${statusColors[invoice.status]}20`, border: `1px solid ${statusColors[invoice.status]}50` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColors[invoice.status] }} />
              <span style={{ fontSize: 11, color: statusColors[invoice.status], fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{invoice.status}</span>
            </div>
          </div>
        </div>

        {/* Dates */}
        <div style={{ display: "flex", gap: 32, marginTop: 28 }}>
          {[["Issue Date", invoice.issueDate], ["Due Date", invoice.dueDate], ["Payment Terms", invoice.paymentTerms]].map(([label, value]) => (
            <div key={label}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 13, color: "#e8eaf0", fontWeight: 500 }}>{value}</div>
            </div>
          ))}
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Total Due</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#7c96ff" }}>{fmt(total)}</div>
          </div>
        </div>
      </div>

      {/* From / To */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderBottom: "1px solid #e8ecf5" }}>
        {[{ label: "From", data: invoice.from }, { label: "To", data: invoice.to }].map(({ label, data }, i) => (
          <div key={label} style={{ padding: "28px 48px", borderRight: i === 0 ? "1px solid #e8ecf5" : "none", background: i === 0 ? "#f8f9ff" : "white" }}>
            <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, marginBottom: 10 }}>{label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 6 }}>{data.name || `${label === "From" ? "Your Company" : "Client Name"}`}</div>
            {data.address && <div style={{ fontSize: 13, color: "#4b5563", lineHeight: 1.6 }}>{data.address}</div>}
            {(data.city || data.country) && <div style={{ fontSize: 13, color: "#4b5563" }}>{[data.city, data.country].filter(Boolean).join(", ")}</div>}
            {data.email && <div style={{ fontSize: 13, color: "#4550ea", marginTop: 6 }}>{data.email}</div>}
            {data.phone && <div style={{ fontSize: 13, color: "#4b5563" }}>{data.phone}</div>}
          </div>
        ))}
      </div>

      {/* Line Items Table */}
      <div style={{ padding: "0 48px 32px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 24 }}>
          <thead>
            <tr style={{ background: "linear-gradient(135deg, #0f1523, #1a1d52)" }}>
              {[["Description", "50%", "left"], ["Qty", "10%", "center"], ["Unit Price", "20%", "right"], ["Amount", "20%", "right"]].map(([h, w, align]) => (
                <th key={h} style={{ width: w, padding: "12px 16px", fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: align as "left" | "center" | "right", fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoice.lineItems.map((item, i) => (
              <tr key={item.id} style={{ background: i % 2 === 0 ? "white" : "#f8f9ff", borderBottom: "1px solid #e8ecf5" }}>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#111827" }}>{item.description || `Item ${i + 1}`}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151", textAlign: "center" }}>{item.quantity}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151", textAlign: "right" }}>{fmt(item.unitPrice)}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#111827", textAlign: "right", fontWeight: 600 }}>{fmt(item.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
          <div style={{ minWidth: 260 }}>
            {[
              ["Subtotal", fmt(subtotal), false],
              ...(invoice.discountRate > 0 ? [[`Discount (${invoice.discountRate}%)`, `-${fmt(discount)}`, false]] : []),
              ...(invoice.taxRate > 0 ? [[`Tax (${invoice.taxRate}%)`, fmt(tax), false]] : []),
            ].map(([label, value, bold]) => (
              <div key={label as string} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #e8ecf5", fontSize: 13, color: "#4b5563", fontWeight: bold ? 700 : 400 }}>
                <span>{label}</span><span>{value}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", marginTop: 8, background: "linear-gradient(135deg, #0f1523, #1a1d52)", borderRadius: 12 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Total ({curr?.code || invoice.currency})</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#7c96ff" }}>{fmt(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ margin: "0 48px", borderTop: "1px solid #e8ecf5", padding: "24px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: invoice.bankName ? "1fr 1fr" : "1fr", gap: 32 }}>
          {invoice.bankName && (
            <div>
              <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, marginBottom: 8 }}>Payment Details</div>
              {[["Bank", invoice.bankName], ["Account", invoice.accountNumber], ["Routing/SWIFT", invoice.routingNumber]].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} style={{ fontSize: 12, color: "#374151", marginBottom: 3 }}>
                  <span style={{ color: "#9ca3af" }}>{k}: </span>{v}
                </div>
              ))}
            </div>
          )}
          {invoice.notes && (
            <div>
              <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, marginBottom: 8 }}>Notes</div>
              <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.6 }}>{invoice.notes}</div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: "16px 48px", background: "#f8f9ff", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e8ecf5" }}>
        <div style={{ fontSize: 11, color: "#9ca3af" }}>Generated with InvoiceForge</div>
        <div style={{ fontSize: 11, color: "#9ca3af" }}>{invoice.invoiceNumber} · {invoice.issueDate}</div>
      </div>
    </div>
  );
});

InvoicePreview.displayName = "InvoicePreview";
export default InvoicePreview;
