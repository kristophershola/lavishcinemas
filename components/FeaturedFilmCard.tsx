"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Movie } from "@/lib/metro-data";
import { useBooking } from "./BookingContext";

interface FeaturedFilmCardProps {
  film: Movie;
  surfaceClassName?: string;
}

const AVAILABLE_DATES = [
  { day: 17, label: "Dec 17" },
  { day: 18, label: "Dec 18" },
  { day: 19, label: "Dec 19" },
  { day: 20, label: "Dec 20" },
];

export function FeaturedFilmCard({
  film,
  surfaceClassName = "bg-[#882544]/40 hover:bg-[#882544]/55 ring-white/15",
}: FeaturedFilmCardProps) {
  const { openDrawer } = useBooking();
  const [dateIndex, setDateIndex] = useState(0);
  const currentDate = AVAILABLE_DATES[dateIndex];

  return (
    <article
      className={`rounded-xl p-4 md:p-5 ring-1 transition-all duration-300 shadow-xs ${surfaceClassName}`}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-stretch">
        {/* Left Artwork */}
        <Link
          href={`/show/${film.slug}`}
          className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-black/30 ring-1 ring-white/10"
        >
          <img
            src={film.backdropUrl ?? film.posterUrl}
            alt={film.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
          />
          {film.badge && (
            <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-[#232816]/90 px-2.5 py-1 text-label-md text-[#E4F6BE] ring-1 ring-white/15 backdrop-blur-xs">
              {film.badge}
            </span>
          )}
          <div className="absolute right-4 bottom-4 left-4">
            <h3 className="text-headline-serif-lg text-white drop-shadow">{film.title}</h3>
          </div>
        </Link>

        {/* Right Availability Matrix */}
        <div className="flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
              <span className="text-title-sm text-white">Suites Available</span>
              <button
                type="button"
                onClick={() => setDateIndex((prev) => (prev + 1) % AVAILABLE_DATES.length)}
                className="inline-flex h-[34px] items-center gap-1.5 border-b-2 border-white/[0.17] px-3 py-1 text-label-lg text-white transition-colors hover:border-white/50"
                title="Click to cycle upcoming screening dates"
              >
                <span>{currentDate.label}</span>
                <ChevronDown className="size-3.5 opacity-80" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              {film.availability.map((group) => (
                <div key={group.suiteLabel}>
                  <p className="mb-2 text-label-md text-white/80">{group.suiteLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.slots.map((slot) => (
                      <button
                        key={`${group.suiteLabel}-${slot.time}`}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => {
                          if (!slot.available) return;
                          const normalizedTime = slot.time.endsWith("p")
                            ? `${slot.time}m`
                            : slot.time;
                          openDrawer({
                            movieSlug: film.slug,
                            suiteSeats: group.seats,
                            date: currentDate.day,
                            time: normalizedTime,
                          });
                        }}
                        className={`inline-flex h-6 items-center justify-center rounded-full px-3 py-1 text-label-md transition-all duration-100 ${
                          slot.available
                            ? "bg-white/[0.07] text-white/95 ring-1 ring-inset ring-white/[0.33] hover:bg-cinema-accent hover:text-white hover:ring-cinema-accent active:scale-[0.97]"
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

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() =>
                openDrawer({
                  movieSlug: film.slug,
                  date: currentDate.day,
                })
              }
              className="text-label-lg text-white underline underline-offset-[3px] transition-opacity hover:opacity-80"
            >
              See All Suites
            </button>
            <Link
              href={`/show/${film.slug}`}
              className="text-label-lg text-white/80 transition-colors hover:text-white"
            >
              Film Details →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
