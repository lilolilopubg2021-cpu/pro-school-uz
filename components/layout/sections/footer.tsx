"use client";
import Link from "next/link";
import { ProSchoolLogo } from "../navbar";
import { useApp } from "@/lib/app-context";
import { UI_COPY } from "@/lib/proschool-data";

export const FooterSection = () => {
  const { lang } = useApp();
  const copy = UI_COPY[lang];

  return (
    <footer className="border-t bg-background pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 sm:gap-6">
        <div>
          <Link href="/" className="inline-block mb-2">
            <ProSchoolLogo size="sm" />
          </Link>
          <p className="text-sm text-muted-foreground">
            {copy.addressShort} &bull; +998 (77) 030-60-30
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="#kurslar" className="hover:text-foreground py-1">{copy.nav.courses}</Link>
          <Link href="#test" className="hover:text-foreground py-1">{copy.nav.test}</Link>
          <Link href="#yondashuv" className="hover:text-foreground py-1">{copy.nav.approach}</Link>
          <a href="https://t.me/proschooluz" target="_blank" rel="noreferrer" className="hover:text-foreground py-1">Telegram</a>
          <a href="https://instagram.com/pro_school_uz" target="_blank" rel="noreferrer" className="hover:text-foreground py-1">Instagram</a>
        </div>
      </div>
    </footer>
  );
};