import type { Metadata } from "next";
import { Toaster } from "sonner";
import { StoreHydration } from "@/components/StoreHydration";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyGenix — From someone's challenge to someone's opportunity",
  description:
    "Editorial business problem-solving and verified earning platform connecting Indian SMEs with skilled contributors through AI diagnostics and credit escrow.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-warm-ivory text-deep-espresso font-body archival-paper">
        <StoreHydration />
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#FCFAF6",
              border: "1px solid #D9CCBA",
              color: "#38251B",
              fontFamily: "var(--font-inter), Inter, sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
