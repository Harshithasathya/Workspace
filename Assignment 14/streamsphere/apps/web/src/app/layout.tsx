import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "StreamSphere | Entertainment Without Limits",
  description:
    "Discover movies, series and entertainment with StreamSphere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="site-footer">
          © 2026 StreamSphere. All rights reserved.
          <p>Entertainment Without Limits.</p>
        </footer>
      </body>
    </html>
  );
}