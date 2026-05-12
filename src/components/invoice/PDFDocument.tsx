"use client";
import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import { InvoiceData } from "@/types/invoice";
import { calculateSubtotal, calculateDiscount, calculateTax, calculateTotal, formatCurrency } from "@/lib/calculations";

const styles = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 10, color: "#111827", backgroundColor: "#ffffff" },
  header: { padding: "32px 40px 24px", backgroundColor: "#0f1523" },
  headerTitle: { fontSize: 28, fontFamily: "Helvetica-Bold", color: "#ffffff", letterSpacing: -0.5 },
  headerSub: { fontSize: 11, color: "#7c96ff", marginTop: 3, fontFamily: "Helvetica" },
  row: { flexDirection: "row" },
  col: { flex: 1 },
  label: { fontSize: 8, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1, marginBottom: 3 },
  value: { fontSize: 11, color: "#111827", fontFamily: "Helvetica-Bold" },
  section: { padding: "20px 40px", borderBottom: "1px solid #e8ecf5" },
  sectionAlt: { padding: "20px 40px", borderBottom: "1px solid #e8ecf5", backgroundColor: "#f8f9ff" },
  th: { fontSize: 8, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, fontFamily: "Helvetica-Bold", padding: "10px 12px", backgroundColor: "#0f1523" },
  td: { fontSize: 10, color: "#374151", padding: "10px 12px" },
  tdBold: { fontSize: 10, color: "#111827", padding: "10px 12px", fontFamily: "Helvetica-Bold" },
  totalBox: { backgroundColor: "#0f1523", padding: "12px 16px", borderRadius: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});

