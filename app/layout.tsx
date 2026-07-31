import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For You, My Love | Happy Girlfriend Day",
  description: "A little love letter, made for the most wonderful girl in the world.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
