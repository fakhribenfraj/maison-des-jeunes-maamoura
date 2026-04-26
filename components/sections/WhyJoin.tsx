import { benefits } from "@/lib/data/why-join";
import { Card, CardContent } from "@/components/ui/card";
import * as LucideIcons from "lucide-react";

const iconMap: Record<string, keyof typeof LucideIcons> = {
  Coins: "Coins",
  Calendar: "Calendar",
  Building2: "Building2",
  Sparkles: "Sparkles",
};

export function WhyJoin() {
  return (
    <section className="bg-muted/30 py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-10 md:mb-12 lg:mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D2E4E]">
            Pourquoi nous rejoindre ?
          </h2>
          <p
            lang="ar"
            dir="rtl"
            className="mt-3 text-lg text-muted-foreground"
          >
            لماذا الانضمام الينا؟
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const IconComponent =
              LucideIcons[iconMap[benefit.icon] as keyof typeof LucideIcons] as React.ComponentType<{
                className?: string;
              }>;

            return (
              <Card
                key={benefit.id}
                className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                    {/* Icon */}
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${benefit.color}15` }}
                    >
                      {IconComponent && (
                        <span style={{ color: benefit.color }}>
                          <IconComponent className="h-6 w-6" />
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-[#0D2E4E] text-lg">
                        {benefit.title}
                      </h3>
                      <span
                        lang="ar"
                        dir="rtl"
                        className="block text-sm font-medium text-[#1E90D4]"
                      >
                        {benefit.titleAr}
                      </span>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
