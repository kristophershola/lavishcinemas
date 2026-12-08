"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Star, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { StickyLeftPanel } from "@/components/StickyLeftPanel";
import { FeaturedFilmCard } from "@/components/FeaturedFilmCard";
import { YouTubePreview } from "@/components/YouTubePreview";
import { ExperienceGallery } from "@/components/ExperienceGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { useBooking } from "@/components/BookingContext";
import {
  FEATURED_FILM,
  PROMO_CARDS,
  NOW_PLAYING_MOVIES,
  EXPERIENCE_CARDS,
  HOW_IT_WORKS_STEPS,
  REVIEWS,
  EXPERIENCE_GALLERY_IMAGES,
} from "@/lib/metro-data";

const SUBWAY_LINES = [
  { line: "A", bg: "#0039A6", fg: "#FFFFFF" },
  { line: "C", bg: "#0039A6", fg: "#FFFFFF" },
  { line: "E", bg: "#0039A6", fg: "#FFFFFF" },
  { line: "L", bg: "#A7A9AC", fg: "#111111" },
];

export default function HomePage() {
  const { openDrawer, setActiveSectionIndex } = useBooking();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("section[data-section-index]")
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (
              !bestEntry ||
              entry.intersectionRatio > bestEntry.intersectionRatio
            ) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idx = Number(
            (bestEntry.target as HTMLElement).dataset.sectionIndex ?? "0"
          );
          if (!Number.isNaN(idx)) {
            setActiveSectionIndex(idx);
          }
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [setActiveSectionIndex]);

  return (
    <div className="flex min-h-screen w-full bg-cinema-canvas">
      {/* Persistent Sticky Left Poster / Atmosphere Stage */}
      <StickyLeftPanel />

      {/* Scrollable Right Content Stage */}
      <div ref={containerRef} className="flex min-w-0 flex-1 flex-col">
        <TopNav />

        <main className="flex-1">
          {/* 1. NOW PLAYING (Burgundy #671C33) */}
          <section
            id="now-playing"
            data-section-index="0"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#d25b7f",
                "--bg-gradient-color-start": "#882544",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#671C33] text-white lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-white underline decoration-[#D25B7F] decoration-2 underline-offset-[10px]">
                    Now Playing
                  </h2>
                  <button
                    type="button"
                    onClick={() => openDrawer()}
                    className="inline-flex h-10 items-center justify-center rounded-full bg-cinema-accent px-5 text-label-lg text-white transition-all duration-100 hover:bg-cinema-accent-hover active:scale-[0.97]"
                  >
                    Reserve Your Cinema Suite
                  </button>
                </div>

                <h1 className="max-w-2xl text-body-serif-2xl text-white/95">
                  Watch the biggest movies on opening weekend with an elegant
                  dinner in your own private screening room.
                </h1>
              </div>

              {/* Featured Film Split Card */}
              <FeaturedFilmCard film={FEATURED_FILM} />

              {/* 2 Editorial Promo Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {PROMO_CARDS.map((card) => (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group overflow-hidden rounded-xl bg-[#882544]/40 ring-1 ring-white/15 transition-all duration-300 hover:bg-[#882544]/70 hover:ring-2 hover:ring-white/30 shadow-xs"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-black/30">
                      <img
                        src={card.imageUrl}
                        alt={card.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-headline-serif-sm text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-body-md text-white/80">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* 8 Now Playing Movie Grid */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {NOW_PLAYING_MOVIES.map((movie) => (
                  <article
                    key={movie.slug}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl bg-[#882544]/35 p-2.5 ring-1 ring-white/15 transition-all duration-300 hover:bg-[#882544]/65 hover:ring-2 hover:ring-white/30 shadow-xs"
                  >
                    <Link
                      href={`/show/${movie.slug}`}
                      className="flex flex-col flex-1"
                    >
                      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-black/30">
                        <img
                          src={movie.posterUrl}
                          alt={movie.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        {movie.badge && (
                          <span className="absolute top-2 left-2 rounded-full bg-[#232816]/90 px-2.5 py-0.5 text-label-sm text-[#E4F6BE] ring-1 ring-white/15 backdrop-blur-xs">
                            {movie.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 line-clamp-2 text-title-sm text-white">
                        {movie.title}
                      </h3>
                    </Link>

                    <button
                      type="button"
                      onClick={() => openDrawer({ movieSlug: movie.slug })}
                      className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-white/[0.12] px-4 text-label-lg text-white transition-all duration-100 hover:bg-cinema-accent active:scale-[0.97]"
                    >
                      Reserve
                    </button>
                  </article>
                ))}
              </div>

              <div>
                <Link
                  href="/movies"
                  className="inline-flex items-center gap-1.5 text-label-lg text-white underline underline-offset-[3px] transition-opacity hover:opacity-80"
                >
                  <span>See All Movies</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* 2. DINNER AND A MOVIE. PERFECTED. (Olive #1E2414 / #3C4728) */}
          <section
            id="dinner-and-a-movie"
            data-section-index="1"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#cadda2",
                "--bg-gradient-color-start": "#3c4728",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#1E2414] text-cinema-ink lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-cinema-ink">
                Dinner and a Movie. Perfected.
              </h2>

              <YouTubePreview
                videoId="Ic3uryPgu70"
                previewUrl="https://metrocinema.com/_app/immutable/assets/MetroVideoPreview.BtcgSB7K.jpeg"
                title="Dinner and a Movie at Metro Private Cinema"
              />

              <p className="max-w-2xl text-body-xl text-cinema-ink-weak">
                Take movie night to the next level with private screening rooms,
                themed menus, and the latest blockbusters - just for you and
                your favorite people.
              </p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {EXPERIENCE_CARDS.map((card) => (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl bg-[#2E361C]/60 ring-1 ring-[#445028] transition-all duration-300 hover:bg-[#394322] hover:ring-[#62723B] shadow-xs"
                  >
                    <div>
                      <div className="aspect-video w-full overflow-hidden bg-black/30">
                        <img
                          src={card.imageUrl}
                          alt={card.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-headline-serif-lg text-cinema-ink">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-body-md text-cinema-ink-weak">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <span className="inline-flex h-9 items-center rounded-full bg-white/[0.08] px-4 text-label-lg text-white ring-1 ring-inset ring-white/20 transition-colors group-hover:bg-white/[0.16]">
                        {card.ctaLabel}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 3. HOW IT WORKS (Bronze / Gold #261E12 / #4C3C25) */}
          <section
            id="how-it-works"
            data-section-index="2"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#b39262",
                "--bg-gradient-color-start": "#4c3c25",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#261E12] text-white lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col justify-between gap-12">
              <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-white underline decoration-[#B39262] decoration-2 underline-offset-[10px]">
                How It Works
              </h2>

              <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                {HOW_IT_WORKS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="flex flex-col gap-3 rounded-xl bg-[#4C3C25]/35 p-6 ring-1 ring-[#B39262]/25"
                  >
                    <span className="step-numeral text-display-serif-3xl text-[#B39262]">
                      {step.number}
                    </span>
                    <h3 className="text-headline-serif-lg text-white">
                      {step.title}
                    </h3>
                    <p className="text-body-md text-white/85">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => openDrawer()}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-cinema-accent px-6 text-label-lg text-white transition-all duration-100 hover:bg-cinema-accent-hover active:scale-[0.97]"
                >
                  Book Your Suite Now
                </button>
              </div>
            </div>
          </section>

          {/* 4. THE REVIEWS ARE IN (Plum #40273B / #5C3855) */}
          <section
            id="reviews"
            data-section-index="3"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#b57ca9",
                "--bg-gradient-color-start": "#5c3855",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#40273B] text-white lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-white">
                The Reviews are In
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {REVIEWS.map((review, index) => (
                  <blockquote
                    key={review.author}
                    className={`flex flex-col justify-between gap-6 rounded-xl bg-[#5C3855]/45 p-6 ring-1 ring-white/15 shadow-xs ${
                      index === REVIEWS.length - 1 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div
                        className="mb-4 flex items-center gap-1"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="size-4 fill-[#D8B4FE] text-[#D8B4FE]"
                          />
                        ))}
                      </div>
                      <p className="text-body-serif-lg text-white/95">
                        {review.quote}
                      </p>
                    </div>

                    <footer className="flex items-center gap-3">
                      <img
                        src={review.avatarUrl}
                        alt={review.author}
                        className="size-10 rounded-full object-cover ring-1 ring-white/25"
                      />
                      <div>
                        <p className="text-label-lg text-white">
                          {review.author}
                        </p>
                        <p className="text-body-sm text-white/70">
                          {review.platform}
                        </p>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          {/* 5. THE METRO EXPERIENCE (Slate-Cyan #1E4B5A / #29667A) */}
          <section
            id="experience"
            data-section-index="4"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#5da5bd",
                "--bg-gradient-color-start": "#29667a",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#1E4B5A] text-white lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-white">
                The Metro Experience
              </h2>

              <ExperienceGallery images={EXPERIENCE_GALLERY_IMAGES} />
            </div>
          </section>

          {/* 6. VISIT METRO PRIVATE CINEMA (Dusty Rose #4A333A / #6A4A55) */}
          <section
            id="visit"
            data-section-index="5"
            data-bg-pattern=""
            style={
              {
                "--glow-color": "#c78a9d",
                "--bg-gradient-color-start": "#6a4a55",
              } as React.CSSProperties
            }
            className="mcs-section-rhythm bg-[#4A333A] text-white lg:min-h-screen"
          >
            <div className="mcs-container flex flex-col gap-10">
              <h2 className="text-headline-serif-xl-alt md:text-display-serif-lg text-white">
                Visit Metro Private Cinema
              </h2>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
                <div className="flex flex-col gap-7">
                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-1 size-5 shrink-0 text-[#F3C6D4]" />
                    <div className="text-body-lg text-white/90">
                      <p className="text-title-sm text-white">Hours</p>
                      <p className="mt-1">Wednesday-Friday: 4pm-1am</p>
                      <p>Saturday-Sunday: 12pm-1am</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 size-5 shrink-0 text-[#F3C6D4]" />
                    <div className="text-body-lg text-white/90">
                      <p className="text-title-sm text-white">131 8th Ave</p>
                      <p>New York, NY 10011</p>
                      <p className="mt-2 text-body-md text-white/75">
                        Corner of 131 8th Ave at W 16th St. Just a block away
                        from Chelsea Market
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Metro+Private+Cinema,+131+8th+Ave,+New+York,+NY+10011,+USA&destination_place_id=ChIJy8-W6i9ZwokRj1O-zgYP-dY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-label-lg text-[#111111] transition-all duration-100 hover:bg-white/90 active:scale-[0.97]"
                    >
                      Get Directions
                    </a>
                    <a
                      href="tel:+16469332800"
                      className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-label-lg text-white ring-1 ring-inset ring-white/25 transition-all duration-100 hover:ring-white/50 active:scale-[0.97]"
                    >
                      <Phone className="size-4" />
                      <span>(646) 933-2800</span>
                    </a>
                  </div>

                  {/* Subway Access */}
                  <div className="rounded-xl bg-[#6A4A55]/40 p-5 ring-1 ring-white/15">
                    <div className="mb-3 flex items-center gap-2">
                      {SUBWAY_LINES.map((badge) => (
                        <span
                          key={badge.line}
                          className="inline-flex size-7 items-center justify-center rounded-full text-label-md font-bold"
                          style={{
                            backgroundColor: badge.bg,
                            color: badge.fg,
                          }}
                        >
                          {badge.line}
                        </span>
                      ))}
                    </div>
                    <p className="text-body-md text-white/90">
                      14th St / 8th Ave Station is right outside our front door.
                    </p>
                    <p className="mt-1 text-body-sm text-white/70">
                      Exit via W 16th St &amp; 8th Ave at NW corner.
                    </p>
                  </div>
                </div>

                {/* Embedded Map */}
                <div className="overflow-hidden rounded-xl bg-black/30 shadow-xl ring-1 ring-white/15">
                  <iframe
                    title="Location"
                    src="https://www.google.com/maps?q=Metro+Private+Cinema,+131+8th+Ave,+New+York,+NY+10011&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="aspect-[4/3] w-full border-0"
                  />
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
