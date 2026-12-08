"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, ChevronDown } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { COURSES, UI_COPY } from "@/lib/proschool-data";

type CatFilter = "all" | "lang" | "stem" | "kids";

export const ServicesSection = () => {
  const [activeCat, setActiveCat] = useState<CatFilter>("all");
  const [focusedId, setFocusedId] = useState<string>("english");
  const [mobileOpenId, setMobileOpenId] = useState<string>("english");
  const { lang, setSelectedCourseId } = useApp();
  const copy = UI_COPY[lang];

  const visibleCourses =
    activeCat === "all" ? COURSES : COURSES.filter((c) => c.category === activeCat);

  const activeCourse =
    visibleCourses.find((c) => c.id === focusedId) || visibleCourses[0] || COURSES[0];

  const handleEnroll = (id: string) => {
    setSelectedCourseId(id);
    const el = document.getElementById("aloqa");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const catList: { key: CatFilter; label: string }[] = [
    { key: "all", label: copy.cats.all },
    { key: "lang", label: copy.cats.lang },
    { key: "stem", label: copy.cats.stem },
    { key: "kids", label: copy.cats.kids },
  ];

  const mobileSub =
    lang === "ru"
      ? "Нажмите на курс — программа и формат откроются сразу здесь."
      : "Kurs ustiga bosing — dastur va kimlar uchunligi shu yerda ochiladi.";

  return (
    <section id="kurslar" className="py-10 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="max-w-xl">
            <div className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400 mb-1.5">
              {copy.coursesLabel}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {copy.coursesHeading}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mt-1.5 lg:hidden">
              {mobileSub}
            </p>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 hidden lg:block">
              {copy.coursesSub}
            </p>
          </div>

          <div
            className="grid grid-cols-4 gap-1.5 sm:flex sm:gap-2 w-full md:w-auto"
            role="tablist"
            aria-label="Kurs kategoriyalari"
          >
            {catList.map((cat) => (
              <Button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCat === cat.key}
                variant={activeCat === cat.key ? "default" : "outline"}
                className="rounded-lg px-2 sm:px-4 h-10 sm:h-11 text-xs sm:text-sm font-semibold"
                onClick={() => {
                  setActiveCat(cat.key);
                  const first = cat.key === "all" ? COURSES[0] : COURSES.find((c) => c.category === cat.key);
                  if (first) {
                    setFocusedId(first.id);
                    setMobileOpenId(first.id);
                  }
                }}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Mobil: Inline Accordion (bosilgan kurs o'z joyida ochiladi) */}
        <div className="lg:hidden space-y-2.5">
          {visibleCourses.map((course) => {
            const isOpen = mobileOpenId === course.id;
            return (
              <div
                key={course.id}
                className={`rounded-2xl border bg-card transition-all overflow-hidden ${
                  isOpen ? "border-primary ring-2 ring-primary/15 shadow-sm" : "border-border"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    if (isOpen) {
                      setMobileOpenId("");
                    } else {
                      setMobileOpenId(course.id);
                      setFocusedId(course.id);
                    }
                  }}
                  className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-secondary text-secondary-foreground">
                        {course.tag[lang]}
                      </span>
                      <span className="text-[11px] text-muted-foreground truncate">
                        {course.audience[lang]}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-foreground">{course.title[lang]}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-3.5 sm:px-4 pb-4 pt-3 border-t bg-secondary/20 space-y-3.5 animate-quiz-pop">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {course.description[lang]}
                    </p>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {copy.topicsLabel}
                      </div>
                      <ul className="space-y-1.5">
                        {course.topics[lang].map((topic) => (
                          <li key={topic} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      type="button"
                      className="w-full h-11 rounded-xl font-bold text-sm"
                      onClick={() => handleEnroll(course.id)}
                    >
                      {copy.selectCourseBtn}
                      <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop: 2 ustunli interaktiv tanlovchi */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 gap-3">
            {visibleCourses.map((course) => {
              const isSelected = activeCourse.id === course.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFocusedId(course.id)}
                  className={`text-left rounded-2xl border p-5 transition-all min-h-[104px] flex flex-col justify-between ${
                    isSelected
                      ? "bg-card border-primary ring-2 ring-primary/20 shadow-md"
                      : "bg-card/70 hover:bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground">
                      {course.tag[lang]}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        isSelected ? "bg-primary" : "bg-border"
                      }`}
                    />
                  </div>
                  <div className="pt-3">
                    <h3 className="text-lg font-bold text-foreground">{course.title[lang]}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{course.audience[lang]}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border bg-card p-7 shadow-sm space-y-5 animate-quiz-pop"
            key={activeCourse.id}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400">
                {activeCourse.tag[lang]}
              </span>
              <span className="text-xs font-medium text-muted-foreground">O&apos;zbek / Rus</span>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold">{activeCourse.title[lang]}</h3>
              <p className="text-base text-muted-foreground mt-2 leading-relaxed">
                {activeCourse.description[lang]}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-secondary/60 border text-sm">
              <span className="text-muted-foreground">{copy.audienceLabel} </span>
              <strong className="text-foreground">{activeCourse.audience[lang]}</strong>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {copy.topicsLabel}
              </div>
              <ul className="space-y-2">
                {activeCourse.topics[lang].map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              type="button"
              size="lg"
              className="w-full h-12 rounded-xl font-bold text-base"
              onClick={() => handleEnroll(activeCourse.id)}
            >
              {copy.selectCourseBtn}
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};