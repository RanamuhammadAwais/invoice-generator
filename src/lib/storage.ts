"use client";
import { InvoiceData } from "@/types/invoice";

const STORAGE_KEY = "invoices";
const TEMPLATES_KEY = "invoice_templates";

export function saveInvoice(invoice: InvoiceData): void {
  if (typeof window === "undefined") return;
  const invoices = getInvoices();
  const idx = invoices.findIndex((i) => i.id === invoice.id);
  if (idx >= 0) invoices[idx] = invoice;
  else invoices.unshift(invoice);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices.slice(0, 50)));
}

export function getInvoices(): InvoiceData[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch { return []; }
}

export function deleteInvoice(id: string): void {
  if (typeof window === "undefined") return;
  const invoices = getInvoices().filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
}

export function saveTemplate(name: string, invoice: InvoiceData): void {
  if (typeof window === "undefined") return;
  const templates = getTemplates();
  templates[name] = invoice;
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
}

export function getTemplates(): Record<string, InvoiceData> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(TEMPLATES_KEY) || "{}");
  } catch { return {}; }
}

export function deleteTemplate(name: string): void {
  if (typeof window === "undefined") return;
  const templates = getTemplates();
  delete templates[name];
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(templates));
}
