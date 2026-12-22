import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects & Concepts",
  description:
    "Explore sample residential developments, luxury villas, independent houses, apartment developments, commercial plazas, and interior concepts by RR CONSTRUCTIONS & DEVELOPERS.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects Portfolio"
        title="Residential, Commercial & Interior Development Showcase"
        description="Filter across our development categories, preview visuals in full screen, or open any concept page to explore architectural highlights and scope direction."
        currentPage="Projects"
      />

      <div className="py-16 sm:py-24 bg-white">
        <ProjectsGallery
          heading="Explore Projects & Concepts"
          subheading="Click any card for its dedicated detail page or use the expand icon for an instant full-screen preview."
        />
      </div>

      <CtaBanner
        title="Planning a Similar Residential or Commercial Project?"
        description="Share your vision or plot location with RR CONSTRUCTIONS & DEVELOPERS on WhatsApp for a tailored consultation."
      />
    </>
  );
}
