import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events & Exhibitions",
  description:
    "Discover Helox Power's solar technology showcases at REI Expo, The Smarter E India, Bharat Renewable Expo, and regional exhibitions across India.",
  alternates: { canonical: "/events" },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
