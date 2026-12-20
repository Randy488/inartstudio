import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "InArtStudio | Fine Art Islamic Calligraphy", template: "%s | InArtStudio" },
  description: "Karya seni kaligrafi Islami yang memadukan keindahan desain, kualitas, dan makna.",
  metadataBase: new URL("https://inartstudio.vercel.app"),
  openGraph: { title: "InArtStudio | Fine Art Islamic Calligraphy", description: "Karya seni kaligrafi Islami yang memadukan keindahan desain, kualitas, dan makna.", siteName: "InArtStudio", locale: "id_ID", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
