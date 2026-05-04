"use client";

import {
  weeklySchedule,
  isClubOpen,
  getCurrentDayName,
  getCurrentTimeString,
} from "@/lib/data/opening-hours";
import { Clock, MapPin, Phone, Calendar } from "lucide-react";
import { useEffect, useState } from "react";

export function OpeningHours() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    setIsOpen(isClubOpen());
    setCurrentTime(getCurrentTimeString());

    const interval = setInterval(() => {
      setIsOpen(isClubOpen());
      setCurrentTime(getCurrentTimeString());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const currentDay = getCurrentDayName();

  return (
    <section className="bg-brand-navy py-12 md:py-16 lg:py-20 text-white">
      <div className="site-container">
        {/* Header */}
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Nos horaires</h2>
          <p lang="ar" dir="rtl" className="mt-2 text-lg text-white/70">
            اوقات العمل
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Status Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="h-6 w-6" />
              <span className="text-xl font-semibold">État actuel</span>
            </div>

            {/* Current Day & Time */}
            <div className="flex items-center justify-center gap-2 mb-6 text-white/80">
              <Calendar className="h-5 w-5" />
              <span className="text-lg">
                {currentDay}, {currentTime}
              </span>
            </div>

            <div className="text-center">
              <div
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-lg font-semibold ${
                  isOpen
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    isOpen ? "bg-green-400 animate-pulse" : "bg-red-400"
                  }`}
                />
                {isOpen ? "Ouvert" : "Fermé"}
              </div>
              <p className="mt-4 text-white/60 text-sm">
                {isOpen
                  ? "Venez nous rendre visite !"
                  : "Nous vous attendons bientôt"}
              </p>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-white/80">
                <MapPin className="h-5 w-5 shrink-0" />
                <span>Maamoura, Tunisia</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+216 00 000 000</span>
              </div>
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="bg-white/5 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-semibold mb-6 text-center">
              Horaires hebdomadaire
            </h3>

            <div className="space-y-3">
              {weeklySchedule.map((day) => (
                <div
                  key={day.day}
                  className={`flex items-center justify-between p-3 rounded-xl ${
                    day.isOpen ? "bg-white/5" : "bg-white/5 opacity-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{day.day}</span>
                    <span
                      lang="ar"
                      dir="rtl"
                      className="text-white/60 text-sm hidden sm:inline"
                    >
                      {day.dayAr}
                    </span>
                  </div>
                  <div className="text-right">
                    {day.isOpen ? (
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-green-400 text-sm font-medium">
                          {day.morningHours}
                        </span>
                        {day.eveningHours && (
                          <span className="text-green-400 text-sm font-medium">
                            {day.eveningHours}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-red-400 font-medium">Fermé</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
