"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-[#1a3a5c] to-brand-navy py-16 md:py-24 lg:py-32"
    >
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-[#1E90D4]"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-[#1E90D4]/20 blur-3xl animate-pulse" />
      <div
        className="absolute bottom-10 left-20 h-48 w-48 rounded-full bg-[#4CB848]/15 blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/3 h-32 w-32 rounded-full bg-[#F7941D]/10 blur-2xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <div className="site-container relative">
        <div className="gap-12 lg:grid lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div
            className={`space-y-6 md:space-y-8 transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1E90D4]/30 bg-[#1E90D4]/10 px-4 py-1.5 text-sm text-[#4CAFE0] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CB848] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CB848]" />
              </span>
              <span className="font-medium">
                Saison 2026 &middot; Inscriptions ouvertes
              </span>
            </div>

            {/* Arabic Tagline */}
            <h2
              lang="ar"
              dir="rtl"
              className="text-3xl font-bold leading-tight text-[#4CAFE0] md:text-4xl lg:text-5xl"
            >
              اكتشف &middot; ابتكر &middot; انطلق
            </h2>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.1] text-white md:text-5xl lg:text-7xl">
              Explore. <span className="text-[#4CB848]">Crée.</span>{" "}
              <span className="text-[#1E90D4]">Grandis</span>{" "}
              <span className="text-white">avec</span>
              <br className="hidden sm:block" />
              <span className="text-[#F7941D]">nous.</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-xl text-base leading-relaxed text-gray-300 md:text-lg lg:text-xl">
              La Maison des Jeunes Maamoura offre un cadre exceptionnel pour les
              jeunes de la région. Découvrez nos 10 clubs et développez vos
              talents dans un environnement stimulant et accueillant.
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button
                asChild
                className="h-12 rounded-full bg-[#1E90D4] px-6 text-base font-semibold text-white shadow-lg shadow-[#1E90D4]/25 hover:bg-[#1a7ab5] hover:shadow-xl hover:shadow-[#1E90D4]/30 md:px-8"
              >
                <Link href="/clubs">
                  Découvrir les clubs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                asChild
                className="h-12 rounded-full border-2 border-white/20 bg-white/5 px-6 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/30 md:px-8"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>

            {/* Stats Quick View */}
            <div className="flex flex-wrap gap-6 pt-2 md:gap-8 lg:pt-4">
              <div
                className={`transition-all duration-700 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <div className="text-2xl font-bold text-[#1E90D4] md:text-3xl">
                  10
                </div>
                <div className="text-sm text-gray-400">Clubs actifs</div>
              </div>
              <div
                className={`transition-all duration-700 delay-500 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <div className="text-2xl font-bold text-[#4CB848] md:text-3xl">
                  200+
                </div>
                <div className="text-sm text-gray-400">Jeunes membres</div>
              </div>
              <div
                className={`transition-all duration-700 delay-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <div className="text-2xl font-bold text-[#F7941D] md:text-3xl">
                  5+
                </div>
                <div className="text-sm text-gray-400">Ans d'expérience</div>
              </div>
            </div>
          </div>

          {/* Right Visual - Hidden on mobile */}
          <div
            className={`relative hidden lg:block transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Main Card */}
              <div className="absolute left-8 top-8 h-72 w-56 rotate-3 rounded-2xl bg-gradient-to-br from-[#1E90D4] to-[#0a5a8a] p-6 shadow-2xl">
                <div className="flex h-full flex-col justify-between">
                  <div className="rounded-full bg-white/20 p-3 w-fit">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.548A3 3 0 0013 18h3a3 3 0 002.828-1.548l.548-.548z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Club</div>
                    <div className="text-xl font-bold text-white">
                      Robotique
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Card */}
              <div className="absolute left-4 top-48 h-40 w-48 -rotate-2 rounded-2xl bg-gradient-to-br from-[#4CB848] to-[#2d8a2d] p-5 shadow-xl">
                <div className="flex h-full flex-col justify-between">
                  <div className="rounded-full bg-white/20 p-2 w-fit">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">Arts</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -right-4 top-24 rotate-6 rounded-xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7941D]">
                    <svg
                      className="h-5 w-5 text-white"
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
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Horaire</div>
                    <div className="font-semibold text-brand-navy">
                      Week-end
                    </div>
                  </div>
                </div>
              </div>

              {/* Center decorative circle */}
              <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-12 md:h-16 bg-gradient-to-t from-white to-transparent"
        style={{
          clipPath:
            "polygon(0 100%, 100% 100%, 100% 40%, 95% 60%, 90% 45%, 85% 55%, 80% 50%, 75% 58%, 70% 48%, 65% 55%, 60% 52%, 55% 60%, 50% 45%, 45% 55%, 40% 50%, 35% 58%, 30% 48%, 25% 55%, 20% 52%, 15% 60%, 10% 45%, 5% 60%, 0 40%)",
        }}
      />
    </section>
  );
}
