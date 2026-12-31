import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SharpCue | Client retention for local service shops",
  description:
    "Digital loyalty passes and thoughtful appointment reminders for barbershops, salons, nail studios, and spas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
