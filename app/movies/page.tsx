"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, ChevronRight } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { StickyLeftPanel } from "@/components/StickyLeftPanel";
import { FeaturedFilmCard } from "@/components/FeaturedFilmCard";
import { SiteFooter } from "@/components/SiteFooter";
import { useBooking } from "@/components/BookingContext";
import { ALL_MOVIES, FEATURED_FILM } from "@/lib/metro-data";

export default function MoviesPage() {
  const { openDrawer } = useBooking();
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();

  const filteredMovies = useMemo(() => {
    if (!trimmed) return ALL_MOVIES;
    return ALL_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(trimmed) ||
        m.genre.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const sortedIndex = useMemo(() => {
    return [...ALL_MOVIES].sort((a, b) => a.title.localeCompare(b.title));
  }, []);

  const showFeatured =
    !trimmed || FEATURED_FILM.title.toLowerCase().includes(trimmed);

  const hasErrorEmpty = trimmed.length > 0 && filteredMovies.length === 0;

  return (
    <div className="flex min-h-screen w-full bg-cinema-canvas">
      <StickyLeftPanel
        fixedImageUrl={FEATURED_FILM.backdropUrl ?? FEATURED_FILM.posterUrl}
        fixedCaption="Dune: Part Three"
        fixedStripeColor="#d25b7f"
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav />

        <main className="flex-1">
          <section
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#d25b7f",
                "--bg-gradient-color-start": "#882544",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#671C33] text-white min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              {/* Catalog Header + Pill Search */}
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <h1 className="text-headline-serif-xl-alt md:text-display-serif-2xl-alt text-white">
                  Movies &amp; Experiences
                </h1>

                <div className="relative w-full max-w-[400px]">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#CADDA2]/80"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search films or genres..."
                    aria-label="Search films or genres"
                    className={`h-10 w-full rounded-full pr-10 pl-11 text-body-lg transition-all outline-none ${
                      hasErrorEmpty
                        ? "bg-[#3D1010] text-[#FFEDEA] ring-2 ring-[#E57974]"
                        : "bg-[#232816] text-[#E4F6BE] placeholder:text-[#CADDA2]/60 ring-1 ring-[#445028] focus:ring-2 focus:ring-white/60"
                    }`}
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery("")}
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-white/70 hover:text-white"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
              </div>

              {hasErrorEmpty ? (
                <div className="rounded-xl bg-[#3D1010] p-6 ring-2 ring-[#E57974]">
                  <p className="text-title-md text-[#FFEDEA]">
                    No movies matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-body-md text-[#FFEDEA]/80">
                    Try another title or browse everything showing this season.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-label-lg text-[#111111] transition-transform active:scale-[0.97]"
                  >
                    Show All Movies
                  </button>
                </div>
              ) : (
                <>
                  {showFeatured && <FeaturedFilmCard film={FEATURED_FILM} />}

                  {/* 4-Column Poster Grid */}
                  <div>
                    <h2 className="mb-5 text-headline-serif-lg text-white">
                      {trimmed ? "Matching Titles" : "Now Playing"}
                    </h2>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      {filteredMovies.map((movie) => (
                        <article
                          key={movie.slug}
                          className="group flex flex-col justify-between overflow-hidden rounded-xl bg-[#882544]/35 p-2.5 ring-1 ring-white/15 transition-all duration-300 hover:bg-[#882544]/65 hover:ring-2 hover:ring-white/30 shadow-xs"
                        >
                          <Link
                            href={`/show/${movie.slug}`}
                            className="flex flex-1 flex-col"
                          >
                            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-black/30">
                              <img
                                src={movie.posterUrl}
                                alt={movie.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                              />
                              {movie.badge && (
                                <span className="absolute top-2 left-2 rounded-full bg-[#232816]/90 px-2.5 py-0.5 text-label-sm text-[#E4F6BE] ring-1 ring-white/15">
                                  {movie.badge}
                                </span>
                              )}
                            </div>
                            <h3 className="mt-3 line-clamp-2 text-title-sm text-white">
                              {movie.title}
                            </h3>
                            <p className="mt-1 text-body-sm text-white/70">
                              {movie.rating} · {movie.runtime}
                            </p>
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              openDrawer({ movieSlug: movie.slug })
                            }
                            className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-white/[0.12] px-4 text-label-lg text-white transition-all duration-100 hover:bg-cinema-accent active:scale-[0.97]"
                          >
                            Reserve
                          </button>
                        </article>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Everything We Got — Alphabetical Directory */}
              <div className="pt-4">
                <h2 className="mb-4 text-headline-serif-lg text-white">
                  Everything We Got
                </h2>
                <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                  {sortedIndex.map((movie) => (
                    <Link
                      key={movie.slug}
                      href={`/show/${movie.slug}`}
                      className="group flex items-center justify-between border-b border-white/15 py-3.5 text-body-lg text-white/90 transition-colors hover:text-white"
                    >
                      <span>{movie.title}</span>
                      <ChevronRight className="size-4 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
