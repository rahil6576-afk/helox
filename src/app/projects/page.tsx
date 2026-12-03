import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectsMapSection from "@/components/home/ProjectsMapSection";
import ProjectGallerySection from "@/components/ProjectGallerySection";

export const metadata: Metadata = {
  title: "Projects & Regional Presence",
  description:
    "Explore Helox Power's verified operations hub in Gandhinagar, Gujarat and regional solar inverter deployment architectures across India.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="PROJECTS & TOPOLOGY"
        title="Powering real-world"
        italicWord="possibilities."
        breadcrumb="PROJECTS"
        description="Inspect our verified engineering hub in Gandhinagar and regional single-phase and three-phase solar application architectures across India."
      />
      <ProjectsMapSection theme="light" />
      <ProjectGallerySection />
    </>
  );
}
