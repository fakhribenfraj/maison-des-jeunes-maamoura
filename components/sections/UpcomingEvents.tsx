"use client";

import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";

export interface Event {
  id: string;
  title: string;
  titleAr: string;
  date: string;
  time: string;
  location: string;
  category: string;
  categoryColor: string;
  description: string;
  descriptionAr: string;
}

const upcomingEvents: Event[] = [
  {
    id: "atelier-ramadan",
    title: "Atelier special Ramadan",
    titleAr: "ورشة شهر رمضان",
    date: "15 Avril 2026",
    time: "16h00 - 18h00",
    location: "Salle principale",
    category: "Atelier",
    categoryColor: "bg-[#F7941D]",
    description:
      "Decouvrez les traditions du Ramadan a travers des activities culturelles.",
    descriptionAr: "اكتشف تقاليد месяц ramadan من خلال الانشطة الثقافية.",
  },
  {
    id: "competition-robotique",
    title: "Competition de Robotique",
    titleAr: "مسابقة الروبوتات",
    date: "20 Avril 2026",
    time: "09h00 - 17h00",
    location: "Centre - Salle polyvalente",
    category: "Competition",
    categoryColor: "bg-[#1E90D4]",
    description: "Participez a notre competition nationale de robotique.",
    descriptionAr: "شارك في مسابقتنا الوطنية للروبوتات.",
  },
  {
    id: "festival-printemps",
    title: "Festival du Printemps",
    titleAr: "مهرجان الربيع",
    date: "1 Mai 2026",
    time: "14h00 - 20h00",
    location: "Jardin du centre",
    category: "Festival",
    categoryColor: "bg-[#4CB848]",
    description: "Fetez l'arrivee du printemps avec nous !",
    descriptionAr: "احتفل معنا بقدوم الربيع!",
  },
  {
    id: "exposition-beaux-arts",
    title: "Exposition Beaux-Arts",
    titleAr: "معرض الفنون الجميلة",
    date: "10 Mai 2026",
    time: "10h00 - 16h00",
    location: "Galerie du centre",
    category: "Exposition",
    categoryColor: "bg-[#8B3FA8]",
    description: "Venez admirer les œuvres creees par nos membres.",
    descriptionAr: "تعالوا واعجبوا بالاعمال التي انشاها اعضاؤنا.",
  },
];

function EventCard({ event }: { event: Event }) {
  return (
    <Card className="w-[280px] sm:w-[320px] flex-shrink-0 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Category Badge */}
      <div className={`${event.categoryColor} px-4 py-2`}>
        <Badge className="bg-transparent hover:bg-transparent text-white border border-white/30">
          {event.category}
        </Badge>
      </div>

      <CardContent className="p-5 space-y-4">
        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-brand-navy">{event.title}</h3>
          <p lang="ar" dir="rtl" className="text-sm text-muted-foreground mt-1">
            {event.titleAr}
          </p>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 shrink-0 text-[#1E90D4]" />
          <div>
            <span className="font-medium">{event.date}</span>
            <span className="text-muted-foreground"> • {event.time}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 text-[#1E90D4]" />
          <span>{event.location}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {event.description}
        </p>
      </CardContent>
    </Card>
  );
}

export function UpcomingEvents() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 320 + 24;
    const scrollAmount =
      direction === "left" ? -(cardWidth + 24) : cardWidth + 24;

    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="bg-muted/30 py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-8 md:mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
            Evenements a venir
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Ne manquez rien de nos prochaines activities
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="mt-1 text-base text-muted-foreground"
          >
            لا تفوت انشطتنا القادمة
          </p>
        </div>

        {/* Events Scroll Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:scale-110 hover:shadow-2xl hidden md:flex"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-brand-navy" />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:scale-110 hover:shadow-2xl hidden md:flex"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-brand-navy" />
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {upcomingEvents.map((event) => (
              <div key={event.id} className="snap-center">
                <EventCard event={event} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Scroll Hint */}
        <div className="mt-4 text-center md:hidden">
          <p className="text-sm text-muted-foreground">
            ← Glissez pour voir plus d'evenements →
          </p>
        </div>
      </div>
    </section>
  );
}
