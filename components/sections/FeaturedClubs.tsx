"use client";

import Link from "next/link";
import { clubs, getClubColorHex, type Club, type ClubColor } from "@/lib/data/clubs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import * as LucideIcons from "lucide-react";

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

// Featured clubs - newly popular or promoted ones
const featuredClubIds = ["robotique", "beaux-arts", "prog-ia"];

function FeaturedClubCard({ club }: { club: Club }) {
  const IconComponent = LucideIcons[iconMap[club.icon]] as React.ComponentType<{
    className?: string;
  }>;
  const colorHex = getClubColorHex(club.color);

  return (
    <Card
      className="group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
      style={{ borderTopColor: colorHex, borderTopWidth: "4px" }}
    >
      {/* Nouveau Badge */}
      <div className="absolute right-4 top-4 z-10">
        <Badge className="bg-[#F7941D] hover:bg-[#F7941D]/90 shadow-lg animate-pulse">
          <Sparkles className="mr-1 h-3 w-3" />
          Nouveau
        </Badge>
      </div>

      <CardContent className="p-6 space-y-4">
        {/* Icon */}
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${colorMap[club.color]} shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {IconComponent && (
            <IconComponent className="h-7 w-7 text-white" />
          )}
        </div>

        {/* Name */}
        <div className="pt-2">
          <h3 className="text-xl font-bold text-[#0D2E4E]">{club.name}</h3>
          <p
            lang="ar"
            dir="rtl"
            className="text-sm text-muted-foreground mt-1"
          >
            {club.nameAr}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {club.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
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
  );
}

export function FeaturedClubs() {
  const featuredClubs = clubs.filter((club) =>
    featuredClubIds.includes(club.id)
  );

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D2E4E]">
            Clubs en vedettes
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Decouvrez nos clubs les plus populaires cette saison
          </p>
          <p lang="ar" dir="rtl" className="mt-1 text-base text-muted-foreground">
            اكتشف انديتنا الاكثر شعبية هذا الموسم
          </p>
        </div>

        {/* Featured Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredClubs.map((club) => (
            <FeaturedClubCard key={club.id} club={club} />
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-10 text-center">
          <Button
            asChild
            className="rounded-full bg-[#0D2E4E] hover:bg-[#0D2E4E]/90"
          >
            <Link href="/clubs">
              Voir tous les clubs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}