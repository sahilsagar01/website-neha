"use client";
import { useState } from "react";
import { FileText, Download, Eye, ChevronDown, ChevronUp } from "lucide-react";
import catalogs from "@/data/catalogs";
import type { DealerCatalog } from "@/data/catalogs";

function DealerSection({ dealer }: { dealer: DealerCatalog }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          {/* logo (if provided) or icon fallback */}
          {dealer.logoUrl ? (
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
              <img
                src={dealer.logoUrl}
                alt={`${dealer.dealerName} logo`}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-10 h-10 bg-[#991B1E]/10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#991B1E]" />
            </div>
          )}

          <div className="text-left">
            <h3 className="font-extrabold text-gray-900">{dealer.dealerName}</h3>
            <p className="text-xs text-gray-400">
              {dealer.pdfs.length === 0
                ? "No catalogues uploaded yet"
                : `${dealer.pdfs.length} catalogue${dealer.pdfs.length !== 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {open && (
        <div className="border-t border-gray-100 px-6 py-4">
          {dealer.pdfs.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <FileText className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Catalogues will be available soon.</p>
              <p className="text-xs mt-1">
                Add PDF files to <code className="bg-gray-100 px-1 rounded">/public/catalogs/</code> and update{" "}
                <code className="bg-gray-100 px-1 rounded">data/catalogs.ts</code>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dealer.pdfs.map((pdf) => (
                <div
                  key={pdf.fileUrl}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-[#991B1E] transition-all group"
                >
                  <div className="w-10 h-10 bg-[#991B1E]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#991B1E] transition-colors">
                    <FileText className="w-5 h-5 text-[#991B1E] group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{pdf.title}</p>
                    <p className="text-xs text-gray-400">PDF Catalogue</p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <a
                      href={pdf.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Preview"
                      className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:border-[#991B1E] hover:text-[#991B1E] transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                    <a
                      href={pdf.fileUrl}
                      download
                      title="Download"
                      className="w-8 h-8 bg-[#991B1E] text-white rounded-lg flex items-center justify-center hover:bg-gray-900 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-gray-900 to-[#991B1E] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-red-300 font-semibold text-sm uppercase tracking-widest">Product Catalogues</span>
          <h1 className="text-4xl font-extrabold mt-2">Products Offered</h1>
          <p className="text-gray-300 mt-2">
            Browse and download product catalogues from our brand partners.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <p className="text-gray-500 text-sm">
            Click on a catalogue to preview or download. For product enquiries,{" "}
            <a href="/contact" className="text-[#991B1E] font-semibold hover:underline">
              contact us
            </a>
            .
          </p>
        </div>

        <div className="space-y-4">
          {catalogs.map((dealer) => (
            <DealerSection key={dealer.dealerName} dealer={dealer} />
          ))}
        </div>

        {catalogs.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <FileText className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-semibold">No catalogues yet</p>
            <p className="text-sm mt-1">Add dealer data to <code className="bg-gray-100 px-1 rounded text-gray-600">data/catalogs.ts</code></p>
          </div>
        )}
      </section>
    </main>
  );
}
