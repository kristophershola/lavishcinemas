"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Film } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { StickyLeftPanel } from "@/components/StickyLeftPanel";
import { SiteFooter } from "@/components/SiteFooter";
import { useBooking } from "@/components/BookingContext";
import { ALL_MOVIES, FEATURED_FILM } from "@/lib/metro-data";

export default function ShowDetailPage() {
  const params = useParams<{ slug: string }>();
  const { openDrawer } = useBooking();

  const movie =
    ALL_MOVIES.find((m) => m.slug === params?.slug) ?? FEATURED_FILM;

  return (
    <div className="flex min-h-screen w-full bg-cinema-canvas">
      <StickyLeftPanel
        fixedImageUrl={movie.posterUrl}
        fixedCaption={movie.title}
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
            <div className="mcs-container flex flex-col gap-8">
              <div>
                <Link
                  href="/movies"
                  className="inline-flex items-center gap-2 text-label-lg text-white/80 transition-colors hover:text-white"
                >
                  <ArrowLeft className="size-4" />
                  <span>Back to Movies &amp; Experiences</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:items-start">
                {/* Poster Card on Mobile / Inline Preview */}
                <div className="aspect-[2/3] w-48 overflow-hidden rounded-xl bg-black/30 ring-1 ring-white/20 md:w-full">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Film Details */}
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {movie.badge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#232816]/90 px-3 py-1 text-label-md text-[#E4F6BE] ring-1 ring-white/15">
                        <Calendar className="size-3.5" />
                        <span>{movie.badge}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center rounded-full bg-white/[0.08] px-3 py-1 text-label-md text-white ring-1 ring-white/20">
                      {movie.rating}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-label-md text-white ring-1 ring-white/20">
                      <Clock className="size-3.5" />
                      <span>{movie.runtime}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-label-md text-white ring-1 ring-white/20">
                      <Film className="size-3.5" />
                      <span>{movie.genre}</span>
                    </span>
                  </div>

                  <h1 className="text-headline-serif-xl-alt desktopify:text-display-serif-md-alt text-white">
                    {movie.title}
                  </h1>

                  <p className="max-w-2xl text-body-xl text-white/90">
                    {movie.synopsis}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => openDrawer({ movieSlug: movie.slug })}
                      className="inline-flex h-10 items-center justify-center rounded-full bg-cinema-accent px-6 text-label-lg text-white transition-all duration-100 hover:bg-cinema-accent-hover active:scale-[0.97]"
                    >
                      Reserve Your Cinema Suite
                    </button>
                  </div>
                </div>
              </div>

              {/* Suites & Showtime Matrix */}
              <div className="rounded-xl bg-[#882544]/40 p-6 ring-1 ring-white/15">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <h2 className="text-headline-serif-sm text-white">
                    Suites Available
                  </h2>
                  <span className="text-label-lg text-white/80">Dec 17</span>
                </div>

                <div className="mt-5 flex flex-col gap-5">
                  {movie.availability.map((group) => (
                    <div key={group.suiteLabel}>
                      <p className="mb-2.5 text-label-lg text-white/85">
                        {group.suiteLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.slots.map((slot) => (
                          <button
                            key={`${group.suiteLabel}-${slot.time}`}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => {
                              if (!slot.available) return;
                              const normalized = slot.time.endsWith("p")
                                ? `${slot.time}m`
                                : slot.time;
                              openDrawer({
                                movieSlug: movie.slug,
                                suiteSeats: group.seats,
                                date: 17,
                                time: normalized,
                              });
                            }}
                            className={`inline-flex h-7 items-center justify-center rounded-full px-3.5 py-1 text-label-md transition-all duration-100 ${
                              slot.available
                                ? "bg-white/[0.07] text-white/95 ring-1 ring-inset ring-white/[0.33] hover:bg-cinema-accent hover:ring-cinema-accent active:scale-[0.97]"
                                : "cursor-not-allowed bg-white/[0.03] text-white/[0.33] ring-1 ring-inset ring-white/15 line-through"
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>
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
