"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  HOME_FEATURED_PROJECTS,
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  imageUrl,
} from "@/lib/images";

interface ProjectsGalleryProps {
  showAll?: boolean;
}

export default function ProjectsGallery({
  showAll = false,
}: ProjectsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<
    ProjectCategory | "Tous"
  >("Tous");

  const filteredProjects = useMemo(() => {
    if (!showAll) {
      return HOME_FEATURED_PROJECTS;
    }

    const base =
      activeCategory === "Tous"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory);
    return base;
  }, [activeCategory, showAll]);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Nos réalisations"
          description="Découvrez une sélection de projets réalisés pour des clients particuliers et professionnels à Douala et au Cameroun."
        />

        {showAll && (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {(["Tous", ...PROJECT_CATEGORIES] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                  activeCategory === category
                    ? "border-brand bg-brand text-white"
                    : "border-border text-muted hover:border-brand hover:text-brand"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="mb-6 break-inside-avoid overflow-hidden rounded-sm border border-border bg-surface"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={imageUrl(project.image)}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  {project.category}
                </p>
                <h3 className="mt-2 font-serif text-lg text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.location}</p>
              </div>
            </article>
          ))}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center text-sm font-semibold uppercase tracking-[0.2em] text-brand transition hover:text-brand-dark"
            >
              Voir tout le portfolio →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
