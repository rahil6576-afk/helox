"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Download, Eye, FileText, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { COMPANY } from "@/data/company";

interface FinancialDocument {
  id: string;
  title: string;
  subtitle: string;
  fiscalYear: string;
  category: string;
  status: string;
  summary: string;
  pdfUrl?: string;
  fileName?: string;
}

interface FinancialGroup {
  id: string;
  heading: string;
  description?: string;
  documents: FinancialDocument[];
}

const FINANCIAL_GROUPS: FinancialGroup[] = [
  {
    id: "annual-reports",
    heading: "Annual Reports",
    documents: [
      {
        id: "ar-2024-25",
        title: "Annual Report FY 2024–25",
        subtitle: "Statutory Annual Report • PDF",
        fiscalYear: "FY 2024–25",
        category: "Annual Reports",
        status: "Published Record",
        summary:
          "Comprehensive annual report covering Helox Power Pvt. Ltd. operational highlights, governance disclosures, and audited financial statements for FY 2024–25.",
        pdfUrl: "/documents/Annual_Report_FY_2024-25.pdf",
        fileName: "Annual_Report_FY_2024-25.pdf",
      },
      {
        id: "ar-2023-24",
        title: "Annual Report FY 2023–24",
        subtitle: "Statutory Annual Report • PDF",
        fiscalYear: "FY 2023–24",
        category: "Annual Reports",
        status: "Published Record",
        summary:
          "Statutory annual report detailing board governance, inverter product expansion, and audited financial statements for FY 2023–24.",
        pdfUrl: "/documents/Annual_Report_FY_2023-24.pdf",
        fileName: "Annual_Report_FY_2023-24.pdf",
      },
      {
        id: "ar-2022-23",
        title: "Annual Report FY 2022–23",
        subtitle: "Statutory Annual Report • PDF",
        fiscalYear: "FY 2022–23",
        category: "Annual Reports",
        status: "Published Record",
        summary:
          "Annual statutory filing and operational review for Helox Power Pvt. Ltd. covering FY 2022–23.",
      },
    ],
  },
  {
    id: "annual-financial-results",
    heading: "Annual Financial Results",
    documents: [
      {
        id: "standalone-2024-25",
        title: "Financials Standalone FY 2024–25",
        subtitle: "Audited Standalone Statements • PDF",
        fiscalYear: "FY 2024–25",
        category: "Annual Financial Results",
        status: "Audited Standalone",
        summary:
          "Audited standalone balance sheet, statement of profit and loss, and cash flow statements for FY 2024–25.",
        pdfUrl: "/documents/Financials_Standalone_FY_24-25.pdf",
        fileName: "Financials_Standalone_FY_24-25.pdf",
      },
      {
        id: "standalone-2023-24",
        title: "Financials Standalone FY 2023–24",
        subtitle: "Audited Standalone Statements • PDF",
        fiscalYear: "FY 2023–24",
        category: "Annual Financial Results",
        status: "Audited Standalone",
        summary:
          "Audited standalone balance sheet, statement of profit and loss, and cash flow statements for FY 2023–24.",
        pdfUrl: "/documents/Financials_Standalone_FY_23-24.pdf",
        fileName: "Financials_Standalone_FY_23-24.pdf",
      },
      {
        id: "consolidated-2024-25",
        title: "Financials Consolidated FY 2024–25",
        subtitle: "Audited Consolidated Statements • PDF",
        fiscalYear: "FY 2024–25",
        category: "Annual Financial Results",
        status: "Audited Consolidated",
        summary:
          "Audited consolidated financial statements and accompanying notes for Helox Power Pvt. Ltd. for FY 2024–25.",
        pdfUrl: "/documents/Financials_Consolidated_FY_24-25.pdf",
        fileName: "Financials_Consolidated_FY_24-25.pdf",
      },
    ],
  },
  {
    id: "prior-to-listing",
    heading: "Financial Information Prior to Listing",
    description:
      "Restated financial statements and statutory disclosures prepared for regulatory review.",
    documents: [
      {
        id: "restated-2021-24",
        title: "Restated Financial Information (FY 2021–2024)",
        subtitle: "Restated Financial Statements • PDF",
        fiscalYear: "FY 2021–2024",
        category: "Prior to Listing",
        status: "Restated Disclosure",
        summary:
          "Restated financial information and auditor examination disclosures for Helox Power Pvt. Ltd. covering FY 2021–2024.",
      },
    ],
  },
];

