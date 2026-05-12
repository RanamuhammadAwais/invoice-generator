"use client";
import { useState, useCallback } from "react";
import { Plus, Trash2, GripVertical, Building2, User, FileText, CreditCard, StickyNote } from "lucide-react";
import { InvoiceData, LineItem, CURRENCIES } from "@/types/invoice";
import { v4 as uuidv4 } from "uuid";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface Props {
  invoice: InvoiceData;
  onChange: (invoice: InvoiceData) => void;
}

function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="p-2 rounded-lg bg-ink-600/20 text-ink-400">{icon}</div>
      <h2 className="text-sm font-semibold text-white/70 uppercase tracking-widest font-display">{title}</h2>
    </div>
  );
}

export default function InvoiceForm({ invoice, onChange }: Props) {
  const update = useCallback(
    (path: string, value: unknown) => {
      const parts = path.split(".");
      const next = JSON.parse(JSON.stringify(invoice));
      let obj: Record<string, unknown> = next;
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]] as Record<string, unknown>;
      obj[parts[parts.length - 1]] = value;
      onChange(next);
    },
    [invoice, onChange]
  );

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    const items = invoice.lineItems.map((item) => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: value };
      if (field === "quantity" || field === "unitPrice") {
        updated.amount = Number(updated.quantity) * Number(updated.unitPrice);
      }
      return updated;
    });
    onChange({ ...invoice, lineItems: items });
  };

  const addLineItem = () => {
    onChange({
      ...invoice,
      lineItems: [
        ...invoice.lineItems,
        { id: uuidv4(), description: "", quantity: 1, unitPrice: 0, amount: 0 },
      ],
    });
  };

  const removeLineItem = (id: string) => {
    if (invoice.lineItems.length === 1) return;
    onChange({ ...invoice, lineItems: invoice.lineItems.filter((i) => i.id !== id) });
  };

  return (
    <div className="space-y-6">
      {/* Invoice Meta */}
      <section className="glass rounded-2xl p-6">
        <SectionHeader icon={<FileText size={16} />} title="Invoice Details" />
        <div className="grid grid-cols-3 gap-4">
          <Input label="Invoice #" value={invoice.invoiceNumber} onChange={(e) => update("invoiceNumber", e.target.value)} placeholder="INV-001" />
          <Input label="Issue Date" type="date" value={invoice.issueDate} onChange={(e) => update("issueDate", e.target.value)} />
          <Input label="Due Date" type="date" value={invoice.dueDate} onChange={(e) => update("dueDate", e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Select
            label="Currency"
            value={invoice.currency}
            onChange={(e) => update("currency", e.target.value)}
            options={CURRENCIES.map((c) => ({ value: c.code, label: `${c.code} — ${c.name}` }))}
          />
          <Select
            label="Payment Terms"
            value={invoice.paymentTerms}
            onChange={(e) => update("paymentTerms", e.target.value)}
            options={[
              { value: "Due on Receipt", label: "Due on Receipt" },
              { value: "Net 7", label: "Net 7" },
              { value: "Net 15", label: "Net 15" },
              { value: "Net 30", label: "Net 30" },
              { value: "Net 60", label: "Net 60" },
              { value: "Net 90", label: "Net 90" },
            ]}
          />
        </div>
      </section>

      {/* Bill From / To */}
      <div className="grid grid-cols-2 gap-4">
        <section className="glass rounded-2xl p-6">
          <SectionHeader icon={<Building2 size={16} />} title="Bill From" />
          <div className="space-y-3">
            <Input label="Company Name" value={invoice.from.name} onChange={(e) => update("from.name", e.target.value)} placeholder="Your Company Inc." />
            <Input label="Address" value={invoice.from.address} onChange={(e) => update("from.address", e.target.value)} placeholder="123 Business Ave" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="City" value={invoice.from.city} onChange={(e) => update("from.city", e.target.value)} placeholder="New York" />
              <Input label="Country" value={invoice.from.country} onChange={(e) => update("from.country", e.target.value)} placeholder="USA" />
            </div>
            <Input label="Email" type="email" value={invoice.from.email} onChange={(e) => update("from.email", e.target.value)} placeholder="hello@company.com" />
            <Input label="Phone" value={invoice.from.phone} onChange={(e) => update("from.phone", e.target.value)} placeholder="+1 (555) 000-0000" />
            <Input label="Website" value={invoice.from.website} onChange={(e) => update("from.website", e.target.value)} placeholder="www.company.com" />
          </div>
        </section>

        <section className="glass rounded-2xl p-6">
          <SectionHeader icon={<User size={16} />} title="Bill To" />
          <div className="space-y-3">
            <Input label="Client Name" value={invoice.to.name} onChange={(e) => update("to.name", e.target.value)} placeholder="Client Name" />
            <Input label="Address" value={invoice.to.address} onChange={(e) => update("to.address", e.target.value)} placeholder="456 Client Street" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="City" value={invoice.to.city} onChange={(e) => update("to.city", e.target.value)} placeholder="Los Angeles" />
              <Input label="Country" value={invoice.to.country} onChange={(e) => update("to.country", e.target.value)} placeholder="USA" />
            </div>
            <Input label="Email" type="email" value={invoice.to.email} onChange={(e) => update("to.email", e.target.value)} placeholder="client@email.com" />
            <Input label="Phone" value={invoice.to.phone} onChange={(e) => update("to.phone", e.target.value)} placeholder="+1 (555) 000-0000" />
          </div>
        </section>
      </div>

      {/* Line Items */}
      <section className="glass rounded-2xl p-6">
        <SectionHeader icon={<GripVertical size={16} />} title="Line Items" />
        <div className="space-y-2">
          <div className="grid grid-cols-12 gap-2 mb-1">
            {["Description", "Qty", "Unit Price", "Amount", ""].map((h, i) => (
              <div key={i} className={`input-label ${i === 0 ? "col-span-6" : i === 3 ? "col-span-3" : "col-span-1"}`}>{h}</div>
            ))}
          </div>
          {invoice.lineItems.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 group">
              <div className="col-span-6">
                <input
                  className="input-field"
                  placeholder={`Item ${idx + 1} description`}
                  value={item.description}
                  onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                />
              </div>
              <div className="col-span-1">
                <input
                  className="input-field text-center"
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateLineItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-2">
                <input
                  className="input-field"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={item.unitPrice || ""}
                  onChange={(e) => updateLineItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-3 flex items-center gap-2">
                <div className="input-field text-right font-mono text-ink-300 bg-ink-950/30 flex-1">
                  {item.amount.toFixed(2)}
                </div>
                <button
                  onClick={() => removeLineItem(item.id)}
                  className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <Button icon={<Plus size={14} />} variant="ghost" size="sm" onClick={addLineItem} className="mt-3">
          Add Line Item
        </Button>
      </section>

      {/* Totals */}
      <section className="glass rounded-2xl p-6">
        <SectionHeader icon={<CreditCard size={16} />} title="Pricing" />
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Tax Rate (%)"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="0"
                value={invoice.taxRate || ""}
                onChange={(e) => update("taxRate", parseFloat(e.target.value) || 0)}
              />
              <Input
                label="Discount (%)"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="0"
                value={invoice.discountRate || ""}
                onChange={(e) => update("discountRate", parseFloat(e.target.value) || 0)}
              />
            </div>
            <Input label="Payment Link (optional)" value={invoice.paymentLink || ""} onChange={(e) => update("paymentLink", e.target.value)} placeholder="https://pay.stripe.com/..." />
          </div>
          <div>
            <label className="input-label">Bank Details</label>
            <div className="space-y-2">
              <input className="input-field" placeholder="Bank Name" value={invoice.bankName} onChange={(e) => update("bankName", e.target.value)} />
              <input className="input-field" placeholder="Account Number" value={invoice.accountNumber} onChange={(e) => update("accountNumber", e.target.value)} />
              <input className="input-field" placeholder="Routing / SWIFT / IBAN" value={invoice.routingNumber} onChange={(e) => update("routingNumber", e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="glass rounded-2xl p-6">
        <SectionHeader icon={<StickyNote size={16} />} title="Notes & Terms" />
        <Textarea
          label="Notes / Special Instructions"
          rows={3}
          placeholder="Thank you for your business!"
          value={invoice.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </section>
    </div>
  );
}
