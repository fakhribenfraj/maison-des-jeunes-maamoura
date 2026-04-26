"use client";

import { useState } from "react";
import Link from "next/link";
import { clubs, getClubColorHex, type Club, type ClubColor } from "@/lib/data/clubs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import * as LucideIcons from "lucide-react";
import { Calendar, Users, Clock, DollarSign } from "lucide-react";

type FilterType = "all" | "free" | "paid" | "weekend";

const colorMap: Record<ClubColor, string> = {
  blue: "bg-electric",
  green: "bg-mint",
  orange: "bg-amber",
  red: "bg-rose",
  purple: "bg-brand-purple",
  teal: "bg-brand-teal",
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

function ClubDialog({ club }: { club: Club }) {
  const IconComponent = LucideIcons[iconMap[club.icon] as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
  const colorHex = getClubColorHex(club.color);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card
          className="cursor-pointer transition-all hover:-translate-y-1"
          style={{ 
            borderTop: `4px solid ${colorHex}`,
            borderRadius: 0,
            border: '2px solid #0D0D0D',
            boxShadow: '4px 4px 0 0 #0D0D0D'
          }}
        >
          <CardContent className="flex flex-col gap-3 p-4">
            <div
              className={`flex size-12 items-center justify-center border-2 border-ink`}
              style={{ backgroundColor: colorHex }}
            >
              {IconComponent && (
                <IconComponent className="size-6 text-ink" />
              )}
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-ink">{club.name}</h3>
              <p lang="ar" dir="rtl" className="font-heading text-sm font-medium text-muted-foreground">
                {club.nameAr}
              </p>
            </div>
            <p className="font-heading text-sm font-medium text-muted-foreground">{club.schedule}</p>
            <div className="flex flex-wrap gap-2">
              <Badge className="font-heading rounded-none border-2 border-ink bg-cream px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                {club.ageRange}
              </Badge>
              {club.fee === null ? (
                <Badge className="font-heading rounded-none border-2 border-mint bg-mint px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                  Gratuit
                </Badge>
              ) : (
                <Badge className="font-heading rounded-none border-2 border-amber bg-amber px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                  {club.fee} DT
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-lg" style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}>
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div
              className={`flex size-14 items-center justify-center border-2 border-ink`}
              style={{ backgroundColor: colorHex }}
            >
              {IconComponent && (
                <IconComponent className="size-7 text-ink" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <DialogTitle className="font-heading text-xl font-extrabold text-ink">
                {club.name}
              </DialogTitle>
              <DialogDescription lang="ar" dir="rtl" className="font-heading text-sm font-bold">
                {club.nameAr}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <p className="font-heading text-sm font-medium text-muted-foreground">{club.description}</p>

          <Card style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}>
            <CardHeader className="pb-3">
              <CardTitle className="font-heading text-sm font-extrabold text-ink">Détails du club</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-coral" />
                <div>
                  <p className="font-heading text-xs font-bold text-muted-foreground">Jours</p>
                  <p className="font-heading text-sm font-extrabold">{club.days.join(", ")}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-coral" />
                <div>
                  <p className="font-heading text-xs font-bold text-muted-foreground">Horaire</p>
                  <p className="font-heading text-sm font-extrabold">
                    {club.schedule.split(" ").slice(1).join(" ")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="size-4 text-coral" />
                <div>
                  <p className="font-heading text-xs font-bold text-muted-foreground">Age</p>
                  <p className="font-heading text-sm font-extrabold">{club.ageRange}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="size-4 text-coral" />
                <div>
                  <p className="font-heading text-xs font-bold text-muted-foreground">Tarif</p>
                  <p className="font-heading text-sm font-extrabold">
                    {club.fee === null ? "Gratuit" : `${club.fee} DT`}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-sm font-extrabold text-ink">Public cible</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-heading text-sm font-medium text-muted-foreground">{club.targetAudience}</p>
            </CardContent>
          </Card>

          <Button 
            asChild 
            className="font-heading w-full rounded-none border-2 border-ink bg-coral py-5 font-heading text-base font-extrabold uppercase tracking-wider text-ink shadow-hard transition-all hover:bg-ink hover:text-cream"
          >
            <Link href="/contact">S'inscrire à ce club</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ClubsPage() {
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
    <>
      <Navbar />
      <main className="flex-1 py-16">
        <div className="container">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-heading text-4xl font-extrabold text-ink">Nos Clubs</h1>
            <p className="font-heading mt-2 text-lg font-medium text-muted-foreground">
              Découvrez tous nos clubs et trouvez celui qui vous correspond
            </p>
          </div>

          {/* Filters */}
          <ToggleGroup
            type="single"
            value={filter}
            onValueChange={(value) => value && setFilter(value as FilterType)}
            className="mb-8 flex flex-wrap gap-0"
          >
            <ToggleGroupItem 
              value="all"
              className="font-heading rounded-none border-2 border-ink bg-cream px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-ink data-[state=on]:bg-ink data-[state=on]:text-cream"
            >
              Tous
            </ToggleGroupItem>
            <ToggleGroupItem 
              value="free"
              className="font-heading rounded-none border-2 border-ink bg-cream px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-ink data-[state=on]:bg-ink data-[state=on]:text-cream"
            >
              Gratuits
            </ToggleGroupItem>
            <ToggleGroupItem 
              value="paid"
              className="font-heading rounded-none border-2 border-ink bg-cream px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-ink data-[state=on]:bg-ink data-[state=on]:text-cream"
            >
              Payants
            </ToggleGroupItem>
            <ToggleGroupItem 
              value="weekend"
              className="font-heading rounded-none border-2 border-ink bg-cream px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-ink data-[state=on]:bg-ink data-[state=on]:text-cream"
            >
              Week-end
            </ToggleGroupItem>
          </ToggleGroup>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredClubs.map((club) => (
              <ClubDialog key={club.id} club={club} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}