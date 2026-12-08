"use client";
import { Menu, Phone } from "lucide-react";
import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { ToggleTheme } from "./toogle-theme";
import { useApp } from "@/lib/app-context";
import { UI_COPY } from "@/lib/proschool-data";

export const ProSchoolLogo = ({ size = "md" }: { size?: "sm" | "md" }) => {
  const iconSize = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const textSize = size === "sm" ? "text-base" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg viewBox="0 0 40 40" className={`${iconSize} shrink-0`} fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#D83B54" />
        <path
          d="M20 7.4L10.4 11.2V19.6C10.4 25.6 14.5 30.6 20 32.6C25.5 30.6 29.6 25.6 29.6 19.6V11.2L20 7.4Z"
          fill="#FFFFFF"
        />
        <path
          d="M15.8 13.7H21.2C23.8 13.7 25.4 15.2 25.4 17.5C25.4 19.8 23.8 21.3 21.2 21.3H18.5V26.2H15.8V13.7ZM18.5 16V19H20.8C22 19 22.7 18.4 22.7 17.5C22.7 16.6 22 16 20.8 16H18.5Z"
          fill="#D83B54"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-extrabold tracking-tight ${textSize}`}>Pro School</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
          Dvorets
        </span>
      </span>
    </span>
  );
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { lang, setLang } = useApp();
  const copy = UI_COPY[lang];

  const navItems = [
    { href: "#kurslar", label: copy.nav.courses },
    { href: "#test", label: copy.nav.test },
    { href: "#yondashuv", label: copy.nav.approach },
    { href: "#aloqa", label: copy.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2.5">
          <Link href="/" className="shrink-0" aria-label="Pro School bosh sahifa">
            <span className="sm:hidden">
              <ProSchoolLogo size="sm" />
            </span>
            <span className="hidden sm:inline-flex">
              <ProSchoolLogo size="md" />
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Asosiy menyu">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <div className="inline-flex rounded-lg border bg-muted p-0.5" role="group" aria-label="Til tanlash">
              <button
                type="button"
                onClick={() => setLang("uz")}
                aria-pressed={lang === "uz"}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                  lang === "uz" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                O&apos;Z
              </button>
              <button
                type="button"
                onClick={() => setLang("ru")}
                aria-pressed={lang === "ru"}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors ${
                  lang === "ru" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                RU
              </button>
            </div>
            <ToggleTheme />
            <Button asChild className="h-10 px-5 rounded-lg font-semibold">
              <Link href="#aloqa">{copy.ctaEnroll}</Link>
            </Button>
          </div>

          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === "uz" ? "ru" : "uz")}
              className="h-10 px-3 rounded-lg border text-xs font-bold bg-background hover:border-primary transition-colors"
              aria-label="Tilni almashtirish"
            >
              {lang === "uz" ? "RU" : "O'Z"}
            </button>
            <ToggleTheme />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="w-10 h-10 rounded-lg bg-background" aria-label="Menyuni ochish">
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[290px] flex flex-col justify-between">
                <div>
                  <SheetHeader className="mb-6 text-left">
                    <SheetTitle>
                      <ProSchoolLogo size="sm" />
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-1.5">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center h-11 px-3 rounded-lg text-base font-medium hover:bg-muted transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Button asChild className="mt-4 h-11 rounded-lg font-semibold" onClick={() => setIsOpen(false)}>
                      <Link href="#aloqa">{copy.ctaEnroll}</Link>
                    </Button>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground border-t pt-4 space-y-1">
                  <div>{copy.addressShort}</div>
                  <a href="tel:+998770306030" className="font-bold text-foreground block pt-1">
                    +998 (77) 030-60-30
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t bg-background/95 backdrop-blur-sm px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <Button asChild variant="outline" className="w-full h-11 rounded-lg font-semibold bg-background">
          <a href="tel:+998770306030">
            <Phone className="w-4 h-4 mr-2 text-primary shrink-0" aria-hidden="true" />
            {copy.ctaCall}
          </a>
        </Button>
        <Button asChild className="w-full h-11 rounded-lg font-semibold">
          <Link href="#aloqa">{copy.ctaEnroll}</Link>
        </Button>
      </div>
    </>
  );
};