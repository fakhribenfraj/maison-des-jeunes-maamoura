"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Clock } from "lucide-react";

export function RegistrationCTA() {
  return (
    <section className="bg-brand-navy py-12 md:py-16 lg:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy via-[#1E90D4] to-brand-navy p-8 md:p-12 lg:p-16">
          {/* Background Decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-white/5" />
            <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-white/5" />
            <div className="absolute right-1/4 top-1/4 h-4 w-4 rounded-full bg-[#F7941D]/30 animate-pulse" />
            <div className="absolute bottom-1/4 left-1/3 h-3 w-3 rounded-full bg-[#1E90D4]/30 animate-pulse" />
          </div>

          {/* Content */}
          <div className="relative flex flex-col items-center text-center space-y-6 md:space-y-8">
            {/* Main CTA */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Rejoins un club aujourd&apos;hui
            </h2>
            <p
              lang="ar"
              dir="rtl"
              className="text-lg md:text-xl text-white/80 max-w-xl"
            >
              انضم الى نادينا الان وابدأ رحلتك
            </p>

            {/* Subtext */}
            <p className="text-base md:text-lg text-white/70 max-w-lg">
              Rejoins plus de 200 jeunes qui s&apos;epanouissent chaque semaine
              dans nos clubs. Inscriptions ouvertes toute l&apos;annee !
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#F7941D] hover:bg-[#F7941D]/90 text-white px-8 py-6 text-lg font-bold"
              >
                <Link href="/contact">
                  S&apos;inscrire maintenant
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-white/30 hover:bg-white/10 px-8 py-6 text-lg text-brand-navy/80"
              >
                <a href="tel:+216000000000">
                  <Phone className="mr-2 h-5 w-5" />
                  +216 00 000 000
                </a>
              </Button>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 pt-4 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Repons rap ides</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>Appel gratuit</span>
              </div>
            </div>

            {/* Trust indicator */}
            <div className="pt-4 text-white/50 text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                6 clubs gratuits disponibles
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
