"use client";
import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/lib/app-context";
import { COURSES, UI_COPY } from "@/lib/proschool-data";

const quickIds = ["english", "math", "pochemuchka", "arabic"];

export const HeroSection = () => {
  const { lang, setSelectedCourseId } = useApp();
  const copy = UI_COPY[lang];

  const quickCourses = COURSES.filter((c) => quickIds.includes(c.id));

  const jumpToCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    const el = document.getElementById("aloqa");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-notebook-grid border-b py-7 sm:py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground bg-card/90 border px-3 py-1.5 rounded-full">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" aria-hidden="true" />
            <span>{copy.addressShort}</span>
          </p>

          <h1 className="text-[clamp(1.85rem,4.4vw,3.4rem)] font-extrabold tracking-tight leading-[1.12] text-foreground">
            {copy.heroTitleBefore}{" "}
            <span className="text-primary dark:text-rose-400">Pro School</span>
            {copy.heroTitleAfter ? ` ${copy.heroTitleAfter}` : ""}
          </h1>

          <p className="text-sm sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            {copy.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
            <Button asChild size="lg" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-7 rounded-lg font-semibold text-sm sm:text-base">
              <Link href="#aloqa">{copy.heroBtnPrimary}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-11 sm:h-12 px-6 sm:px-7 rounded-lg font-semibold text-sm sm:text-base bg-background">
              <Link href="#test">{copy.heroBtnSecondary}</Link>
            </Button>
          </div>

          <div className="pt-3.5 border-t max-w-lg flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
            <div>
              <strong className="font-bold text-foreground">
                {lang === "ru" ? "7 курсов" : "7 ta kurs"}
              </strong>{" "}
              <span className="text-muted-foreground">
                {lang === "ru" ? "языки и науки" : "tillar va fanlar"}
              </span>
            </div>
            <div>
              <strong className="font-bold text-foreground">
                {lang === "ru" ? "Узб & Рус" : "O'zbek & Rus"}
              </strong>{" "}
              <span className="text-muted-foreground">
                {lang === "ru" ? "отдельные группы" : "alohida guruhlar"}
              </span>
            </div>
            <a href="tel:+998770306030" className="font-semibold text-foreground hover:text-primary inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              (77) 030-60-30
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-primary text-primary-foreground p-4 sm:p-7 shadow-lg space-y-3.5 sm:space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">{copy.tracksTitle}</h2>
              <p className="text-primary-foreground/90 text-xs sm:text-sm mt-1">{copy.tracksHint}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {quickCourses.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => jumpToCourse(c.id)}
                  className="text-left bg-black/15 hover:bg-white hover:text-foreground rounded-xl p-3 sm:p-3.5 min-h-[54px] sm:min-h-[58px] transition-colors border border-white/20 flex flex-col justify-between"
                >
                  <div className="text-[11px] sm:text-xs opacity-90 font-medium truncate">{c.tag[lang]}</div>
                  <div className="font-bold text-sm sm:text-base mt-1 leading-snug">{c.title[lang]}</div>
                </button>
              ))}
            </div>

            <div className="pt-2.5 sm:pt-3 border-t border-white/25 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span>{copy.addressNote}</span>
              <a href="https://t.me/proschooluz" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
                @proschooluz
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};