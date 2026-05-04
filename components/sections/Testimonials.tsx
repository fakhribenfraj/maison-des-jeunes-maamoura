"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export interface Testimonial {
  id: string;
  quote: string;
  quoteAr: string;
  author: string;
  role: string;
  roleAr: string;
  avatarColor: string;
}

const testimonials: Testimonial[] = [
  {
    id: "youth-1",
    quote:
      "Le club de robotique m'a appris a penser comme un vraie ingenieur. J'ai deja participe a 2 competitions nationales !",
    quoteAr:
      "نادي الروبوتات علمني انفكر كمهندس حقيقي. شاركت بالفعل في مسابقتين وطنيتين!",
    author: "Ahmed",
    role: "Membre du club Robotique",
    roleAr: "عضو في نادي الروبوتات",
    avatarColor: "bg-[#1E90D4]",
  },
  {
    id: "youth-2",
    quote:
      "J'adore les weekends ici. C'est un endroit ou je peux exprimer ma creativite et rencontrer des amis.",
    quoteAr:
      "احب weekends هنا. 这是 一个 可以 表达 我 的 创意 并 认识 朋友 的 地方.",
    author: "Sarra",
    role: "Membre du club Beaux-Arts",
    roleAr: "عضو في نادي الفنون الجميلة",
    avatarColor: "bg-[#8B3FA8]",
  },
  {
    id: "parent-1",
    quote:
      "Enfin un endroit sur pour nos enfants avec de vraies activites constructives. Mon fils s'est epanoui ici.",
    quoteAr: "اخيرا مكان امن لاطفالنا مع انشطة بناء حقيقية. ابني ازدهر هنا.",
    author: "Mohamed (pere de Youssef)",
    role: "Parent",
    roleAr: "ولي امر",
    avatarColor: "bg-[#4CB848]",
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="h-full transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-6 space-y-4">
        {/* Quote Icon */}
        <div className="text-[#1E90D4]/30">
          <Quote className="h-8 w-8" />
        </div>

        {/* Quote Text */}
        <blockquote className="text-base leading-relaxed text-muted-foreground">
          {testimonial.quote}
        </blockquote>
        <blockquote
          lang="ar"
          dir="rtl"
          className="text-sm text-muted-foreground/80"
        >
          {testimonial.quoteAr}
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-3 pt-2">
          {/* Avatar Placeholder */}
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${testimonial.avatarColor} text-white font-bold`}
          >
            {testimonial.author.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-brand-navy">
              {testimonial.author}
            </p>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Testimonials() {
  return (
    <section className="bg-muted/30 py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-10 md:mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
            Temoignages
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Ce que disent nos membres et leurs parents
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="mt-1 text-base text-muted-foreground"
          >
            ما يقوله اعضائنا واولياء امورهم
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
