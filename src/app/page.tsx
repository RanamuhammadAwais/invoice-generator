"use client";
import { useState, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { Zap, Eye, EyeOff, Sparkles } from "lucide-react";
import { InvoiceData, defaultInvoice } from "@/types/invoice";
import { v4 as uuidv4 } from "uuid";

const InvoiceForm = dynamic(() => import("@/components/invoice/InvoiceForm"), { ssr: false });
const InvoicePreview = dynamic(() => import("@/components/invoice/InvoicePreview"), { ssr: false });
const Toolbar = dynamic(() => import("@/components/invoice/Toolbar"), { ssr: false });
const TotalsPanel = dynamic(() => import("@/components/invoice/TotalsPanel"), { ssr: false });
const RecentInvoices = dynamic(() => import("@/components/invoice/RecentInvoices"), { ssr: false });

function newInvoice(): InvoiceData {
  return { ...defaultInvoice, id: uuidv4(), invoiceNumber: `INV-${String(Date.now()).slice(-5)}`, createdAt: new Date().toISOString() };
}

export default function HomePage() {
  const [invoice, setInvoice] = useState<InvoiceData>(newInvoice);
  const [showPreview, setShowPreview] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleChange = useCallback((inv: InvoiceData) => setInvoice(inv), []);
  const handleNew = () => setInvoice(newInvoice());

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(69,80,234,0.15) 0%, transparent 60%), #0a0c14" }}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-xl" style={{ background: "rgba(10,12,20,0.85)" }}>
        <div className="max-w-[1600px] mx-auto px-6 py-3">
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded-xl bg-ink-600 flex items-center justify-center animate-pulse-glow">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              <div>
                <div className="text-base font-bold text-white font-display tracking-tight">InvoiceForge</div>
                <div className="text-[10px] text-ink-400/70 -mt-0.5 uppercase tracking-widest">Professional</div>
              </div>
            </div>

            <div className="h-5 w-px bg-white/10" />

            {/* Toolbar */}
            <div className="flex-1">
              <Toolbar invoice={invoice} onInvoiceChange={handleChange} onNew={handleNew} previewRef={previewRef} />
            </div>

            {/* Preview toggle */}
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/50 hover:text-white/80 hover:bg-white/5 transition-all shrink-0"
            >
              {showPreview ? <EyeOff size={13} /> : <Eye size={13} />}
              {showPreview ? "Hide" : "Show"} Preview
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full px-6 py-6">
        {/* Hero badge */}
        <div className="flex items-center gap-2 mb-6 animate-fade-in">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-600/10 border border-ink-500/20 text-xs text-ink-300">
            <Sparkles size={11} />
            <span>Create professional invoices in seconds — free, no sign-up required</span>
          </div>
        </div>

        <div className={`grid gap-6 ${showPreview ? "grid-cols-[1fr_1fr]" : "grid-cols-1 max-w-3xl"}`}>
          {/* Left: Form */}
          <div className="space-y-4 animate-slide-up">
            <RecentInvoices onLoad={handleChange} />
            <InvoiceForm invoice={invoice} onChange={handleChange} />
            <TotalsPanel invoice={invoice} />
          </div>

          {/* Right: Preview */}
          {showPreview && (
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="sticky top-[72px]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/30 uppercase tracking-widest">Live Preview</span>
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Real-time
                  </span>
                </div>
                <div className="overflow-auto rounded-2xl shadow-2xl" style={{ maxHeight: "calc(100vh - 140px)" }}>
                  <div className="p-3 bg-white/5 rounded-2xl">
                    <InvoicePreview ref={previewRef} invoice={invoice} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 mt-8">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between text-xs text-white/20">
          <span>© {new Date().getFullYear()} InvoiceForge. All rights reserved.</span>
          <span>Free professional invoice generator</span>
        </div>
      </footer>
    </div>
  );
}
