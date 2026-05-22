import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TranscriptBlog – Convert Video Transcripts to SEO Blog Posts",
  description: "Turn YouTube videos and transcripts into fully structured, SEO-optimized blog posts in seconds. Perfect for YouTubers, course creators, and content marketers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3fb78877-9104-4da8-a075-220f1fe3e384"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
