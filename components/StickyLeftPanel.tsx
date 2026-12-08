"use client";

import React from "react";
import Link from "next/link";
import { MetroLogo } from "./MetroLogo";
import { useBooking } from "./BookingContext";
import { STICKY_SECTION_THEMES } from "@/lib/metro-data";

interface StickyLeftPanelProps {
  fixedImageUrl?: string;
  fixedCaption?: string;
  fixedStripeColor?: string;
}

export function StickyLeftPanel({
  fixedImageUrl,
  fixedCaption,
  fixedStripeColor,
}: StickyLeftPanelProps) {
  const { activeSectionIndex } = useBooking();
  const activeTheme = STICKY_SECTION_THEMES[activeSectionIndex] ?? STICKY_SECTION_THEMES[0];
  const stripeColor = fixedStripeColor ?? activeTheme.stripeColor;

  return (
    <aside className="relative hidden shrink-0 lg:block lg:w-[25vw] xl:w-[33vw] pr-2">
      {/* 8px colored vertical bar */}
      <div
        aria-hidden="true"
        className="fixed-stripe pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-2 transition-colors duration-500"
        style={{ backgroundColor: stripeColor }}
      />

      <div className="sticky top-0 flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-cinema-canvas">
        {fixedImageUrl ? (
          <img
            src={fixedImageUrl}
            alt={fixedCaption ?? "Metro Private Cinema"}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          />
        ) : (
          STICKY_SECTION_THEMES.map((theme, idx) => (
            <img
              key={theme.id}
              src={theme.imageUrl}
              alt=""
              aria-hidden={idx !== activeSectionIndex}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                idx === activeSectionIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}

        {/* Scrim for crisp logo & caption contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/75"
        />

        {/* Brand Wordmark */}
        <Link href="/" className="relative z-10 mt-9 inline-flex items-center justify-center px-4">
          <MetroLogo className="h-14 w-auto text-white drop-shadow-md transition-opacity hover:opacity-90" />
        </Link>

        {/* Bottom Caption (Film pages / Catalog) */}
        <div className="relative z-10 mb-8 px-6 text-center">
          {fixedCaption && (
            <p className="text-body-sm font-medium text-white/85 drop-shadow">
              {fixedCaption}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
