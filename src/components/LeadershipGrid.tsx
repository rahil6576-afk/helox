"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck, Cpu, Users, Globe2, X } from "lucide-react";

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  location: string;
  experience: string;
  image: string;
  bio: string;
  responsibilities: string[];
  iconName: "shield" | "cpu" | "users" | "globe";
}

const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: "executive-director",
    name: "Managing Director",
    designation: "Promoter & Executive Leadership",
    department: "Executive & Corporate Governance",
    location: "Gandhinagar HQ, Gujarat",
    experience: "Corporate Strategy, BIS Compliance & Partner Ecosystem",
    image: "/assets/leadership/leader-1.jpg",
    bio: "Guides Helox Power's long-term inverter roadmap, manufacturing quality standards, and strategic renewable partnerships from our Shreedhar Aurum headquarters in Gandhinagar.",
    responsibilities: [
      "Overall corporate governance and long-term product roadmap",
      "BIS certification, grid-code compliance, and quality assurance",
      "National EPC, distributor, and institutional partnerships",
    ],
    iconName: "shield",
  },
  {
    id: "head-rd",
    name: "Head of Power Electronics",
    designation: "VP — Engineering & Telemetry R&D",
    department: "Power Electronics & Telemetry R&D",
    location: "Engineering Control Center",
    experience: "MPPT Algorithms, IP66 Thermal Design & Cloud Telemetry",
    image: "/assets/leadership/leader-2.jpg",
    bio: "Leads hardware architecture, MPPT tracking optimization, and real-time cloud diagnostics across Helox Power's X1 single-phase and X3 three-phase grid-tie inverter platforms.",
    responsibilities: [
      "50V low start-up voltage and dual/multi-MPPT tuning",
      "IP66 thermal-mechanical enclosure engineering for Indian summers",
      "Real-time Wi-Fi/4G telemetry and remote firmware updates",
    ],
    iconName: "cpu",
  },
  {
    id: "head-service",
    name: "National Service Head",
    designation: "Director — Field Service & Warranty",
    department: "Pan-India Field Service & Warranty",
    location: "National Service Desk",
    experience: "24/7 Auto-Ticketing, Remote Diagnostics & 72-Hr Replacement",
    image: "/assets/leadership/leader-3.jpg",
    bio: "Oversees Helox Power's 5-step service escalation workflow, ensuring residential and industrial customers receive single-call remote diagnostics and rapid field engineer dispatch.",
    responsibilities: [
      "24/7 complaint intake and automated service ticket routing",
      "One-call remote grid-sync and firmware troubleshooting",
      "72-hour replacement commitment under published warranty terms",
    ],
    iconName: "users",
  },
  {
    id: "regional-head",
    name: "Regional Commercial Head",
    designation: "Head — State & Regional Operations",
    department: "Regional & State Commercial Heads",
    location: "West • North • Pan-India",
    experience: "Residential, Commercial & Industrial Solar Deployments",
    image: "/assets/leadership/leader-4.jpg",
    bio: "Coordinates state heads, technical sales engineers, and exhibition showcases across Gujarat, Uttar Pradesh, and key solar corridors nationwide.",
    responsibilities: [
      "State-level EPC enablement and installer training",
      "Commercial and 40–60 kW industrial project sizing support",
      "National renewable energy expo & technical showcase leadership",
    ],
    iconName: "globe",
  },
];

function MemberIcon({ name, className }: { name: LeadershipMember["iconName"]; className?: string }) {
  switch (name) {
    case "shield":
      return <ShieldCheck className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "users":
      return <Users className={className} />;
    case "globe":
      return <Globe2 className={className} />;
  }
}

export default function LeadershipGrid() {
  const [selectedMember, setSelectedMember] = useState<LeadershipMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMember]);

  return (
    <>
      <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-24 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#080B12]">
                The People Powering Helox Power
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#5C6676] leading-relaxed">
                A team bringing together leadership, engineering experience and a shared commitment
                to building a more sustainable energy future. Click any profile to open their Helox
                card.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                className="group text-left rounded-2xl overflow-hidden border border-[#E5E9F0] bg-white shadow-[0_12px_30px_-18px_rgba(8,11,18,0.12)] hover:border-[#176BFF] hover:shadow-[0_20px_44px_-18px_rgba(23,107,255,0.22)] transition-all flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[4/4.1] w-full overflow-hidden bg-[#EEF2F7]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 z-20 h-9 w-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E9F0] flex items-center justify-center text-[#176BFF] shadow-sm">
                    <MemberIcon name={member.iconName} className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-5 space-y-1.5 flex-1">
                  <h3 className="font-sans text-base font-semibold text-[#080B12] group-hover:text-[#176BFF] transition-colors leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#176BFF]">{member.designation}</p>
                  <p className="text-xs text-[#7D8798] leading-relaxed pt-1">
                    {member.experience}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Helox Leadership Detail Card Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMember.name}
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-[100] bg-[#080B12]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-white text-[#080B12] shadow-2xl border border-[#E5E9F0]"
          >
            {/* Helox Card Branded Header */}
            <div className="relative bg-gradient-to-r from-[#080B12] via-[#101B32] to-[#176BFF] text-white px-7 py-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white/40 shrink-0 bg-[#EEF2F7]">
                  <Image
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93C5FD] block">
                    HELOX POWER • LEADERSHIP CARD
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-semibold">
                    {selectedMember.name}
                  </h3>
                  <p className="text-sm text-[#DBEAFE]">{selectedMember.designation}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close Helox card"
                onClick={() => setSelectedMember(null)}
                className="h-9 w-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-7 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] text-[#176BFF] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <MemberIcon name={selectedMember.iconName} className="w-3.5 h-3.5" />
                  {selectedMember.department}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E9F0] px-3.5 py-1 font-mono text-[11px] text-[#5C6676]">
                  <MapPin className="w-3.5 h-3.5 text-[#176BFF]" />
                  {selectedMember.location}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#5C6676] leading-relaxed">
                {selectedMember.bio}
              </p>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#E5E9F0] p-5 space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#176BFF] block">
                  KEY RESPONSIBILITIES
                </span>
                <ul className="space-y-2">
                  {selectedMember.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#080B12]">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#176BFF] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E9F0]">
                <span className="font-mono text-xs text-[#7D8798]">
                  Helox Power Pvt. Ltd. • Gandhinagar
                </span>
                <Link
                  href="/contact"
                  onClick={() => setSelectedMember(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#176BFF] hover:bg-[#0D54D4] text-white px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  CONNECT WITH LEADERSHIP
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
