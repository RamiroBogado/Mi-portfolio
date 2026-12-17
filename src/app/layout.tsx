import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/common/theme-provider";
import { LanguageProvider } from "@/i18n/language-provider";
import { siteConfig } from "@/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  title: {
    default: "Ramiro Bogado | AI Engineer — MCP, RAG & SDD",
    template: "%s | Ramiro Bogado",
  },
  description:
    "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs. Backend experience in Java/Spring Boot and Node.js/Express.",
  keywords: [
    "AI Engineer",
    "MCP",
    "RAG",
    "SDD",
    "LLM",
    "AI Agents",
    "LangGraph",
    "FastAPI",
    "Java",
    "Spring Boot",
    "Node.js",
    "React",
    "Argentina",
    "UNLa",
  ],
  authors: [{ name: "Ramiro Enzo Bogado León" }],
  creator: "Ramiro Enzo Bogado León",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: "Ramiro Bogado",
    title: "Ramiro Bogado | AI Engineer",
    description:
      "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramiro Bogado | AI Engineer",
    description:
      "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions. Backend experience in Java/Spring Boot and Node.js/Express.",
    creator: "@ramirobogado",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ramiro Enzo Bogado León",
  url: siteConfig.url,
  jobTitle: "AI Engineer",
  description:
    "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs. Backend experience in Java/Spring Boot and Node.js/Express.",
  sameAs: ["https://github.com/RamiroBogado", "https://www.linkedin.com/in/ramirobogado/"],
  knowsAbout: [
    "Artificial Intelligence",
    "LLM",
    "RAG",
    "MCP",
    "Context Engineering",
    "FastAPI",
    "Java",
    "Spring Boot",
    "Node.js",
    "React",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background min-h-screen font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
