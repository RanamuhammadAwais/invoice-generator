import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "InvoiceForge — Professional Invoice Generator",
  description:
    "Create, customize, and download professional invoices instantly. Free invoice generator with PDF export, multiple currencies, and modern templates.",
  keywords: ["invoice generator", "free invoice", "PDF invoice", "billing software", "invoice maker"],
  authors: [{ name: "InvoiceForge" }],
  openGraph: {
    title: "InvoiceForge — Professional Invoice Generator",
    description: "Create beautiful, professional invoices in seconds. Free, no sign-up required.",
    type: "website",
    url: "https://invoiceforge.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "InvoiceForge — Professional Invoice Generator",
    description: "Create beautiful, professional invoices in seconds.",
  },
  robots: { index: true, follow: true },
  other: {
    "application-name": "InvoiceForge",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "InvoiceForge",
    applicationCategory: "BusinessApplication",
    description: "Professional invoice generator with PDF export",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1a1d35",
              border: "1px solid rgba(69,80,234,0.3)",
              color: "#e8eaf0",
            },
          }}
        />
      </body>
    </html>
  );
}