export default function FinancialInformationPage() {
  const [downloadNotice, setDownloadNotice] = useState<{
    title: string;
    fileName: string;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDownload = (doc: FinancialDocument) => {
    if (!doc.pdfUrl) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setDownloadNotice({
      title: doc.title,
      fileName: doc.fileName ?? `${doc.title}.pdf`,
    });
    timerRef.current = setTimeout(() => {
      setDownloadNotice(null);
    }, 4500);
  };

  return (
    <>
      <PageHeader
        eyebrow="INVESTOR RELATIONS"
        title="Financial"
        italicWord="Information"
        breadcrumb="FINANCIAL INFORMATION"
        heroImage="/assets/scenes/commercial-inverter.jpg"
        heroImageAlt="Helox Power Commercial Solar Architecture"
        description="Access Helox Power Pvt. Ltd. statutory disclosures, annual reports, and financial filings."
      />

      <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 space-y-14">
          {/* Intro Section */}
          <div className="space-y-3 border-b border-[#E5E9F0] pb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] border border-[#176BFF]/20 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#176BFF]">
              INVESTOR DISCLOSURES
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#080B12]">
              Financial Information
            </h2>
            <p className="text-sm sm:text-base text-[#5C6676] max-w-2xl leading-relaxed">
              Review statutory annual reports, audited financial results, and corporate disclosures
              for {COMPANY.legalName}.
            </p>
          </div>

          {/* Stacked Document Sections (matching reference structure in Helox theme) */}
          <div className="space-y-12">
            {FINANCIAL_GROUPS.map((group) => (
              <div key={group.id} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-sans text-xl sm:text-2xl font-semibold text-[#080B12]">
                    {group.heading}
                  </h3>
                  {group.description && (
                    <p className="text-xs sm:text-sm text-[#7D8798]">{group.description}</p>
                  )}
                </div>

                <div className="space-y-3.5">
                  {group.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-2xl border border-[#E5E9F0] bg-white px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_30px_-22px_rgba(8,11,18,0.14)] hover:border-[#176BFF]/55 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-full bg-[#EAF2FF] text-[#176BFF] flex items-center justify-center shrink-0 mt-0.5">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-sans text-base sm:text-lg font-semibold text-[#080B12]">
                            {doc.title}
                          </h4>
                          <p className="font-mono text-[11px] text-[#7D8798] mt-0.5">
                            {doc.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:shrink-0 pl-14 sm:pl-0">
                        {doc.pdfUrl ? (
                          <>
                            <a
                              href={doc.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hx-pill-effect [--hx-pill-fill:#176BFF] inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#080B12] transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Preview</span>
                            </a>

                            <a
                              href={doc.pdfUrl}
                              download={doc.fileName ?? true}
                              onClick={() => handleDownload(doc)}
                              className="hx-pill-effect [--hx-pill-fill:#080B12] inline-flex items-center gap-2 rounded-full bg-[#176BFF] text-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] shadow-[0_10px_24px_-10px_rgba(23,107,255,0.5)] transition-colors cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download PDF</span>
                            </a>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              title="PDF not uploaded yet"
                              className="inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-[#F8FAFC] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] cursor-not-allowed select-none"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Preview</span>
                            </button>

                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              title="PDF not uploaded yet"
                              className="inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-[#F8FAFC] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] cursor-not-allowed select-none"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download PDF</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Confirmation Toast */}
      {downloadNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[110] max-w-sm rounded-2xl bg-[#080B12] text-white border border-[#176BFF]/40 shadow-2xl px-5 py-4 flex items-start gap-3.5"
        >
          <div className="h-8 w-8 rounded-full bg-[#176BFF]/20 text-[#93C5FD] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
              Downloading PDF
            </p>
            <p className="font-sans text-sm font-semibold text-white truncate mt-0.5">
              {downloadNotice.title}
            </p>
            <p className="font-mono text-[11px] text-white/65 truncate">
              {downloadNotice.fileName}
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss download message"
            onClick={() => setDownloadNotice(null)}
            className="text-white/60 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
