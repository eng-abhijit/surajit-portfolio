import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const metadataBase = (() => {
  try {
    return new URL(siteUrl);
  } catch {
    return new URL("http://localhost:3000");
  }
})();
const seoDescription =
  "Portfolio of Surajit Maity, Quality Analyst and Automation Test Engineer focused on scalable automation frameworks, API quality, and AI evaluation workflows.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06090f" },
    { media: "(prefers-color-scheme: light)", color: "#f4f8ff" }
  ]
};

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Surajit Maity | Quality Analyst",
    template: "%s | Surajit Maity"
  },
  description: seoDescription,
  applicationName: "Surajit Maity Portfolio",
  keywords: [
    "Surajit Maity",
    "Quality Analyst",
    "Automation Test Engineer",
    "Playwright",
    "WebdriverIO",
    "TypeScript",
    "API Testing",
    "OpenAI Evals"
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: "Surajit Maity | Quality Analyst",
    description: seoDescription,
    url: siteUrl,
    siteName: "Surajit Maity Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Surajit Maity professional portfolio preview"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Surajit Maity | Quality Analyst",
    description: seoDescription,
    images: ["/twitter-image"]
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: ["/icon.png"],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }]
  }
};

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem("theme");
    const theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (_) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
