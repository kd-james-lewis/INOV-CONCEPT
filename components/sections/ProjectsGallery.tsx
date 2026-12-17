"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Expand } from "@/components/ui/Icons";
import Lightbox from "@/components/ui/Lightbox";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  HOME_FEATURED_PROJECTS,
  PROJECTS,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
  imageUrl,
  projectCount,
} from "@/lib/images";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "Tous";

interface ProjectsGalleryProps {
  showAll?: boolean;
  initialCategory?: string;
}

export default function ProjectsGallery({
  showAll = false,
  initialCategory,
}: ProjectsGalleryProps) {
  const [active, setActive] = useState<Filter>(
    PROJECT_CATEGORIES.includes(initialCategory as ProjectCategory)
      ? (initialCategory as ProjectCategory)
      : "Tous",
  );
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo<Project[]>(() => {
    if (!showAll) return HOME_FEATURED_PROJECTS.slice(0, 5);
    return active === "Tous" ? PROJECTS : PROJECTS.filter((p) => p.category === active);
  }, [active, showAll]);

  const selectFilter = (filter: Filter) => {
    setActive(filter);
    const url = new URL(window.location.href);
    if (filter === "Tous") url.searchParams.delete("cat");
    else url.searchParams.set("cat", filter);
    window.history.replaceState(null, "", url);
  };

  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showAll ? (
          <div
            role="toolbar"
            aria-label="Filtrer par catégorie"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {(["Tous", ...PROJECT_CATEGORIES] as Filter[]).map((filter) => {
              const count = filter === "Tous" ? PROJECTS.length : projectCount(filter);
              const isActive = active === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectFilter(filter)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 text-ink/70 hover:border-ink hover:text-ink",
                  )}
                >
                  {filter}
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                      isActive ? "bg-white/20 text-white" : "bg-ink/10 text-ink/60",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="04"
              eyebrow="Portfolio"
              title={
                <>
                  Nos dernières <span className="text-accent">réalisations</span>
                </>
              }
              description="Une sélection de projets réalisés pour des particuliers et des professionnels au Cameroun."
            />
            <div data-reveal className="shrink-0">
              <Button href="/projects" variant="dark">
                Voir tout le portfolio
              </Button>
            </div>
          </div>
        )}

        <ul
          className={cn(
            "mt-12 grid gap-3 sm:gap-4",
            showAll
              ? "grid-cols-2 lg:grid-cols-3"
              : "grid-cols-2 lg:grid-cols-4",
          )}
        >
          {items.map((project, i) => (
            <li
              key={project.id}
              className={cn(
                !showAll && i === 0 && "col-span-2 lg:row-span-2",
              )}
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-2xl bg-paper-2 text-left sm:rounded-[1.5rem]",
                  showAll && "aspect-[4/5]",
                  !showAll && (i === 0 ? "aspect-square lg:aspect-auto lg:h-full" : "aspect-square"),
                )}
              >
                <Image
                  src={imageUrl(project.image)}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  sizes={
                    !showAll && i === 0
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 33vw"
                  }
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-[11px]">
                    {project.category}
                  </span>
                  <span
                    className={cn(
                      "mt-1 line-clamp-2 block font-display font-semibold leading-tight text-white",
                      !showAll && i === 0 ? "text-lg sm:text-2xl" : "text-sm sm:text-base",
                    )}
                  >
                    {project.title}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox items={items} index={lightbox} onChange={setLightbox} />
    </section>
  );
}
