"use client";

import { useState } from "react";
import Link from "next/link";
import { clubs, getClubColorHex, type Club, type ClubColor } from "@/lib/data/clubs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import * as LucideIcons from "lucide-react";
import { ArrowRight } from "lucide-react";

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
  const IconComponent = LucideIcons[iconMap[club.icon] as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
  const colorHex = getClubColorHex(club.color);

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Card
          className="cursor-pointer transition-all hover:shadow-lg"
          style={{ borderTopColor: colorHex, borderTopWidth: "3px" }}
        >
          <CardContent className="p-4 space-y-3">
            {/* Icon */}
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${colorMap[club.color]}`}
            >
              {IconComponent && (
                <IconComponent className="h-6 w-6 text-white" />
              )}
            </div>

            {/* Name */}
            <div>
              <h3 className="font-semibold text-[#0D2E4E]">{club.name}</h3>
              <p
                lang="ar"
                dir="rtl"
                className="text-sm text-muted-foreground"
              >
                {club.nameAr}
              </p>
            </div>

            {/* Schedule */}
            <p className="text-sm text-muted-foreground">{club.schedule}</p>

            {/* Age & Fee */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">
                {club.ageRange}
              </Badge>
              {club.fee === null ? (
                <Badge className="bg-[#4CB848] hover:bg-[#4CB848]/90 text-xs">
                  Gratuit
                </Badge>
              ) : (
                <Badge className="bg-[#F7941D] hover:bg-[#F7941D]/90 text-xs">
                  {club.fee} DT / mois
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="space-y-3">
          <h4 className="font-semibold text-[#0D2E4E]">{club.name}</h4>
          <p className="text-sm text-muted-foreground">{club.description}</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">Jours:</span>
              <p className="font-medium">{club.days.join(", ")}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Age:</span>
              <p className="font-medium">{club.ageRange}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Cible:</span>
              <p className="font-medium">{club.targetAudience}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Tarif:</span>
              <p className="font-medium">
                {club.fee === null ? "Gratuit" : `${club.fee} DT/mois`}
              </p>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export function ClubsGrid() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredClubs = clubs.filter((club) => {
    switch (filter) {
      case "free":
        return club.fee === null;
      case "paid":
        return club.fee !== null;
      case "weekend":
        return club.days.some((d) =>
          ["Vendredi", "Samedi", "Dimanche"].includes(d)
        );
      default:
        return true;
    }
  });

  return (
    <section className="py-16">
      <div className="container">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#0D2E4E]">Nos Clubs</h2>
            <p className="mt-1 text-muted-foreground">
              Decouvrez nos 10 clubs pour tous les ages et interesses
            </p>
          </div>
          <Button variant="outline" asChild className="rounded-full">
            <Link href="/clubs">
              Tout voir
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(value) => value && setFilter(value as FilterType)}
          className="mb-8 flex flex-wrap gap-2"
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

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      </div>
    </section>
  );
}