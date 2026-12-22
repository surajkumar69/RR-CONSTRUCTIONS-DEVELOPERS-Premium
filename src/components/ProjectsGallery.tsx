"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
  ArrowRight,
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
  heading?: string;
  subheading?: string;
}

export function ProjectsGallery({
  showViewAllLink = false,
  heading = "Featured Projects",
  subheading = "A selection of independent residences, multi-level residential buildings, and contemporary interiors designed for modern Bangalore living.",
}: ProjectsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredProjects: ProjectItem[] =
    activeCategory === "All"
      ? PROJECTS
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

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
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

  // Light-dismiss fallback for browsers without native closedby support + close reset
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

  // Keyboard arrow navigation inside open lightbox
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
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
            Selected Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {heading}
          </h2>
          <p className="text-base text-slate-brand leading-relaxed">
            {subheading}
          </p>
        </div>

        {showViewAllLink && (
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 self-start lg:self-auto text-sm font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy transition-colors"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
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
              className={`rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-200 border cursor-pointer ${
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

      {/* Gallery Grid */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_2px_12px_rgba(9,43,91,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(9,43,91,0.1)]"
          >
            <button
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`View ${project.title} in full screen`}
              className="relative aspect-[4/3] w-full overflow-hidden bg-surface text-left cursor-zoom-in focus-visible:outline-offset-[-2px]"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-dark/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="absolute top-3.5 left-3.5 rounded bg-white/92 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy shadow-sm">
                {project.category}
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/95 text-navy opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-brand">
                  <MapPin className="h-3.5 w-3.5 text-navy/70" />
                  <span>{project.location}</span>
                </div>
                <h3 className="text-lg font-bold text-navy leading-snug">
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="text-left hover:underline underline-offset-4 cursor-pointer"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="text-sm text-slate-brand leading-relaxed line-clamp-2">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-line/80 pt-3.5 text-xs">
                <span className="font-medium text-slate-brand">
                  {project.scope}
                </span>
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="font-semibold text-navy hover:underline underline-offset-2 cursor-pointer"
                >
                  View
                </button>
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
        className="m-auto w-[min(94vw,1040px)] max-h-[92vh] overflow-auto rounded-2xl bg-white p-0 shadow-2xl border border-line/80"
      >
        {activeProject && (
          <div className="flex flex-col">
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-brand">
                  {activeProject.category} • {selectedIndex! + 1} /{" "}
                  {filteredProjects.length}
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

            {/* Image Stage */}
            <div className="relative aspect-[16/10] w-full bg-navy-dark">
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                sizes="(max-width: 1040px) 94vw, 1040px"
                className="object-contain bg-navy-dark"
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

            {/* Caption & Enquiry CTA */}
            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="max-w-2xl space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-brand">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-navy" />
                    {activeProject.location}
                  </span>
                  <span>{activeProject.scope}</span>
                </div>
                <p className="text-sm text-slate-brand leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>
              <a
                href={buildWhatsAppEnquiryUrl(
                  `Hello, I am interested in a project similar to "${activeProject.title}" (${activeProject.category}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
