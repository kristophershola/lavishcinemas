"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export interface BookingSeed {
  movieSlug?: string;
  suiteSeats?: number;
  date?: number;
  time?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  seed: BookingSeed;
  openDrawer: (seed?: BookingSeed) => void;
  closeDrawer: () => void;
  activeSectionIndex: number;
  setActiveSectionIndex: (index: number) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [seed, setSeed] = useState<BookingSeed>({});
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openDrawer = useCallback((initialSeed?: BookingSeed) => {
    setSeed(initialSeed ?? {});
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        seed,
        openDrawer,
        closeDrawer,
        activeSectionIndex,
        setActiveSectionIndex,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-xl bg-cinema-surface px-4 py-3 text-label-lg text-cinema-ink ring-1 ring-white/20 shadow-drawer transition-all duration-300"
        >
          {toastMessage}
        </div>
      )}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
