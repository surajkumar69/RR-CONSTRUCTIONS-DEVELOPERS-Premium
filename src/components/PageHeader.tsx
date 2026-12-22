import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  currentPage,
}: PageHeaderProps) {
  return (
    <section className="bg-navy text-white bg-arch-grid border-b border-navy-dark">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-white/70"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/45" />
          <span className="text-white">{currentPage}</span>
        </nav>
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
