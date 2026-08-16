import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OBLIQUE — Architecture & Culture",
  description: "An independent journal of contemporary architecture, design and cities.",
  metadataBase: new URL("https://oblique-architecture-journal.ivv2.chatgpt.site"),
  openGraph: {
    title: "OBLIQUE — Architecture & Culture",
    description: "An independent journal of contemporary architecture, design and cities.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "OBLIQUE — Architecture & Culture" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OBLIQUE — Architecture & Culture",
    description: "An independent journal of contemporary architecture, design and cities.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
