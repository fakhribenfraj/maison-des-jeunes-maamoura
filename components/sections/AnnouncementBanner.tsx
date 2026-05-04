"use client";

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bell, X } from "lucide-react";

export interface Announcement {
  id: string;
  title: string;
  description: string;
  titleAr?: string;
  descriptionAr?: string;
  variant?: "default" | "destructive";
}

const announcements: Announcement[] = [
  {
    id: "ramadan-2026",
    title: "Inscriptions ouvertes pour le Ramadan",
    description: "Profitez de nos ateliers special Ramadan - Places limitees !",
    titleAr: "التسجيل مفتوح لشهر رمضان",
    descriptionAr: "استفد من ورش شهر رمضان - اماكن محدودة!",
    variant: "default",
  },
  {
    id: "competition-robotique",
    title: "Competition nationale de robotique",
    description: "Rejoignez notre equipe - Inscriptions jusqu'au 15 Mai",
    titleAr: "مسابقة الروبوتات الوطنية",
    descriptionAr: "انضم لفريقنا - التسجيل حتى 15 مايو",
    variant: "default",
  },
];

export function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  // For demo: show the first announcement if not dismissed
  const activeAnnouncement = announcements.find((a) => !dismissed.has(a.id));

  if (!activeAnnouncement) return null;

  const handleDismiss = () => {
    setDismissed((prev) => new Set([...prev, activeAnnouncement.id]));
  };

  return (
    <section className="bg-muted/30 border-b">
      <div className="site-container py-3">
        <Alert
          variant={activeAnnouncement.variant || "default"}
          className="relative pr-12 bg-gradient-to-r from-[#1E90D4]/10 to-brand-navy/5 border-[#1E90D4]/30"
        >
          <Bell className="h-4 w-4 animate-pulse" />
          <AlertTitle className="font-bold text-brand-navy pr-6">
            {activeAnnouncement.title}
          </AlertTitle>
          <AlertDescription className="text-muted-foreground">
            {activeAnnouncement.description}
          </AlertDescription>
          <button
            onClick={handleDismiss}
            className="absolute right-3 top-3 p-1 rounded-md hover:bg-black/5 transition-colors"
            aria-label="Fermer l'annonce"
          >
            <X className="h-4 w-4" />
          </button>
        </Alert>
      </div>
    </section>
  );
}
