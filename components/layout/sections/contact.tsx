"use client";
import { useState } from "react";
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/lib/app-context";
import { COURSES, UI_COPY } from "@/lib/proschool-data";

function formatUzLocalPhone(rawDigits: string): string {
  const d = rawDigits.replace(/\D/g, "").slice(0, 9);
  const p1 = d.slice(0, 2);
  const p2 = d.slice(2, 5);
  const p3 = d.slice(5, 7);
  const p4 = d.slice(7, 9);
  return [p1, p2, p3, p4].filter(Boolean).join("-");
}

export const ContactSection = () => {
  const { lang, selectedCourseId, setSelectedCourseId, quizSummary, setQuizSummary } = useApp();
  const copy = UI_COPY[lang];

  const [fullName, setFullName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [groupLang, setGroupLang] = useState<"uz" | "ru">("uz");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [resultInfo, setResultInfo] = useState<{ delivered: string; formatted: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCourseObj = COURSES.find((c) => c.id === selectedCourseId) || COURSES[0];
  const formattedLocal = formatUzLocalPhone(phoneDigits);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    const clean = raw.startsWith("998") && raw.length > 9 ? raw.slice(3, 12) : raw.slice(0, 9);
    setPhoneDigits(clean);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setResultInfo(null);

    if (fullName.trim().length < 2) {
      setErrorMsg(lang === "ru" ? "Введите имя." : "Iltimos, ismni kiriting.");
      return;
    }
    if (phoneDigits.length !== 9) {
      setErrorMsg(
        lang === "ru"
          ? "Введите 9 цифр номера после +998 (например: 95-105-77-84)."
          : "Telefon raqamining 9 ta raqamini kiriting (masalan: 95-105-77-84)."
      );
      return;
    }

    const fullPhone = `+998 ${formattedLocal}`;

    setLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: fullPhone,
          course: selectedCourseObj.title[lang],
          groupLang: groupLang === "uz" ? copy.langUz : copy.langRu,
          quizResult: quizSummary,
          note: note.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || (lang === "ru" ? "Произошла ошибка." : "Xatolik yuz berdi."));
      } else {
        setResultInfo({ delivered: data.delivered, formatted: data.formatted });
        setFullName("");
        setPhoneDigits("");
        setNote("");
        setCopied(false);
      }
    } catch {
      setErrorMsg(lang === "ru" ? "Ошибка сети. Позвоните нам напрямую." : "Tarmoq xatosi. Qo'ng'iroq qilib bog'laning.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!resultInfo) return;
    await navigator.clipboard.writeText(resultInfo.formatted);
    setCopied(true);
  };

  return (
    <section id="aloqa" className="py-10 sm:py-16 lg:py-20 bg-notebook-grid border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:hidden space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400">
            {copy.contactLabel}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{copy.contactHeading}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">{copy.contactSub}</p>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-5 space-y-4">
          <div className="hidden lg:block">
            <div className="text-xs font-bold uppercase tracking-wider text-primary dark:text-rose-400 mb-2">
              {copy.contactLabel}
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold mb-2">{copy.contactHeading}</h2>
            <p className="text-muted-foreground text-base leading-relaxed">{copy.contactSub}</p>
          </div>

          <div className="space-y-3">
            <a
              href="tel:+998770306030"
              className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl border bg-card hover:border-primary transition-colors min-h-[60px]"
            >
              <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs text-muted-foreground">Telefon</div>
                <div className="font-bold text-base">+998 (77) 030-60-30</div>
              </div>
            </a>

            <div className="p-3.5 sm:p-4 rounded-xl border bg-card space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-bold text-sm sm:text-base">{copy.addressShort}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{copy.addressNote}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <Button asChild variant="outline" size="sm" className="h-auto min-h-[40px] py-2 px-2.5 rounded-lg text-xs whitespace-normal text-center">
                  <a href="https://yandex.uz/maps/?text=Toshkent+Qorasuv+4A" target="_blank" rel="noreferrer">
                    {copy.mapYandex}
                    <ExternalLink className="w-3 h-3 ml-1 shrink-0" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="h-auto min-h-[40px] py-2 px-2.5 rounded-lg text-xs whitespace-normal text-center">
                  <a href="https://maps.google.com/?q=Tashkent+Qorasuv+4A" target="_blank" rel="noreferrer">
                    {copy.mapGoogle}
                    <ExternalLink className="w-3 h-3 ml-1 shrink-0" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button asChild variant="outline" className="h-11 rounded-xl bg-card">
                <a href="https://t.me/proschooluz" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2 text-primary" aria-hidden="true" />
                  Telegram
                </a>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl bg-card">
                <a href="https://instagram.com/pro_school_uz" target="_blank" rel="noreferrer">
                  Instagram
                  <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-60" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 rounded-2xl border bg-card p-4 sm:p-8 shadow-sm">
          <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-5">{copy.formTitle}</h3>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {copy.formCourseLabel}
              </div>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {COURSES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={selectedCourseId === c.id}
                    onClick={() => setSelectedCourseId(c.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors last:col-span-2 sm:last:col-span-1 ${
                      selectedCourseId === c.id
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background hover:border-primary text-foreground"
                    }`}
                  >
                    {c.title[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {copy.formLangLabel}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={groupLang === "uz"}
                  onClick={() => setGroupLang("uz")}
                  className={`min-h-[42px] px-3 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
                    groupLang === "uz"
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-background hover:border-primary text-foreground"
                  }`}
                >
                  {copy.langUz}
                </button>
                <button
                  type="button"
                  aria-pressed={groupLang === "ru"}
                  onClick={() => setGroupLang("ru")}
                  className={`min-h-[42px] px-3 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
                    groupLang === "ru"
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-background hover:border-primary text-foreground"
                  }`}
                >
                  {copy.langRu}
                </button>
              </div>
            </div>

            {quizSummary && (
              <div className="p-3 rounded-lg bg-secondary border flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span>
                  {lang === "ru" ? "Тест:" : "Test natijasi:"} <strong>{quizSummary}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setQuizSummary("")}
                  className="text-xs font-semibold text-primary hover:underline px-2 py-1 shrink-0"
                >
                  {lang === "ru" ? "Убрать" : "O'chirish"}
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label className="text-sm font-medium block mb-1.5" htmlFor="ps-name">
                  {copy.nameLabel}
                </label>
                <Input
                  id="ps-name"
                  autoComplete="name"
                  className="h-11 rounded-lg bg-background"
                  placeholder={copy.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium block mb-1.5" htmlFor="ps-phone">
                  {copy.phoneLabel}
                </label>
                <div className="flex h-11 rounded-lg border border-input bg-background overflow-hidden focus-within:ring-2 focus-within:ring-ring">
                  <span className="inline-flex items-center px-3.5 bg-muted border-r text-sm font-bold text-foreground select-none shrink-0">
                    +998
                  </span>
                  <input
                    id="ps-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="95-105-77-84"
                    value={formattedLocal}
                    onChange={handlePhoneChange}
                    className="w-full px-3 text-sm bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-1.5" htmlFor="ps-note">
                {copy.noteLabel}
              </label>
              <Textarea
                id="ps-note"
                rows={2}
                className="rounded-lg resize-none bg-background"
                placeholder={copy.notePlaceholder}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-sm text-destructive font-semibold">
                {errorMsg}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full h-12 rounded-lg text-base font-bold">
              {loading ? copy.submittingBtn : copy.submitBtn}
            </Button>

            {resultInfo && (
              <div className="p-4 rounded-xl border bg-secondary/50 space-y-3 text-sm">
                <div className="font-bold text-foreground">
                  {resultInfo.delivered === "telegram"
                    ? lang === "ru"
                      ? "Заявка отправлена в Telegram!"
                      : "Arizangiz Telegram botga yuborildi!"
                    : lang === "ru"
                    ? "Заявка сформирована (бот пока не подключен):"
                    : "Arizangiz tayyor (bot kalitlari Vercel ga qo'yilgach avtomat boradi):"}
                </div>
                <pre className="whitespace-pre-wrap text-xs text-muted-foreground font-sans">
                  {resultInfo.formatted}
                </pre>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="outline" className="h-10 rounded-lg" onClick={handleCopy}>
                    {copied ? <Check className="w-4 h-4 mr-1.5" aria-hidden="true" /> : <Copy className="w-4 h-4 mr-1.5" aria-hidden="true" />}
                    {copied
                      ? lang === "ru"
                        ? "Скопировано"
                        : "Nusxalandi"
                      : lang === "ru"
                      ? "Скопировать"
                      : "Nusxalash"}
                  </Button>
                  <Button asChild size="sm" className="h-10 rounded-lg">
                    <a href="tel:+998770306030">{copy.ctaCall}</a>
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};