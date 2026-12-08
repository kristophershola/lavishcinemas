"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ExternalLink } from "lucide-react";
import { MetroLogo } from "./MetroLogo";
import { useBooking } from "./BookingContext";
import {
  ABOUT_DROPDOWN_LINKS,
  TOP_NAV_LINKS,
  MOBILE_DRAWER_LINKS,
} from "@/lib/metro-data";

export function TopNav() {
  const { openDrawer, showToast } = useBooking();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAboutOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-20 h-16 min-h-16 w-full border-b border-white/10 bg-[#10120C]/80 backdrop-blur-md">
        <div className="mcs-container flex h-full items-center justify-between gap-4">
          {/* Desktop Navigation (760px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden desktopify:flex items-center gap-3 text-label-lg text-white/90"
          >
            <div ref={aboutRef} className="relative">
              <button
                type="button"
                aria-expanded={aboutOpen}
                aria-haspopup="menu"
                onClick={() => setAboutOpen((prev) => !prev)}
                className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-label-lg text-white/90 transition-colors duration-100 hover:bg-white/10 hover:text-white active:scale-[0.97]"
              >
                <span>About</span>
                <ChevronDown
                  className={`size-3.5 transition-transform duration-150 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {aboutOpen && (
                <div
                  role="menu"
                  className="animate-menu-in absolute left-0 top-full z-30 mt-2 w-56 origin-top-left rounded-xl bg-[#191C14]/95 p-1.5 shadow-menu ring-1 ring-white/15 backdrop-blur-xl"
                >
                  {ABOUT_DROPDOWN_LINKS.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setAboutOpen(false)}
                        className="flex items-center justify-between rounded-lg px-2 py-[10px] text-label-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="size-3.5 opacity-60" />
                      </a>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setAboutOpen(false)}
                        className="block rounded-lg px-2 py-[10px] text-label-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>

            {TOP_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-2.5 text-label-lg text-white/90 transition-colors duration-100 hover:bg-white/10 hover:text-white active:scale-[0.97]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Utility Cluster */}
          <div className="hidden desktopify:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => showToast("Member account sign-in is coming soon.")}
              className="inline-flex h-10 items-center justify-center rounded-full px-4 text-label-lg text-white/95 ring-1 ring-inset ring-white/[0.17] transition-all duration-100 hover:bg-white/[0.06] hover:ring-white/[0.33] active:scale-[0.97]"
            >
              Log In · Sign Up
            </button>
            <button
              type="button"
              onClick={() => openDrawer()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-white px-4 text-label-lg text-[#111111] transition-all duration-100 hover:bg-white/90 active:scale-[0.97]"
            >
              Reserve
            </button>
          </div>

          {/* Mobile Header (< 760px) */}
          <div className="flex w-full items-center justify-between gap-3 desktopify:hidden">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={mobileOpen ? "Close navigation sidebar" : "Open navigation sidebar"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex size-12 items-center justify-center rounded-full bg-white/[0.07] p-3 text-white shadow-xs ring-1 ring-inset ring-white/15 transition-transform duration-100 active:scale-[0.97]"
              >
                {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
              <Link href="/" className="inline-flex items-center">
                <MetroLogo className="h-[34px] w-auto text-white" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => openDrawer()}
              className="inline-flex h-10 items-center justify-center rounded-full px-4 text-label-lg text-white/95 ring-1 ring-inset ring-white/[0.22] transition-all duration-100 hover:ring-white/40 active:scale-[0.97]"
            >
              Reserve
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="desktopify:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-black/60 backdrop-blur-xs"
          />
          <aside
            aria-label="Mobile navigation"
            className="animate-sidebar-in fixed top-16 left-0 z-40 flex h-[calc(100dvh-64px)] w-80 max-w-[85vw] flex-col justify-between overflow-y-auto border-r border-white/15 bg-cinema-canvas p-6 shadow-drawer"
          >
            <nav className="flex flex-col gap-1">
              {MOBILE_DRAWER_LINKS.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg py-2.5 text-label-lg text-white/85 transition-colors hover:bg-white/10 hover:text-white ${
                      item.nested ? "pl-6 pr-3 text-white/70" : "px-3"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="size-3.5 opacity-60" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg py-2.5 text-label-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white ${
                      item.nested ? "pl-6 pr-3 text-white/70" : "px-3"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="mt-6 border-t border-white/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  showToast("Member account sign-in is coming soon.");
                }}
                className="flex h-10 w-full items-center justify-center rounded-full px-4 text-label-lg text-white/95 ring-1 ring-inset ring-white/25 transition-all duration-100 active:scale-[0.97]"
              >
                Log In · Sign Up
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
