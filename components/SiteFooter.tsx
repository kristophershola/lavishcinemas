import React from "react";
import Link from "next/link";
import { Mail, Instagram, Facebook, Youtube } from "lucide-react";
import { MetroLogo } from "./MetroLogo";
import { FOOTER_COL_1, FOOTER_COL_2, SOCIAL_LINKS } from "@/lib/metro-data";

function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12a7 7 0 1 0-3.2 5.9" />
      <path d="M15.5 9.5a3.5 3.5 0 1 0 0 5c1.5 0 2.5-1.2 2.5-3.2 0-2.6-2-4.8-5.5-4.8" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer
      data-theme="dark"
      className="border-t border-white/10 bg-cinema-canvas text-white"
    >
      <div className="mcs-container pt-10 pb-8 md:pt-12 md:pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,0.8fr))] md:items-start">
          {/* Logo & Socials */}
          <div className="flex flex-col items-start gap-6">
            <Link href="/" className="inline-flex items-center">
              <MetroLogo className="h-[34px] w-auto text-white md:h-11" />
            </Link>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => {
                const iconEl =
                  item.icon === "instagram" ? (
                    <Instagram className="size-4" />
                  ) : item.icon === "threads" ? (
                    <ThreadsIcon className="size-4" />
                  ) : item.icon === "facebook" ? (
                    <Facebook className="size-4" />
                  ) : item.icon === "youtube" ? (
                    <Youtube className="size-4" />
                  ) : (
                    <Mail className="size-4" />
                  );

                const isExternal = item.href.startsWith("http");
                return isExternal ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex size-9 items-center justify-center rounded-full bg-white/[0.07] text-white/85 ring-1 ring-white/15 transition-all duration-100 hover:bg-white/15 hover:text-white active:scale-[0.97]"
                  >
                    {iconEl}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex size-9 items-center justify-center rounded-full bg-white/[0.07] text-white/85 ring-1 ring-white/15 transition-all duration-100 hover:bg-white/15 hover:text-white active:scale-[0.97]"
                  >
                    {iconEl}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Column 1 */}
          <nav aria-label="Footer Information Links" className="flex flex-col gap-2.5">
            {FOOTER_COL_1.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-label-lg text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-label-lg text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Column 2 */}
          <nav aria-label="Footer Experience Links" className="flex flex-col gap-2.5">
            {FOOTER_COL_2.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-label-lg text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Legal Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-body-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Metro Private Cinema. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/#visit" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/#how-it-works" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
