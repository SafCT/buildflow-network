import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Providers } from "@/components/shared/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | BuildFlow Network",
    default: "BuildFlow Network — Construction Logistics Exchange",
  },
  description:
    "AI-powered platform connecting contractors, truckers, suppliers and recyclers across South Africa. Surplus materials become revenue. Empty trucks fill up.",
  keywords: [
    "construction materials",
    "logistics",
    "South Africa",
    "Cape Town",
    "building materials exchange",
    "truck hire",
    "AI construction",
  ],
  openGraph: {
    title: "BuildFlow Network",
    description: "South Africa's first AI-native construction logistics exchange",
    siteName: "BuildFlow Network",
    locale: "en_ZA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
