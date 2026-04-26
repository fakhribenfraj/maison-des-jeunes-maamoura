export type ClubColor =
  | "blue"
  | "green"
  | "orange"
  | "red"
  | "purple"
  | "teal";

export interface Club {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  color: ClubColor;
  schedule: string;
  days: string[];
  ageRange: string;
  fee: number | null;
  targetAudience: string;
  description: string;
  descriptionAr: string;
}

export const clubs: Club[] = [
  {
    id: "robotique",
    name: "Robotique",
    nameAr: "الروبوتيك",
    icon: "Cpu",
    color: "blue",
    schedule: "Dimanche 10h-12h",
    days: ["Dimanche"],
    ageRange: "10+",
    fee: 20,
    targetAudience: "Jeunes dès 10 ans",
    description:
      "Initiation à la robotique et à la programmation. Construction de robots et participation à des competitions.",
    descriptionAr:
      "مقدمة في الروبوتات والبرمجة. بناء الروبوتات والمشاركة في المسابقات.",
  },
  {
    id: "beaux-arts",
    name: "Beaux-Arts",
    nameAr: "فنون جميلة",
    icon: "Palette",
    color: "green",
    schedule: "Vendredi + Samedi 15h-17h",
    days: ["Vendredi", "Samedi"],
    ageRange: "8-16",
    fee: null,
    targetAudience: "Enfants et adolescents 8-16 ans",
    description:
      "Cours de dessin, peinture et arts plastiques. Expression créative et développement artistique.",
    descriptionAr:
      "دروس الرسم والفنون التشكيلية. التعبير الإبداعي والتطوير الفني.",
  },
  {
    id: "astronomie",
    name: "Astronomie",
    nameAr: "الفلك",
    icon: "Telescope",
    color: "orange",
    schedule: "Dimanche 10h-12h",
    days: ["Dimanche"],
    ageRange: "15+",
    fee: null,
    targetAudience: "Jeunes dès 15 ans",
    description:
      "Decouverte de l'univers, observation du ciel et initiation à l'astronomie.",
    descriptionAr:
      "اكتشاف الكون ومراقبة السماء ومقدمة في علم الفلك.",
  },
  {
    id: "informatique",
    name: "Informatique",
    nameAr: "الاعلامية",
    icon: "Laptop",
    color: "blue",
    schedule: "Vendredi 15h-17h",
    days: ["Vendredi"],
    ageRange: "10+",
    fee: null,
    targetAudience: "Jeunes dès 10 ans",
    description:
      "Initiation à l'informatique, bureautique et bases de la programmation.",
    descriptionAr:
      "مقدمة في الاعلامية والبرمجة المكتبية وأساسيات البرمجة.",
  },
  {
    id: "creation-contenu",
    name: "Creation de contenu",
    nameAr: "صناعة المحتوى",
    icon: "Video",
    color: "purple",
    schedule: "Samedi 16h-18h",
    days: ["Samedi"],
    ageRange: "15+",
    fee: 15,
    targetAudience: "Jeunes dès 15 ans",
    description:
      "Creation de contenu digital, montage video,摄影 et medias sociaux.",
    descriptionAr:
      "صناعة المحتوى الرقمي والمونتاج والتصوير ووسائل التواصل الاجتماعي.",
  },
  {
    id: "langues",
    name: "Langues",
    nameAr: "اللغات",
    icon: "Languages",
    color: "teal",
    schedule: "Vendredi 15h-17h",
    days: ["Vendredi"],
    ageRange: "8+",
    fee: null,
    targetAudience: "Tous ages des 8 ans",
    description:
      "Cours de langues etrangeres (Francais, Anglais, Arabe). Conversation et grammaire.",
    descriptionAr:
      "دروس اللغات الاجنبية (الفرنسية والانجليزية والعربية). المحادثة والقواعد.",
  },
  {
    id: "prog-ia",
    name: "Prog & IA",
    nameAr: "البرمجة والذكاء الاصطناعي",
    icon: "Brain",
    color: "blue",
    schedule: "Samedi 14h-16h",
    days: ["Samedi"],
    ageRange: "15+",
    fee: 15,
    targetAudience: "Jeunes dès 15 ans",
    description:
      "Apprentissage de la programmation Python et introduction a l'intelligence artificielle.",
    descriptionAr:
      "تعلم البرمجة بمباython ومقدمة في الذكاء الاصطناعي.",
  },
  {
    id: "aerobic",
    name: "Aerobic",
    nameAr: "الايروبيك",
    icon: "Dumbbell",
    color: "red",
    schedule: "Jeudi + Samedi 18h-19h",
    days: ["Jeudi", "Samedi"],
    ageRange: "18+ femmes",
    fee: 20,
    targetAudience: "Femmes adultes 18+",
    description:
      "Cours d'aerobic et fitness pour les femmes. Activite physique et bien-etre.",
    descriptionAr:
      "دروس الايروبيك واللياقة للنساء. النشاط البدني والصحة.",
  },
  {
    id: "environnement",
    name: "Environnement",
    nameAr: "البيئة",
    icon: "Leaf",
    color: "green",
    schedule: "Dimanche 10h-12h",
    days: ["Dimanche"],
    ageRange: "15+",
    fee: null,
    targetAudience: "Jeunes dès 15 ans",
    description:
      "Sensibilisation a l'environnement, actions de nettoyage et education ecologique.",
    descriptionAr:
      "الوعي البيئي وحملات التنظيف والتربية البيئية.",
  },
  {
    id: "karate",
    name: "Karate",
    nameAr: "الكاراتيه",
    icon: "Trophy",
    color: "red",
    schedule: "Dimanche 12h-14h",
    days: ["Dimanche"],
    ageRange: "Tout age",
    fee: 20,
    targetAudience: "Tous ages",
    description:
      "Initiation et pratique du karate. Discipline, self-defense et condition physique.",
    descriptionAr:
      "ممارسة الكاراتيه. الانضباط والدفاع عن النفس واللياقة البدنية.",
  },
];

export const clubColorMap: Record<ClubColor, string> = {
  blue: "#1E90D4",
  green: "#4CB848",
  orange: "#F7941D",
  red: "#E8342A",
  purple: "#8B3FA8",
  teal: "#1ABC9C",
};

export const getClubColorHex = (color: ClubColor): string => {
  return clubColorMap[color];
};