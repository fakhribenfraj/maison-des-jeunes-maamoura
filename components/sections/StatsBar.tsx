import { Separator } from "@/components/ui/separator";

const stats = [
  { value: "10", label: "Clubs actifs" },
  { value: "6", label: "Clubs gratuits" },
  { value: "8+", label: "Ans minimum" },
  { value: "15 DT", label: "Tarif min" },
];

export function StatsBar() {
  return (
    <section className="bg-[#1E90D4] py-8 md:py-10 ">
      <div className="container site-container">
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-y-0">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <div className="flex items-center justify-center gap-4 md:gap-6">
                <span className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                  {stat.value}
                </span>
                {index < stats.length - 1 && (
                  <Separator
                    orientation="vertical"
                    className="hidden h-10 bg-white/20 md:block lg:h-12"
                  />
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-white/90 md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
