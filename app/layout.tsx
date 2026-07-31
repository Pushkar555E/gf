import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "a-little-love-letter-0801.robust-sole-2313.chatgpt.site";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const imageUrl = new URL("/og.png", `${protocol}://${host}`).toString();

  return {
    title: "For You, My Love | Happy Girlfriend Day",
    description: "A two-minute love story, made for the most wonderful girl in the world.",
    openGraph: {
      title: "Happy Girlfriend Day",
      description: "A two-minute love story, made just for you.",
      type: "website",
      images: [{ url: imageUrl, width: 1732, height: 909, alt: "Happy Girlfriend Day - a two-minute love story" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Happy Girlfriend Day",
      description: "A two-minute love story, made just for you.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
