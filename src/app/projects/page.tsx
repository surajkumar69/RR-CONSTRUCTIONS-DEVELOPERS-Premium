import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects Gallery",
  description:
    "Explore modern independent houses, residential buildings, living rooms, bedrooms, and modular kitchens by RR CONSTRUCTIONS & DEVELOPERS in Bangalore.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects Portfolio"
        title="Residential Architecture & Interior Craft"
        description="Browse our curated showcase of modern independent houses, boutique residential buildings, living rooms, bedrooms, and contemporary modular kitchens."
        currentPage="Projects"
      />

      <div className="py-16 sm:py-24 bg-white">
        <ProjectsGallery
          heading="Explore Our Work"
          subheading="Filter by category and click any project photograph to view it in full screen with project details."
        />
      </div>

      <CtaBanner
        title="Inspired by a Design You Saw?"
        description="Share the project style you like on WhatsApp and let's tailor a custom architectural plan for your Bangalore plot."
      />
    </>
  );
}
