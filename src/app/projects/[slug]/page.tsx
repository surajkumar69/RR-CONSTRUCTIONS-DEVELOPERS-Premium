import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Info,
  MapPin,
} from "lucide-react";
import { PROJECTS } from "@/data/content";
import { buildWhatsAppEnquiryUrl, SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CtaBanner } from "@/components/CtaBanner";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: `${project.title} (${project.category}) — ${project.summary}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) =>
      a.category === project.category && b.category !== project.category
        ? -1
        : b.category === project.category && a.category !== project.category
          ? 1
          : 0
    )
    .slice(0, 3);

  return (
    <>
      {/* Header Banner */}
      <section className="bg-navy text-white bg-arch-grid border-b border-navy-dark">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/45" />
            <Link href="/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/45" />
            <span className="text-white">{project.title}</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-white/15 border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  {project.category}
                </span>
                <span className="rounded bg-[#25D366]/20 border border-[#25D366]/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a7f3c6]">
                  {project.statusLabel}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl leading-[1.08]">
                {project.title}
              </h1>
              <p className="inline-flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 text-white/65" />
                <span>{project.location}</span>
              </p>
            </div>

            <a
              href={buildWhatsAppEnquiryUrl(
                `Hello, I would like to discuss a project similar to "${project.title}" (${project.category}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#062112] shadow-md transition-all hover:bg-[#2be06f]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          {/* Large Showcase Image */}
          <div className="overflow-hidden rounded-2xl border border-line bg-navy-dark shadow-[0_24px_60px_rgba(9,43,91,0.14)]">
            <img
              src={project.image}
              alt={project.imageAlt}
              fetchPriority="high"
              className="max-h-[640px] w-full object-cover"
            />
          </div>

          {/* Transparent Visual Disclaimer */}
          <div className="flex items-start gap-3 rounded-xl border border-navy/15 bg-navy/[0.035] px-5 py-4 text-xs sm:text-sm text-slate-brand">
            <Info className="h-4 w-4 mt-0.5 shrink-0 text-navy" />
            <p>
              <strong className="font-semibold text-navy">
                Sample Architectural Visualization:
              </strong>{" "}
              This page presents an illustrative AI-generated concept visual to
              demonstrate design direction and development scope—not a
              photograph of a completed company project. Specific project
              requirements, designs, and execution terms are finalized directly
              with clients during consultation.
            </p>
          </div>

          {/* Overview & Specifications */}
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                  Concept Overview
                </p>
                <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                  Architectural Vision &amp; Approach
                </h2>
                <p className="text-base text-slate-brand leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-navy">
                  Key Design &amp; Development Highlights
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.designHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-lg border border-line bg-surface/60 p-4 text-sm text-[#2c313a]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project Fact Sheet Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8 space-y-6 lg:sticky lg:top-32">
                <h3 className="text-lg font-bold text-navy border-b border-line pb-4">
                  Concept Profile
                </h3>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                      Category
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      {project.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                      Typology
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      {project.typology}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                      Scope Direction
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      {project.scope}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                      Visual Classification
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      {project.statusLabel} (Illustrative Visual)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                      Target Region
                    </dt>
                    <dd className="mt-1 font-semibold text-navy">
                      Bangalore, Karnataka
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 space-y-3">
                  <a
                    href={buildWhatsAppEnquiryUrl(
                      `Hello ${SITE.name}, I saw "${project.title}" on your website and would like to enquire about a similar project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-light"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Enquire About Similar Project</span>
                  </a>
                  <Link
                    href="/projects"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-surface"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to All Projects</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 sm:py-20 bg-surface border-t border-line/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Explore More
              </p>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl mt-1">
                Related Concepts
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline underline-offset-4"
            >
              <span>All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-navy">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-lg font-bold text-navy group-hover:underline underline-offset-4">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-brand">{item.typology}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
