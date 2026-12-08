"use client";
import { useApp } from "@/lib/app-context";
import { UI_COPY } from "@/lib/proschool-data";

export const BenefitsSection = () => {
  const { lang } = useApp();
  const copy = UI_COPY[lang];

  return (
    <section id="yondashuv" className="py-14 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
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

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {copy.pillars.map((p) => (
            <div key={p.title} className="rounded-xl border bg-card p-5 space-y-2">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};