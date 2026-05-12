"use client";
import { useState } from "react";
import { Download, Printer, Save, FolderOpen, Trash2, Share2, Plus, ChevronDown, FileText, Image } from "lucide-react";
import { toast } from "sonner";
import { pdf } from "@react-pdf/renderer";
import { InvoiceData, defaultInvoice } from "@/types/invoice";
import { saveInvoice, saveTemplate, getTemplates, deleteTemplate } from "@/lib/storage";
import { v4 as uuidv4 } from "uuid";
import Button from "@/components/ui/Button";
import PDFDocument from "./PDFDocument";

interface Props {
  invoice: InvoiceData;
  onInvoiceChange: (inv: InvoiceData) => void;
  onNew: () => void;
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export default function Toolbar({ invoice, onInvoiceChange, onNew, previewRef }: Props) {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pngLoading, setPngLoading] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [templateName, setTemplateName] = useState("");

  const downloadPDF = async () => {
    setPdfLoading(true);
    try {
      const blob = await pdf(<PDFDocument invoice={invoice} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${invoice.invoiceNumber}-${invoice.to.name || "invoice"}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      const saved = { ...invoice, id: invoice.id || uuidv4() };
      saveInvoice(saved);
      toast.success("PDF downloaded successfully!");
    } catch (e) {
      toast.error("Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  };

  const downloadPNG = async () => {
    setPngLoading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const el = document.getElementById("invoice-preview");
      if (!el) { toast.error("Preview not found"); return; }
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${invoice.invoiceNumber}-${invoice.to.name || "invoice"}.png`;
      a.click();
      toast.success("PNG downloaded!");
    } catch {
      toast.error("Failed to export PNG.");
    } finally {
      setPngLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    const saved = { ...invoice, id: invoice.id || uuidv4() };
    saveInvoice(saved);
    onInvoiceChange(saved);
    toast.success("Invoice saved locally!");
  };

  const handleSaveTemplate = () => {
    const name = templateName.trim() || `Template-${Date.now()}`;
    saveTemplate(name, invoice);
    toast.success(`Template "${name}" saved!`);
    setTemplateName("");
    setShowTemplates(false);
  };

  const handleShare = async () => {
    const text = `Invoice ${invoice.invoiceNumber} from ${invoice.from.name || "Company"} to ${invoice.to.name || "Client"}`;
    if (navigator.share) {
      await navigator.share({ title: "Invoice", text });
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Invoice details copied!");
    }
  };

  const templates = getTemplates();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button icon={<Plus size={14} />} variant="ghost" size="sm" onClick={onNew}>New</Button>

      <div className="relative">
        <Button icon={<FolderOpen size={14} />} variant="ghost" size="sm" onClick={() => setShowTemplates(!showTemplates)}>
          Templates <ChevronDown size={12} />
        </Button>
        {showTemplates && (
          <div className="absolute top-full left-0 mt-2 w-64 glass-light rounded-xl p-3 z-50 shadow-2xl">
            <div className="flex gap-2 mb-3">
              <input
                className="input-field flex-1 text-xs"
                placeholder="Template name..."
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
              />
              <button onClick={handleSaveTemplate} className="px-3 py-1.5 bg-ink-600 text-white text-xs rounded-lg hover:bg-ink-500">Save</button>
            </div>
            {Object.keys(templates).length > 0 && (
              <div className="space-y-1">
                <p className="text-xs text-white/30 uppercase tracking-wider mb-2">Saved Templates</p>
                {Object.entries(templates).map(([name, tmpl]) => (
                  <div key={name} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 group">
                    <button className="flex-1 text-left text-sm text-white/70 hover:text-white" onClick={() => { onInvoiceChange({ ...tmpl, id: uuidv4(), invoiceNumber: `INV-${Date.now()}` }); setShowTemplates(false); }}>{name}</button>
                    <button onClick={() => { deleteTemplate(name); toast.success("Template deleted"); }} className="text-red-400/50 hover:text-red-400 opacity-0 group-hover:opacity-100"><Trash2 size={12} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <Button icon={<Save size={14} />} variant="ghost" size="sm" onClick={handleSave}>Save</Button>
      <Button icon={<Share2 size={14} />} variant="ghost" size="sm" onClick={handleShare}>Share</Button>
      <Button icon={<Printer size={14} />} variant="secondary" size="sm" onClick={handlePrint}>Print</Button>

      <div className="flex gap-1 ml-auto">
        <Button icon={<Image size={14} />} variant="secondary" size="sm" loading={pngLoading} onClick={downloadPNG}>PNG</Button>
        <Button icon={<FileText size={14} />} variant="primary" size="sm" loading={pdfLoading} onClick={downloadPDF}>
          <Download size={14} /> Download PDF
        </Button>
      </div>
    </div>
  );
}
