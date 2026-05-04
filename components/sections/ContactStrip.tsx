import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, ArrowRight } from "lucide-react";

export function ContactStrip() {
  return (
    <section className="bg-muted/30 py-10 md:py-12 lg:py-14">
      <div className="site-container">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row lg:gap-8">
          {/* Text Content */}
          <div className="flex flex-col gap-2 text-center md:text-left max-w-xl">
            <h2 className="text-xl md:text-2xl font-bold text-brand-navy">
              Prêt à rejoindre la communauté ?
            </h2>
            <p className="text-base text-brand-navy/80">
              Inscrivez-vous maintenant et commencez votre parcours !
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6 lg:gap-8">
            <div className="flex items-center gap-2 text-sm text-brand-navy/80">
              <Phone className="h-4 w-4 shrink-0 text-[#1E90D4]" />
              <span>96 991 189</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-brand-navy/80">
              <MapPin className="h-4 w-4 shrink-0 text-[#1E90D4]" />
              <span>El Maamoura, Nabeul</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            asChild
            className="rounded-full bg-[#1E90D4] hover:bg-[#1E90D4]/90 shrink-0"
          >
            <Link href="/contact">
              S&apos;inscrire
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
