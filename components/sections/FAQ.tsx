"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export interface FAQItem {
  id: string;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

const faqItems: FAQItem[] = [
  {
    id: "fees",
    question: "Quels sont les tarifs des clubs ?",
    questionAr: "ما هي رسوم الاندية؟",
    answer:
      "6 clubs sont entierement gratuits (Beaux-Arts, Astronomie, Informatique, Langues, Environnement, Karate). Les autres clubs varient entre 15-20 DT/mois. Des bourses sont disponibles pour les familles necessiteuses.",
    answerAr:
      "6 اندية مجانية بالكامل (فنون جميلة، فلك، اعلامية، لغات، بيئة، كاراتيه). الاندية الاخرى تتراوح بين 15-20 دينار شهريا. تتوفر منح للعائلات المحتاجة.",
  },
  {
    id: "age",
    question: "Quelles sont les limites d'age ?",
    questionAr: "ما هي حدود السن؟",
    answer:
      "Les clubs acceptent les jeunes de 8 ans et plus. Chaque club a sa propre tranche d'age (ex: 8-16 ans pour Beaux-Arts, 15+ pour Astronomie).Contactez-nous pour trouver le club adapte.",
    answerAr:
      "تقبل الاندية الشباب من 8 سنوات وما فوق. كل ناد有其自身的年龄组 (مثلا: 8-16 سنة للفنون الجميلة، 15+ للفلك). اتصل بنا للعثور على النادل المناسب.",
  },
  {
    id: "supervision",
    question: "Comment est assuree la surveillance ?",
    questionAr: "كيف يتم обеспеccion المراقبة؟",
    answer:
      "Tous nos clubs sont encadres par des animateurs diplomes et experimentes. Le ratio est de 1 animateur pour 10 membres. Un adulte est toujours present pendant les activites.",
    answerAr:
      "جميع انديتنا يشرف عليها مؤطرون حاصلون على شهادات ومتخصصون. النسبة هي 1 مؤطر لكل 10 اعضاء. يوجد всегда شخص بالغ durante الانشطة.",
  },
  {
    id: "schedule",
    question: "Que se passe-t-il en cas de changement d'horaire ?",
    questionAr: "ماذا يحدث في caso de تغيير الجدول؟",
    answer:
      "Tout changement d'horaire est communique au moins 48h a l'avance par SMS et via notre page Facebook. Vous pouvez aussi nous appeler pour toute question.",
    answerAr:
      "أي تغيير في الجدول يتمnotification قبل 48 ساعة على الأقل عبر الرسائل النصية وصفحتنا على فيسبوك. يمكنك also الاتصال بنا لأي سؤال.",
  },
  {
    id: "register",
    question: "Comment s'inscrire a un club ?",
    questionAr: "كيف التسجيل في ناد؟",
    answer:
      "Venez nous rencontrer pendant nos heures d'ouverture ou appelez le +216 00 000 000. Vous pouvez aussi passer nous voir sans rendez-vous. La premiere seance est gratuite !",
    answerAr:
      "تعال встретитьنا خلال ساعات العمل أو اتصل على +216 000 000. يمكنك также القدوم إلينا بدون موعد. الجلسة الأولى مجانية!",
  },
  {
    id: "trial",
    question: "Puis-je essai er un club avant de m'engager ?",
    questionAr: "هل يمكنني تجربة ناد قبل الالتزام؟",
    answer:
      "Absolument ! La premiere seance est offerte pour tous les clubs.Venez avec votre enfant et decouvrez si ca lui plait avant de vous'inscrire.",
    answerAr:
      "بالتأكيد! الجلسة الأولى مجانية لجميع الأندية. تعال معاك'enfant واكتشف whether ينال اعجابه avant التسجيل.",
  },
];

export function FAQ() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="site-container">
        {/* Header */}
        <div className="mb-10 md:mb-12 text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="h-6 w-6 text-[#1E90D4]" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
              Questions frequentes
            </h2>
          </div>
          <p className="mt-3 text-lg text-muted-foreground">
            Tout ce que vous devez savoir avant de'inscrire votre enfant
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="mt-1 text-base text-muted-foreground"
          >
            كل ما تحتاج لمعرفته قبل تسجيل طفلك
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-xl border border-gray-200 px-4 data-[state=open]:shadow-lg"
              >
                <AccordionTrigger className="text-right text-brand-navy hover:no-underline hover:text-[#1E90D4]">
                  <span className="flex items-center gap-2 text-right">
                    {item.question}
                    <span
                      lang="ar"
                      dir="rtl"
                      className="text-xs text-muted-foreground ml-2"
                    >
                      ({item.questionAr})
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p>{item.answer}</p>
                  <p lang="ar" dir="rtl" className="mt-2 text-sm opacity-80">
                    {item.answerAr}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact for More Questions */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground">
            Vous avez une autre question ?{" "}
            <a
              href="/contact"
              className="text-[#1E90D4] hover:underline font-medium"
            >
              Contactez-nous
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
