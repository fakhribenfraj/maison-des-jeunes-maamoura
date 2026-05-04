"use client";

import {
  Image as ImageIcon,
  Users,
  Palette,
  Cpu,
  Dumbbell,
  Music,
  Leaf,
} from "lucide-react";

export interface GalleryImage {
  id: string;
  category: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  titleAr: string;
}

// Placeholder gallery data - representing club activities
// In production, these would be actual photos from the center
const galleryImages: GalleryImage[] = [
  {
    id: "robotique-1",
    category: "robotique",
    color: "bg-[#1E90D4]",
    icon: Cpu,
    title: "Atelier Robotique",
    titleAr: "ورشة الروبوتات",
  },
  {
    id: "beaux-arts-1",
    category: "beaux-arts",
    color: "bg-[#4CB848]",
    icon: Palette,
    title: "Cours de Dessin",
    titleAr: "دروس الرسم",
  },
  {
    id: "sport-1",
    category: "sport",
    color: "bg-[#E8342A]",
    icon: Dumbbell,
    title: "Aerobic",
    titleAr: "الايروبيك",
  },
  {
    id: "activite-1",
    category: "activite",
    color: "bg-[#8B3FA8]",
    icon: Music,
    title: "Activites Creatives",
    titleAr: "انشطة ابداعية",
  },
  {
    id: "environnement-1",
    category: "environnement",
    color: "bg-[#4CB848]",
    icon: Leaf,
    title: "Sensibilisation Environnement",
    titleAr: "الوعي البيئي",
  },
  {
    id: "rencontre-1",
    category: "rencontre",
    color: "bg-[#F7941D]",
    icon: Users,
    title: "Rencontres",
    titleAr: "لقاءات",
  },
  {
    id: "astronomie-1",
    category: "astronomie",
    color: "bg-[#F7941D]",
    icon: Cpu,
    title: "Observation du Ciel",
    titleAr: "مراقبة السماء",
  },
  {
    id: "langues-1",
    category: "langues",
    color: "bg-[#1ABC9C]",
    icon: Users,
    title: "Cours de Langues",
    titleAr: "دروس اللغات",
  },
  {
    id: "competition-1",
    category: "competition",
    color: "bg-[#E8342A]",
    icon: Trophy,
    title: "Competition",
    titleAr: "مسابقة",
  },
];

function GalleryCard({ image, index }: { image: GalleryImage; index: number }) {
  const IconComponent = image.icon;

  return (
    <div
      className={`group relative overflow-hidden rounded-xl ${image.color} aspect-[4/3] cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]`}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center">
        <IconComponent className="h-16 w-16 text-white/30 group-hover:text-white/50 transition-colors duration-300" />
      </div>

      {/* Activity indicator dots */}
      <div className="absolute bottom-3 left-3 flex gap-1">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full bg-white/40 group-hover:bg-white/60 transition-colors"
          />
        ))}
      </div>

      {/* Capture badge */}
      <div className="absolute top-3 right-3">
        <div className="flex items-center gap-1 rounded-full bg-black/30 px-2 py-1 text-xs text-white/70 backdrop-blur-sm">
          <ImageIcon className="h-3 w-3" />
        </div>
      </div>

      {/* Hover Title */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-black/70 px-4 py-3 text-white backdrop-blur-sm group-hover:translate-y-0 transition-transform duration-300">
        <p className="font-semibold text-sm">{image.title}</p>
        <p lang="ar" dir="rtl" className="text-xs text-white/70">
          {image.titleAr}
        </p>
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-8 md:mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
            Galerie
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Découvrez nos activités en images
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="mt-1 text-base text-muted-foreground"
          >
            اكتشف انشطتنا بالصور
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <GalleryCard key={image.id} image={image} index={index} />
          ))}
        </div>

        {/* View More Indicator */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            +100+ photos dans notre galerie complete
          </p>
        </div>
      </div>
    </section>
  );
}

// Trophy icon for competitions
function Trophy({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16v2m2 2h4M4 11h2m2 0h12m-7 7h2m-2 0h2m2 0h2M11 5h2m2 0h2M11 19h2m2 0h2M7 19h2m2 0h2M7 19h2m2 0h2"
      />
    </svg>
  );
}
