import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register a Service Complaint",
  description:
    "Submit a Helox Power solar inverter warranty or service ticket for 24/7 intake, remote telemetry diagnostics, and rapid field support.",
  alternates: { canonical: "/register-complaint" },
};

export default function RegisterComplaintLayout({ children }: { children: React.ReactNode }) {
  return children;
}
