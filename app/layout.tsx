import type { Metadata } from "next";
import "./globals.css";
import { BookingProvider } from "@/components/BookingContext";
import { ReservationDrawer } from "@/components/ReservationDrawer";

export const metadata: Metadata = {
  title: "Metro Private Cinema — Private Screening Rooms & Dining",
  description:
    "Watch the biggest movies on opening weekend with an elegant dinner in your own private screening room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;700&display=swap"
        />
      </head>
      <body
        data-theme="dark"
        className="min-h-screen bg-cinema-canvas text-cinema-ink antialiased"
      >
        <BookingProvider>
          {children}
          <ReservationDrawer />
        </BookingProvider>
      </body>
    </html>
  );
}
