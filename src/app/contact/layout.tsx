import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Helox Power Pvt. Ltd. in Gandhinagar, Gujarat for solar inverter enquiries, dealership partnerships, technical datasheets, and 24/7 support.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
