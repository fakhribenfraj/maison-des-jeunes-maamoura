"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  clubs,
  getClubColorHex,
  type Club,
  type ClubColor,
} from "@/lib/data/clubs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

type FilterType = "all" | "free" | "paid" | "weekend";

const colorMap: Record<ClubColor, string> = {
  blue: "bg-[#1E90D4]",
  green: "bg-[#4CB848]",
  orange: "bg-[#F7941D]",
  red: "bg-[#E8342A]",
  purple: "bg-[#8B3FA8]",
  teal: "bg-[#1ABC9C]",
};

const iconMap: Record<string, keyof typeof LucideIcons> = {
  Cpu: "Cpu",
  Palette: "Palette",
  Telescope: "Telescope",
  Laptop: "Laptop",
  Video: "Video",
  Languages: "Languages",
  Brain: "Brain",
  Dumbbell: "Dumbbell",
  Leaf: "Leaf",
  Trophy: "Trophy",
};

function ClubCard({ club }: { club: Club }) {
  const IconComponent = LucideIcons[iconMap[club.icon]] as React.ComponentType<{
    className?: string;
  }>;
  const colorHex = getClubColorHex(club.color);

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Card
          className="cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          style={{ borderTopColor: colorHex, borderTopWidth: "4px" }}
        >
          <CardContent className="p-5 sm:p-6 space-y-4">
            {/* Icon */}
            <div
              className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl ${colorMap[club.color]} shadow-lg`}
            >
              {IconComponent && (
                <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              )}
            </div>

            {/* Name */}
            <div>
              <h3 className="text-lg font-bold text-brand-navy">{club.name}</h3>
              <p
                lang="ar"
                dir="rtl"
                className="text-sm text-muted-foreground mt-1"
              >
                {club.nameAr}
              </p>
            </div>

            {/* Schedule */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg
                className="h-4 w-4 text-[#1E90D4] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{club.schedule}</span>
            </div>

            {/* Age & Fee */}
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="border-[#1E90D4]/30 text-[#1E90D4]"
              >
                {club.ageRange}
              </Badge>
              {club.fee === null ? (
                <Badge className="bg-[#4CB848] hover:bg-[#4CB848]/90">
                  Gratuit
                </Badge>
              ) : (
                <Badge className="bg-[#F7941D] hover:bg-[#F7941D]/90">
                  {club.fee} DT / mois
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-bold text-brand-navy text-lg">{club.name}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {club.description}
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">Jours:</span>
              <p className="font-semibold">{club.days.join(", ")}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Age:</span>
              <p className="font-semibold">{club.ageRange}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Cible:</span>
              <p className="font-semibold">{club.targetAudience}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Tarif:</span>
              <p className="font-semibold">
                {club.fee === null ? "Gratuit" : `${club.fee} DT/mois`}
              </p>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export function ClubsCarousel() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredClubs = clubs.filter((club) => {
    switch (filter) {
      case "free":
        return club.fee === null;
      case "paid":
        return club.fee !== null;
      case "weekend":
        return club.days.some((d) =>
          ["Vendredi", "Samedi", "Dimanche"].includes(d),
        );
      default:
        return true;
    }
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const checkScroll = () => {
      setCanScrollLeft(scrollContainer.scrollLeft > 0);
      setCanScrollRight(
        scrollContainer.scrollLeft <
          scrollContainer.scrollWidth - scrollContainer.clientWidth - 10,
      );

      const cardWidth = 300 + 24;
      const newIndex = Math.round(scrollContainer.scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    };

    checkScroll();
    scrollContainer.addEventListener("scroll", checkScroll);
    return () => scrollContainer.removeEventListener("scroll", checkScroll);
  }, [filteredClubs]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 300 + 24;
    const scrollAmount =
      direction === "left" ? -(cardWidth + 24) : cardWidth + 24;

    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const goToSlide = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 300 + 24;
    const scrollAmount = index * (cardWidth + 24);

    container.scrollTo({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-12 md:py-16 lg:py-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-[#1E90D4]/5 blur-3xl" />
        <div className="absolute -right-32 top-1/2 h-64 w-64 rounded-full bg-[#4CB848]/5 blur-3xl" />
      </div>

      <div className="site-container relative">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
              Nos Clubs
            </h2>
            <p className="text-base text-muted-foreground">
              Découvrez nos 10 clubs pour tous les âges et intérêts
            </p>
          </div>
          <Button
            asChild
            className="rounded-full bg-[#1E90D4] hover:bg-[#1E90D4]/90"
          >
            <Link href="/clubs">
              Voir tout
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(value) => value && setFilter(value as FilterType)}
          className="mb-6 md:mb-8 flex flex-wrap gap-2"
        >
          <ToggleGroupItem
            value="all"
            className="rounded-full data-[state=on]:bg-[#1E90D4] data-[state=on]:text-white"
          >
            Tous
          </ToggleGroupItem>
          <ToggleGroupItem
            value="free"
            className="rounded-full data-[state=on]:bg-[#4CB848] data-[state=on]:text-white"
          >
            Gratuits
          </ToggleGroupItem>
          <ToggleGroupItem
            value="paid"
            className="rounded-full data-[state=on]:bg-[#F7941D] data-[state=on]:text-white"
          >
            Payants
          </ToggleGroupItem>
          <ToggleGroupItem
            value="weekend"
            className="rounded-full data-[state=on]:bg-[#8B3FA8] data-[state=on]:text-white"
          >
            Week-end
          </ToggleGroupItem>
        </ToggleGroup>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`absolute left-2 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:scale-110 ${
              canScrollLeft
                ? "opacity-100 hover:shadow-2xl"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-brand-navy" />
          </button>

          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white shadow-xl transition-all hover:scale-110 ${
              canScrollRight
                ? "opacity-100 hover:shadow-2xl"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-brand-navy" />
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {filteredClubs.map((club) => (
              <div
                key={club.id}
                data-card
                className="w-[280px] sm:w-[320px] lg:w-[340px] flex-shrink-0 snap-center"
              >
                <ClubCard club={club} />
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 md:mt-8 flex justify-center gap-2">
            {Array.from({ length: filteredClubs.length }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-6 md:w-8 bg-[#1E90D4]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Aller au club ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
