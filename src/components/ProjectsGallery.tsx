"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Info,
  MapPin,
  X,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/content";
import { buildWhatsAppEnquiryUrl } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ProjectsGalleryProps {
  showViewAllLink?: boolean;
  featuredOnly?: boolean;
  heading?: string;
  subheading?: string;
}

export function ProjectsGallery({
  showViewAllLink = false,
  featuredOnly = false,
  heading = "Our Projects & Concepts",
  subheading = "Explore architectural concepts spanning residential developments, luxury villas, independent houses, apartment buildings, commercial plazas, and bespoke interiors.",
}: ProjectsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const sourceProjects =
    featuredOnly && activeCategory === "All"
      ? PROJECTS.filter((p) => p.featured)
      : PROJECTS;

  const filteredProjects: ProjectItem[] =
    activeCategory === "All"
      ? sourceProjects
      : PROJECTS.filter((p) => p.category === activeCategory);

  const activeProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const showPrev = () => {
    if (selectedIndex === null || filteredProjects.length === 0) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const showNext = () => {
    if (selectedIndex === null || filteredProjects.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredProjects.length);
  };

  // Light-dismiss fallback for browsers without native closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setSelectedIndex(null);
      dialog.returnValue = "";
    };

    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredProjects.length]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      {/* Section Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
            Development Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.6rem] leading-[1.12]">
            {heading}
          </h2>
          <p className="text-base text-slate-brand leading-relaxed">
            {subheading}
          </p>
        </div>

        {showViewAllLink && (
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 self-start lg:self-auto rounded-md border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Transparent Sample Visual Disclaimer */}
      <div className="mb-8 flex items-start gap-2.5 rounded-lg border border-navy/15 bg-navy/[0.035] px-4 py-3 text-xs sm:text-sm text-slate-brand">
        <Info className="h-4 w-4 mt-0.5 shrink-0 text-navy" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy">Sample Visual Notice:</strong>{" "}
          Images shown below are illustrative AI-generated architectural concepts
          for presentation purposes, representing design capabilities rather than
          photographs of completed company projects.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleCategoryChange(category)}
              className={`rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 border cursor-pointer ${
                isSelected
                  ? "bg-navy text-white border-navy shadow-sm"
                  : "bg-white text-slate-brand border-line hover:border-navy/40 hover:text-navy hover:bg-surface"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Large Architectural Portfolio Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_4px_18px_rgba(9,43,91,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(9,43,91,0.12)]"
          >
            {/* Image Stage */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Open ${project.title} details`}
                className="block h-full w-full"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-dark/65 via-navy-dark/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                />
              </Link>

              <span className="absolute top-3.5 left-3.5 rounded bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy shadow-sm">
                {project.category}
              </span>

              <span className="absolute top-3.5 right-3.5 rounded bg-navy-dark/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                {project.statusLabel}
              </span>

              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`Preview ${project.title} in full screen`}
                className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/95 text-navy shadow-md transition-all duration-200 hover:bg-navy hover:text-white cursor-pointer"
              >
                <Expand className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-brand">
                  <MapPin className="h-3.5 w-3.5 text-navy/70 shrink-0" />
                  <span className="truncate">{project.location}</span>
                </div>
                <h3 className="text-xl font-bold text-navy leading-snug">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-navy-light hover:underline underline-offset-4"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-slate-brand leading-relaxed line-clamp-2">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-line/80 pt-4 text-xs">
                <span className="font-medium text-slate-brand truncate pr-3">
                  {project.typology}
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 font-bold text-navy hover:text-navy-light transition-colors"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Native Accessible Modal Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-project-title"
        className="m-auto w-[min(94vw,1080px)] max-h-[92vh] overflow-auto rounded-2xl bg-white p-0 shadow-2xl border border-line/80"
      >
        {activeProject && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-brand">
                  {activeProject.category} • {activeProject.statusLabel} •{" "}
                  {selectedIndex! + 1} / {filteredProjects.length}
                </p>
                <h1
                  id="lightbox-project-title"
                  className="truncate text-lg font-bold text-navy sm:text-xl"
                >
                  {activeProject.title}
                </h1>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close project viewer"
                  autoFocus
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-surface cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>
            </div>

            <div className="relative aspect-[16/10] w-full bg-navy-dark">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="h-full w-full object-contain bg-navy-dark"
              />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-xs font-medium text-slate-brand">
                  {activeProject.scope}
                </p>
                <p className="text-sm text-slate-brand leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-navy px-4 py-3 text-sm font-semibold text-navy transition hover:bg-surface"
                >
                  <span>Full Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppEnquiryUrl(
                    `Hello, I am interested in discussing a project similar to "${activeProject.title}" (${activeProject.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
