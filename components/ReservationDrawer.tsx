"use client";

import React, { useState, useEffect } from "react";
import { X, Users, ChevronLeft, CheckCircle2, Calendar, Clock } from "lucide-react";
import { useBooking } from "./BookingContext";
import {
  ALL_MOVIES,
  SUITE_OPTIONS,
  getSlotsForSuiteAndDate,
} from "@/lib/metro-data";

type DrawerStep = "suite-time" | "movie" | "confirm" | "done";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// December 2026 starts on Tuesday (index 2)
const DEC_2026_LEADING_BLANKS = 2;
const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export function ReservationDrawer() {
  const { isOpen, seed, closeDrawer } = useBooking();
  const [step, setStep] = useState<DrawerStep>("suite-time");
  const [selectedSeats, setSelectedSeats] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(17);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedMovieSlug, setSelectedMovieSlug] = useState<string | null>(null);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setSelectedSeats(seed.suiteSeats ?? null);
    setSelectedDay(seed.date ?? 17);
    setSelectedTime(seed.time ?? null);
    setSelectedMovieSlug(seed.movieSlug ?? null);
    setStep("suite-time");
    setLearnMoreOpen(false);
  }, [isOpen, seed]);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        closeDrawer();
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const activeSuite = SUITE_OPTIONS.find((s) => s.seats === selectedSeats) ?? null;
  const slots =
    selectedSeats !== null && selectedDay !== null
      ? getSlotsForSuiteAndDate(selectedSeats, selectedDay)
      : [];
  const selectedSlotObj = slots.find((s) => s.time === selectedTime) ?? null;
  const selectedMovie =
    ALL_MOVIES.find((m) => m.slug === selectedMovieSlug) ?? ALL_MOVIES[0];

  const canProceedStep1 = Boolean(selectedSeats && selectedDay && selectedTime);

  return (
    <div
      data-theme="light"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve Your Cinema Suite"
      className="fixed inset-0 z-50 flex items-end justify-end desktopify:items-stretch"
    >
      {/* Backdrop Scrim */}
      <div
        aria-hidden="true"
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over (Desktop >= 760px) / Bottom Sheet (Mobile < 760px) */}
      <div className="animate-sheet-in desktopify:animate-drawer-right relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-drawer-canvas text-drawer-ink shadow-drawer desktopify:h-dvh desktopify:max-h-dvh desktopify:w-[496px] desktopify:rounded-none">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          {step !== "suite-time" && step !== "done" ? (
            <button
              type="button"
              onClick={() =>
                setStep(step === "confirm" ? "movie" : "suite-time")
              }
              className="inline-flex items-center gap-1.5 text-label-lg text-drawer-ink-muted hover:text-drawer-ink"
            >
              <ChevronLeft className="size-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            aria-label="Close reservation drawer"
            onClick={closeDrawer}
            className="inline-flex size-10 items-center justify-center rounded-full bg-black/[0.06] text-drawer-ink shadow-xs transition-all duration-100 hover:bg-black/[0.12] active:scale-[0.97]"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-8">
          {step === "suite-time" && (
            <>
              <h2 className="text-headline-serif-xl-alt text-[#111111]">
                Let’s get started…
              </h2>
              <p className="mt-3 text-body-md text-[#4A4A4A]">
                Metro Private Cinema is an{" "}
                <strong className="font-semibold text-[#111111]">
                  exclusive group experience
                </strong>{" "}
                — reserve your own screening room and enjoy a movie with just
                your friends and family.
              </p>

              <button
                type="button"
                onClick={() => setLearnMoreOpen((prev) => !prev)}
                className="mt-2.5 text-label-lg text-[#DD2400] underline underline-offset-[3px] transition-opacity hover:opacity-80"
              >
                {learnMoreOpen ? "Hide Details" : "Learn More"}
              </button>

              {learnMoreOpen && (
                <div className="mt-3 rounded-xl border border-drawer-border bg-white p-3.5 text-body-sm text-drawer-ink-muted">
                  Each suite reservation includes your own private screening
                  room with table service before the feature begins. Food and
                  beverage packages can be selected and split with your guests
                  after choosing your film.
                </div>
              )}

              <hr className="my-5 border-[#E0E0E0]" />

              {/* Choose Your Suite */}
              <h3 className="text-title-md text-[#111111]">Choose Your Suite</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {SUITE_OPTIONS.map((suite) => {
                  const isSelected = selectedSeats === suite.seats;
                  return (
                    <button
                      key={suite.seats}
                      type="button"
                      onClick={() => {
                        setSelectedSeats(suite.seats);
                        setSelectedTime(null);
                      }}
                      className={`flex items-center justify-between rounded-xl border bg-white px-4 py-3.5 text-left transition-all duration-100 active:scale-[0.98] ${
                        isSelected
                          ? "border-[#FA4616] ring-2 ring-[#FA4616]/25"
                          : "border-[#D9D9D9] hover:border-[#A3A3A3] hover:bg-[#F5F5F5]"
                      }`}
                    >
                      <span className="text-title-sm text-[#111111]">
                        {suite.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-body-sm text-[#646464]">
                        <Users className="size-3.5" />
                        <span>{suite.guestRange}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Choose Date and Time */}
              <div className="mt-7">
                <h3 className="text-title-md text-[#111111]">
                  Choose Date and Time
                </h3>
                <div className="mt-3 rounded-xl border border-[#D9D9D9] bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-label-lg text-[#111111]">
                      December 2026
                    </span>
                    <span className="text-body-sm text-[#646464]">
                      Wed–Sun Screenings
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-label-sm text-[#838383]">
                    {WEEKDAYS.map((d) => (
                      <div key={d} className="py-1">
                        {d}
                      </div>
                    ))}
                  </div>

                  <div className="mt-1 grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: DEC_2026_LEADING_BLANKS }).map(
                      (_, idx) => (
                        <div key={`blank-${idx}`} />
                      )
                    )}
                    {DEC_2026_DAYS.map((day) => {
                      const isPast = day < 11;
                      const isSelected = selectedDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={isPast}
                          onClick={() => {
                            setSelectedDay(day);
                            setSelectedTime(null);
                          }}
                          className={`flex h-9 items-center justify-center rounded-full text-label-lg transition-all duration-100 ${
                            isPast
                              ? "cursor-not-allowed text-[#00000033]"
                              : isSelected
                              ? "bg-[#FA4616] text-white shadow-xs"
                              : "text-[#202020] hover:bg-[#F0F0F0]"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                {selectedSeats ? (
                  <div className="mt-5">
                    <p className="text-label-lg text-[#202020]">
                      Eat Before the Movie
                    </p>
                    <p className="mt-0.5 text-body-sm text-[#646464]">
                      Dec {selectedDay}, 2026 · {activeSuite?.label} (
                      {activeSuite?.guestRange} guests)
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {slots.map((slot) => {
                        const active = selectedTime === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => {
                              if (slot.available) setSelectedTime(slot.time);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-label-md transition-all duration-100 ${
                              !slot.available
                                ? "cursor-not-allowed border-[#E5E5E5] bg-[#F5F5F5] text-[#9A9A9A] line-through"
                                : active
                                ? "border-[#FA4616] bg-[#FA4616] text-white"
                                : "border-[#D9D9D9] bg-white text-[#202020] hover:border-[#202020]"
                            }`}
                          >
                            <span>{slot.time}</span>
                            <span
                              className={
                                active
                                  ? "text-white/90"
                                  : slot.available
                                  ? "text-[#646464]"
                                  : "text-[#A3A3A3]"
                              }
                            >
                              ${slot.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-body-sm text-[#646464]">
                    Select a suite size above to view available showtimes and
                    room pricing.
                  </p>
                )}
              </div>
            </>
          )}

          {step === "movie" && (
            <>
              <h2 className="text-headline-serif-xl-alt text-[#111111]">
                Pick Your Movie
              </h2>
              <p className="mt-2 text-body-md text-[#646464]">
                {activeSuite?.label} · Dec {selectedDay}, 2026 at {selectedTime}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {ALL_MOVIES.map((movie) => {
                  const active = selectedMovie.slug === movie.slug;
                  return (
                    <button
                      key={movie.slug}
                      type="button"
                      onClick={() => setSelectedMovieSlug(movie.slug)}
                      className={`group flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-all duration-150 ${
                        active
                          ? "border-[#FA4616] ring-2 ring-[#FA4616]/30"
                          : "border-[#D9D9D9] hover:border-[#888]"
                      }`}
                    >
                      <div className="aspect-[2/3] w-full overflow-hidden bg-[#ECECEC]">
                        <img
                          src={movie.posterUrl}
                          alt={movie.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="line-clamp-2 text-label-lg text-[#111111]">
                          {movie.title}
                        </p>
                        <p className="mt-1 text-body-sm text-[#646464]">
                          {movie.rating} · {movie.runtime}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === "confirm" && (
            <>
              <h2 className="text-headline-serif-xl-alt text-[#111111]">
                Review Your Suite
              </h2>
              <p className="mt-2 text-body-md text-[#646464]">
                Lock in your private screening room at Metro Private Cinema.
              </p>

              <div className="mt-5 rounded-xl border border-[#D9D9D9] bg-white p-4">
                <div className="flex gap-4">
                  <img
                    src={selectedMovie.posterUrl}
                    alt={selectedMovie.title}
                    className="h-28 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-title-md text-[#111111]">
                      {selectedMovie.title}
                    </p>
                    <div className="mt-2 flex flex-col gap-1 text-body-sm text-[#646464]">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-3.5" />
                        {activeSuite?.label} ({activeSuite?.guestRange} guests)
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5" />
                        December {selectedDay}, 2026
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5" />
                        {selectedTime} (Eat Before the Movie)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E0E0E0] pt-3">
                  <span className="text-body-md text-[#646464]">
                    Private Suite Rental
                  </span>
                  <span className="text-title-md text-[#111111]">
                    ${selectedSlotObj?.price ?? activeSuite?.basePrice ?? 250}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <label className="block">
                  <span className="text-label-lg text-[#202020]">Full Name</span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="mt-1.5 h-10 w-full rounded-full border border-[#D9D9D9] bg-white px-4 text-body-md text-[#111111] outline-none focus:border-[#FA4616] focus:ring-2 focus:ring-[#FA4616]/20"
                  />
                </label>

                <label className="block">
                  <span className="text-label-lg text-[#202020]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-1.5 h-10 w-full rounded-full border border-[#D9D9D9] bg-white px-4 text-body-md text-[#111111] outline-none focus:border-[#FA4616] focus:ring-2 focus:ring-[#FA4616]/20"
                  />
                </label>
              </div>
            </>
          )}

          {step === "done" && (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto size-14 text-[#1E8C22]" />
              <h2 className="mt-4 text-headline-serif-xl-alt text-[#111111]">
                Suite Held!
              </h2>
              <p className="mt-3 text-body-md text-[#646464]">
                Your {activeSuite?.label} reservation for{" "}
                <strong className="text-[#111111]">{selectedMovie.title}</strong>{" "}
                on December {selectedDay}, 2026 at {selectedTime} is ready.
              </p>
              <div className="mt-6 rounded-xl border border-[#D9D9D9] bg-white p-4 text-left text-body-sm text-[#4A4A4A]">
                <p>
                  <strong className="text-[#111111]">Confirmation Ref:</strong>{" "}
                  MPC-2026-{selectedDay}17
                </p>
                <p className="mt-1">
                  <strong className="text-[#111111]">Location:</strong> 131 8th
                  Ave, New York, NY 10011
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#E0E0E0] bg-drawer-canvas px-6 py-4">
          {step === "suite-time" && (
            <button
              type="button"
              disabled={!canProceedStep1}
              onClick={() => setStep("movie")}
              className={`h-10 w-full rounded-full text-label-lg transition-all duration-100 active:scale-[0.98] ${
                canProceedStep1
                  ? "bg-[#FA4616] text-white hover:bg-[#EC3400]"
                  : "cursor-not-allowed bg-[#E5E5E5] text-[#9A9A9A]"
              }`}
            >
              Next: Choose Movie
            </button>
          )}

          {step === "movie" && (
            <button
              type="button"
              onClick={() => setStep("confirm")}
              className="h-10 w-full rounded-full bg-[#FA4616] text-label-lg text-white transition-all duration-100 hover:bg-[#EC3400] active:scale-[0.98]"
            >
              Next: Review Reservation
            </button>
          )}

          {step === "confirm" && (
            <button
              type="button"
              onClick={() => setStep("done")}
              className="h-10 w-full rounded-full bg-[#FA4616] text-label-lg text-white transition-all duration-100 hover:bg-[#EC3400] active:scale-[0.98]"
            >
              Confirm Suite Reservation ($
              {selectedSlotObj?.price ?? activeSuite?.basePrice ?? 250})
            </button>
          )}

          {step === "done" && (
            <button
              type="button"
              onClick={closeDrawer}
              className="h-10 w-full rounded-full bg-[#111111] text-label-lg text-white transition-all duration-100 hover:bg-[#2A2A2A] active:scale-[0.98]"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
