import type { Metadata } from "next";
import { Inter, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Maison des Jeunes Maamoura | دار الشباب المعمورة",
  description:
    "Centre de jeunesse tunisien à El Maâmoura, Nabeul. 10 clubs actifs en robotique, arts, astronomie, langues et sports. Inscriptions ouvertes pour la saison 2026.",
  keywords: [
    "Maison des Jeunes",
    "Maamoura",
    "Jeunesse",
    "Nabeul",
    "Tunisie",
    "Clubs",
    "Robotique",
    "Sports",
  ],
  openGraph: {
    title: "Maison des Jeunes Maamoura | دار الشباب المعمورة",
    description:
      "Centre de jeunesse tunisien à El Maâmoura. 10 clubs actifs - Inscriptions ouvertes saison 2026.",
    locale: "fr_TN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        notoNaskhArabic.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}