export default function PDFDocument({ invoice }: { invoice: InvoiceData }) {
  const subtotal = calculateSubtotal(invoice);
  const discount = calculateDiscount(invoice);
  const tax = calculateTax(invoice);
  const total = calculateTotal(invoice);
  const fmt = (n: number) => formatCurrency(n, invoice.currency);

  return (
    <Document title={`Invoice ${invoice.invoiceNumber}`} author={invoice.from.name}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <View>
              <Text style={styles.headerTitle}>INVOICE</Text>
              <Text style={styles.headerSub}>#{invoice.invoiceNumber}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={{ fontSize: 16, color: "#ffffff", fontFamily: "Helvetica-Bold" }}>{invoice.from.name || "Your Company"}</Text>
              <Text style={{ fontSize: 10, color: "#7c96ff", marginTop: 2 }}>{invoice.from.website || ""}</Text>
            </View>
          </View>
          <View style={[styles.row, { marginTop: 20, gap: 24 }]}>
            {[["Issue Date", invoice.issueDate], ["Due Date", invoice.dueDate], ["Terms", invoice.paymentTerms]].map(([l, v]) => (
              <View key={l}>
                <Text style={{ ...styles.label, color: "rgba(255,255,255,0.4)" }}>{l}</Text>
                <Text style={{ fontSize: 11, color: "#e8eaf0" }}>{v}</Text>
              </View>
            ))}
            <View style={{ marginLeft: "auto", alignItems: "flex-end" }}>
              <Text style={{ ...styles.label, color: "rgba(255,255,255,0.4)" }}>Total Due</Text>
              <Text style={{ fontSize: 18, color: "#7c96ff", fontFamily: "Helvetica-Bold" }}>{fmt(total)}</Text>
            </View>
          </View>
        </View>

        {/* From / To */}
        <View style={styles.row}>
          <View style={[styles.sectionAlt, { flex: 1, borderRight: "1px solid #e8ecf5" }]}>
            <Text style={styles.label}>From</Text>
            <Text style={styles.value}>{invoice.from.name || "Your Company"}</Text>
            {invoice.from.address && <Text style={{ ...styles.td, padding: 0, marginTop: 4 }}>{invoice.from.address}</Text>}
            {(invoice.from.city || invoice.from.country) && <Text style={{ ...styles.td, padding: 0 }}>{[invoice.from.city, invoice.from.country].filter(Boolean).join(", ")}</Text>}
            {invoice.from.email && <Text style={{ ...styles.td, padding: 0, color: "#4550ea", marginTop: 4 }}>{invoice.from.email}</Text>}
            {invoice.from.phone && <Text style={{ ...styles.td, padding: 0 }}>{invoice.from.phone}</Text>}
          </View>
          <View style={[styles.section, { flex: 1 }]}>
            <Text style={styles.label}>To</Text>
            <Text style={styles.value}>{invoice.to.name || "Client Name"}</Text>
            {invoice.to.address && <Text style={{ ...styles.td, padding: 0, marginTop: 4 }}>{invoice.to.address}</Text>}
            {(invoice.to.city || invoice.to.country) && <Text style={{ ...styles.td, padding: 0 }}>{[invoice.to.city, invoice.to.country].filter(Boolean).join(", ")}</Text>}
            {invoice.to.email && <Text style={{ ...styles.td, padding: 0, color: "#4550ea", marginTop: 4 }}>{invoice.to.email}</Text>}
            {invoice.to.phone && <Text style={{ ...styles.td, padding: 0 }}>{invoice.to.phone}</Text>}
          </View>
        </View>

        {/* Table */}
        <View style={{ padding: "0 40px 24px" }}>
          <View style={[styles.row, { marginTop: 16 }]}>
            {[["Description", "50%"], ["Qty", "10%"], ["Unit Price", "20%"], ["Amount", "20%"]].map(([h]) => (
              <View key={h} style={[{ flex: h === "Description" ? 3 : 1 }, styles.th as object]}>
                <Text>{h}</Text>
              </View>
            ))}
          </View>
          {invoice.lineItems.map((item, i) => (
            <View key={item.id} style={[styles.row, { backgroundColor: i % 2 === 0 ? "#ffffff" : "#f8f9ff", borderBottom: "1px solid #e8ecf5" }]}>
              <View style={[{ flex: 3 }, styles.td as object]}><Text>{item.description || `Item ${i + 1}`}</Text></View>
              <View style={[{ flex: 1 }, styles.td as object, { textAlign: "center" }]}><Text>{item.quantity}</Text></View>
              <View style={[{ flex: 1 }, styles.td as object, { textAlign: "right" }]}><Text>{fmt(item.unitPrice)}</Text></View>
              <View style={[{ flex: 1 }, styles.tdBold as object, { textAlign: "right" }]}><Text>{fmt(item.amount)}</Text></View>
            </View>
          ))}

          {/* Totals */}
          <View style={{ alignItems: "flex-end", marginTop: 12 }}>
            <View style={{ width: "40%" }}>
              {[
                ["Subtotal", fmt(subtotal)],
                ...(invoice.discountRate > 0 ? [[`Discount (${invoice.discountRate}%)`, `-${fmt(discount)}`]] : []),
                ...(invoice.taxRate > 0 ? [[`Tax (${invoice.taxRate}%)`, fmt(tax)]] : []),
              ].map(([l, v]) => (
                <View key={l} style={[styles.row, { justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #e8ecf5" }]}>
                  <Text style={{ fontSize: 10, color: "#6b7280" }}>{l}</Text>
                  <Text style={{ fontSize: 10, color: "#374151" }}>{v}</Text>
                </View>
              ))}
              <View style={[styles.totalBox, { marginTop: 8 }]}>
                <Text style={{ fontSize: 11, color: "#94a3b8" }}>TOTAL</Text>
                <Text style={{ fontSize: 16, color: "#7c96ff", fontFamily: "Helvetica-Bold" }}>{fmt(total)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Notes / Bank */}
        {(invoice.bankName || invoice.notes) && (
          <View style={{ padding: "16px 40px", borderTop: "1px solid #e8ecf5", flexDirection: "row", gap: 32 }}>
            {invoice.bankName && (
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Payment Details</Text>
                {[["Bank", invoice.bankName], ["Account", invoice.accountNumber], ["Routing/SWIFT", invoice.routingNumber]].filter(([, v]) => v).map(([k, v]) => (
                  <Text key={k} style={{ fontSize: 10, color: "#374151", marginTop: 2 }}>{k}: {v}</Text>
                ))}
              </View>
            )}
            {invoice.notes && (
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Notes</Text>
                <Text style={{ fontSize: 10, color: "#374151", lineHeight: 1.5 }}>{invoice.notes}</Text>
              </View>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={{ padding: "12px 40px", backgroundColor: "#f8f9ff", borderTop: "1px solid #e8ecf5", flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontSize: 9, color: "#9ca3af" }}>Generated with InvoiceForge</Text>
          <Text style={{ fontSize: 9, color: "#9ca3af" }}>{invoice.invoiceNumber} · {invoice.issueDate}</Text>
        </View>
      </Page>
    </Document>
  );
}
