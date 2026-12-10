import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCRS — Your City. Your Voice. Your Impact.",
  description: "Report civic issues, track progress and help improve your community."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
