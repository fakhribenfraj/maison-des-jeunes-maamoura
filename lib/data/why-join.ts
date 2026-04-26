export interface Benefit {
  id: string;
  icon: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  color: string;
}

export const benefits: Benefit[] = [
  {
    id: "accessible",
    icon: "Coins",
    title: "Accessible a tous",
    titleAr: "مفتوح للجميع",
    description:
      "Tarifs abordables avec plusieurs clubs gratuits. Aucune discrimination, ouvert a tous les jeunes de la region.",
    descriptionAr:
      "اسعار معقولة مع عدة اندية مجانية. مفتوح لجميع شباب المنطقة.",
    color: "#4CB848",
  },
  {
    id: "horaires",
    icon: "Calendar",
    title: "Horaires adaptes",
    titleAr: "أوقات مناسبة",
    description:
      "Activites principalement le week-end (vendredi, samedi, dimanche) pour faciliter la participation des jeunes.",
    descriptionAr:
      "الأنشطة رئيسياً في نهاية الأسبوع (الجمعة والسبت والأحد) لتسهيل مشاركة الشباب.",
    color: "#F7941D",
  },
  {
    id: "cadre-officiel",
    icon: "Building2",
    title: "Cadre officiel",
    titleAr: "إطار رسمي",
    description:
      "Structure supervisee par le Ministere de la Jeunesse et des Sports. Diplomes et attestations reconnus.",
    descriptionAr:
      "هيكل تحت إشراف وزارة الشباب والرياضة. شهادات معترف بها.",
    color: "#1E90D4",
  },
  {
    id: "diversite",
    icon: "Sparkles",
    title: "Diversite des parcours",
    titleAr: "تنوع المسارات",
    description:
      "10 clubs varies: tech, arts, sports, langues, environnement. Chaque jeune trouve son domaine de predilection.",
    descriptionAr:
      "10 أندية متنوعة: تقنية، فنون، رياضة، لغات، بيئة. كل شاب يجد مجال اهتمامه.",
    color: "#8B3FA8",
  },
];