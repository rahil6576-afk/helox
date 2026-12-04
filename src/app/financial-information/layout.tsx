import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Information & Investor Disclosures",
  description:
    "Access Helox Power Pvt. Ltd. annual reports, standalone and consolidated financial results, and restated statutory disclosures.",
  alternates: { canonical: "/financial-information" },
};

export default function FinancialInformationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
