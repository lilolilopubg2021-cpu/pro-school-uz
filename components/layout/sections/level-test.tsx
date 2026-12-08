"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { QUIZZES, UI_COPY } from "@/lib/proschool-data";

export const LevelTestSection = () => {
  const { lang, setSelectedCourseId, setQuizSummary } = useApp();
  const copy = UI_COPY[lang];

  const [subject, setSubject] = useState<"english" | "math">("english");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const questions = QUIZZES[subject][lang];
  const currentQ = questions[step];
  const isAnswered = pickedOpt !== null;
  const isCorrect = pickedOpt !== null && pickedOpt === currentQ.correct;

  const switchSubject = (next: "english" | "math") => {
    setSubject(next);
    setStep(0);
    setAnswers([]);
    setPickedOpt(null);
    setFinished(false);
  };

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setPickedOpt(optIdx);
  };

  const handleNext = () => {
    if (pickedOpt === null) return;
    const updated = [...answers, pickedOpt];
    setAnswers(updated);
    setPickedOpt(null);
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setPickedOpt(null);
    setFinished(false);
  };

  const score = answers.reduce(
    (acc, ans, idx) => (ans === questions[idx]?.correct ? acc + 1 : acc),
    0
  );

  const getLevelLabel = () => {
    if (lang === "ru") {
      if (score <= 2) return "Начальный уровень";
      if (score <= 4) return "Средний уровень";
      return "Уверенный уровень";
    }
    if (score <= 2) return "Boshlang'ich daraja";
    if (score <= 4) return "O'rta daraja";
    return "Yuqori daraja";
  };

  const attachResultAndScroll = () => {
    const subjLabel =
      subject === "english"
        ? lang === "ru"
          ? "Английский"
          : "Ingliz tili"
        : lang === "ru"
        ? "Математика"
        : "Matematika";
    setSelectedCourseId(subject);
    setQuizSummary(`${subjLabel}: ${score}/5 (${getLevelLabel()})`);
    const el = document.getElementById("aloqa");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="test" className="py-10 sm:py-16 lg:py-20 bg-secondary/50 border-y">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <div className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400 mb-1.5">
            {copy.testLabel}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">{copy.testHeading}</h2>
          <p className="text-muted-foreground text-sm sm:text-base mt-1.5 max-w-2xl">{copy.testSub}</p>
        </div>

        <div className="rounded-2xl border bg-card p-4 sm:p-8 shadow-sm space-y-5 sm:space-y-6">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            <Button
              type="button"
              variant={subject === "english" ? "default" : "outline"}
              className="h-auto min-h-[44px] py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm whitespace-normal text-center leading-tight"
              onClick={() => switchSubject("english")}
            >
              {copy.testSwitchEng}
            </Button>
            <Button
              type="button"
              variant={subject === "math" ? "default" : "outline"}
              className="h-auto min-h-[44px] py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm whitespace-normal text-center leading-tight"
              onClick={() => switchSubject("math")}
            >
              {copy.testSwitchMath}
            </Button>
          </div>

          {!finished ? (
            <div className="space-y-4 sm:space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>
                  {lang === "ru" ? `Вопрос ${step + 1} из ${questions.length}` : `Savol ${step + 1} / ${questions.length}`}
                </span>
                <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-base sm:text-xl font-bold pt-1 animate-quiz-pop" key={`${subject}-${step}`}>
                {currentQ.q}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {currentQ.options.map((opt, idx) => {
                  let btnStyle = "bg-background hover:border-primary text-foreground";
                  let animClass = "";

                  if (isAnswered) {
                    if (idx === currentQ.correct) {
                      btnStyle = "bg-emerald-600 text-white border-emerald-600";
                      animClass = "animate-quiz-pop";
                    } else if (idx === pickedOpt) {
                      btnStyle = "bg-destructive text-white border-destructive";
                      animClass = "animate-quiz-shake";
                    } else {
                      btnStyle = "bg-muted text-muted-foreground opacity-60";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`min-h-[48px] h-auto py-2.5 px-4 rounded-xl border text-sm sm:text-base font-semibold flex items-center justify-between gap-2 text-left transition-all ${btnStyle} ${animClass}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && idx === currentQ.correct && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      {isAnswered && idx === pickedOpt && idx !== currentQ.correct && <X className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3.5 sm:p-4 rounded-xl border text-sm space-y-3 animate-quiz-pop ${
                    isCorrect
                      ? "bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-100"
                      : "bg-red-50 border-red-300 text-red-950 dark:bg-red-950/40 dark:border-red-800 dark:text-red-100"
                  }`}
                >
                  <div className="font-bold flex items-center gap-2">
                    {isCorrect ? <Check className="w-4 h-4 shrink-0" aria-hidden="true" /> : <X className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    <span>
                      {isCorrect
                        ? lang === "ru"
                          ? "Правильно!"
                          : "To'g'ri javob!"
                        : lang === "ru"
                        ? "Неверно"
                        : "Xato javob"}
                    </span>
                  </div>
                  <p className="leading-relaxed opacity-90">{currentQ.explain}</p>
                  <Button type="button" onClick={handleNext} className="h-10 px-5 rounded-lg font-semibold">
                    {step + 1 < questions.length ? copy.testNext : copy.testFinish}
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 animate-quiz-pop">
              <div className="p-4 sm:p-5 rounded-xl bg-secondary border">
                <div className="text-sm text-muted-foreground">
                  {lang === "ru" ? "Ваш результат:" : "Sizning natijangiz:"}
                </div>
                <div className="text-xl sm:text-3xl font-extrabold mt-1">
                  {score} / {questions.length} ({getLevelLabel()})
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <Button type="button" className="h-11 px-6 rounded-lg font-semibold" onClick={attachResultAndScroll}>
                  {copy.testAttach}
                </Button>
                <Button type="button" variant="outline" className="h-11 px-5 rounded-lg" onClick={resetQuiz}>
                  {copy.testRetry}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};