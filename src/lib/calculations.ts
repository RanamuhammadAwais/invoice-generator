import { InvoiceData } from "@/types/invoice";

export function calculateSubtotal(invoice: InvoiceData): number {
  return invoice.lineItems.reduce((sum, item) => sum + item.amount, 0);
}

export function calculateDiscount(invoice: InvoiceData): number {
  const subtotal = calculateSubtotal(invoice);
  return (subtotal * invoice.discountRate) / 100;
}

export function calculateTax(invoice: InvoiceData): number {
  const subtotal = calculateSubtotal(invoice);
  const discount = calculateDiscount(invoice);
  return ((subtotal - discount) * invoice.taxRate) / 100;
}

export function calculateTotal(invoice: InvoiceData): number {
  return calculateSubtotal(invoice) - calculateDiscount(invoice) + calculateTax(invoice);
}

export function formatCurrency(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$", EUR: "€", GBP: "£", PKR: "₨", AED: "د.إ",
    SAR: "﷼", CAD: "CA$", AUD: "A$", JPY: "¥", INR: "₹",
  };
  const symbol = symbols[currency] || currency + " ";
  return `${symbol}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
