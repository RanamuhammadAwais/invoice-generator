export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface CompanyInfo {
  name: string;
  address: string;
  city: string;
  country: string;
  email: string;
  phone: string;
  website?: string;
  logoUrl?: string;
}

export interface InvoiceData {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  from: CompanyInfo;
  to: CompanyInfo;
  lineItems: LineItem[];
  taxRate: number;
  discountRate: number;
  notes: string;
  paymentTerms: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  currency: string;
  status: "draft" | "sent" | "paid" | "overdue";
  createdAt: string;
  paymentLink?: string;
}

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "PKR", symbol: "₨", name: "Pakistani Rupee" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
];

export const defaultInvoice: InvoiceData = {
  id: "",
  invoiceNumber: "INV-001",
  issueDate: new Date().toISOString().split("T")[0],
  dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
  from: {
    name: "",
    address: "",
    city: "",
    country: "",
    email: "",
    phone: "",
    website: "",
    logoUrl: "",
  },
  to: {
    name: "",
    address: "",
    city: "",
    country: "",
    email: "",
    phone: "",
  },
  lineItems: [
    { id: "1", description: "", quantity: 1, unitPrice: 0, amount: 0 },
  ],
  taxRate: 0,
  discountRate: 0,
  notes: "Thank you for your business!",
  paymentTerms: "Net 30",
  bankName: "",
  accountNumber: "",
  routingNumber: "",
  currency: "USD",
  status: "draft",
  createdAt: new Date().toISOString(),
  paymentLink: "",
};
