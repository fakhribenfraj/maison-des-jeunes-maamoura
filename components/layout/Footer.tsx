import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="site-container py-10 md:py-12 lg:py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full">
                <Image
                  src="/logo.png"
                  alt="Logo Maison des Jeunes Maamoura"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span
                  lang="ar"
                  className="block text-lg font-semibold"
                  dir="rtl"
                >
                  دار الشباب المعمورة
                </span>
                <span className="block text-sm text-white/70">
                  Maison des Jeunes Maamoura
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Centre de jeunesse supervise par le Ministere de la Jeunesse et
              des Sports. El Maamoura, Nabeul.
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <a
                href="tel:+21696991189"
                className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>96 991 189</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>El Maamoura, Nabeul, Tunisie</span>
              </div>
            </div>
          </div>

          {/* Social Column */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Suivez-nous</h3>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/mj.maamoura"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/mj.maamoura"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
            <p className="text-sm text-white/60">@mj.maamoura</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 md:mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 md:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Maison des Jeunes Maamoura. Tous
            droits reserves.
          </p>
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Building2 className="h-4 w-4" />
            <span className="text-center md:text-left">
              Sous tutelle du Ministere de la Jeunesse et des Sports
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
