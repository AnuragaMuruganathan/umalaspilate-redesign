import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://umalaspilates.com"),
  title: "Umalas Pilates | Boutique Reformer Studio in Bali",
  description: "Boutique Pilates in Kerobokan Kelod, Bali. Group, private, and duo sessions with expert instructors and a maximum of seven participants per group class.",
  keywords: ["Pilates Bali", "Reformer Pilates Umalas", "Pilates Kerobokan", "Private Pilates Bali"],
  openGraph: {
    title: "Umalas Pilates | Move with intention",
    description: "Expert-led boutique Pilates in the heart of Bali.",
    type: "website",
    images: [{ url: "/images/hero-1400.webp", width: 1400, height: 1867, alt: "Pilates at Umalas Pilates" }],
  },
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4C5A47",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
