"use client";
import { useApp } from "@/lib/app-context";
import { UI_COPY } from "@/lib/proschool-data";

export const BenefitsSection = () => {
  const { lang } = useApp();
  const copy = UI_COPY[lang];

  return (
    <section id="yondashuv" className="py-10 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-2.5 sm:space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400">
            {copy.approachLabel}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
            {copy.approachHeading}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {copy.approachDesc}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          {copy.pillars.map((p, idx) => (
            <div
              key={p.title}
              className="rounded-xl border bg-card p-4 sm:p-5 flex items-start gap-3.5 sm:block sm:space-y-2.5"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary text-xs font-extrabold shrink-0">
                0{idx + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold leading-snug">{p.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};