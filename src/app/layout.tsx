import type { Metadata } from "next";
import "./globals.css";
import { playfair, prata, inter } from "@/styles/fonts";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { ChatWidget } from "@/components/chat/chat-widget";
import { siteConfig } from "@/lib/constants/site-config";
import { attorneyStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "advocate in Medavakkam",
    "advocate in Velachery",
    "advocate in Selaiyur",
    "advocate in Tambaram",
    "lawyer near Camp Road",
    "criminal lawyer Chennai",
    "criminal lawyer Tambaram",
    "Madras High Court lawyer",
    "law office Medavakkam",
    "legal advisor Velachery",
    "divorce lawyer Chennai",
    "property lawyer Chennai",
    "bail lawyer Chennai",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${prata.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(attorneyStructuredData) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="top-center" richColors />
        <ChatWidget />
      </body>
    </html>
  );
}
