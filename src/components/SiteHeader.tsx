"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { pick, t, type Lang, type Localized } from "@/lib/i18n";
import { SUBJECTS } from "@/lib/subjects";

export type Crumb = { href: string; label: string | Localized };

export function SiteHeader({ crumbs }: { crumbs?: Crumb[] }) {
  const { lang } = useLang();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-background dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-800 text-sm font-bold text-white dark:bg-brand-200 dark:text-brand-950">
            SW
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-slate-900 dark:text-white">
              StudyWeb
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t("brand.sub", lang)}
            </div>
          </div>
        </Link>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-3 sm:gap-4">
          <nav className="hidden items-center gap-1 text-sm text-slate-600 dark:text-slate-300 md:flex">
            {SUBJECTS.map((s) => (
              <Link
                key={s.slug}
                href={`/subjects/${s.slug}`}
                className="rounded-lg px-3 py-1.5 transition hover:bg-slate-200/80 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {pick(s.short, lang)}
              </Link>
            ))}
          </nav>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      {crumbs && crumbs.length > 0 && (
        <div className="border-t border-slate-200/80 dark:border-white/5">
          <div className="mx-auto max-w-6xl px-6 py-2 text-sm text-slate-600 dark:text-slate-400">
            <Breadcrumbs crumbs={crumbs} lang={lang} />
          </div>
        </div>
      )}
    </header>
  );
}

function Breadcrumbs({ crumbs, lang }: { crumbs: Crumb[]; lang: Lang }) {
  return (
    <ol className="flex flex-wrap items-center gap-1.5">
      <li>
        <Link href="/" className="hover:text-slate-900 dark:hover:text-white">
          {t("nav.home", lang)}
        </Link>
      </li>
      {crumbs.map((c, i) => {
        const text = typeof c.label === "string" ? c.label : pick(c.label, lang);
        return (
          <li key={c.href} className="flex items-center gap-1.5">
            <span className="text-slate-400 dark:text-slate-600">/</span>
            {i === crumbs.length - 1 ? (
              <span className="text-slate-900 dark:text-white">{text}</span>
            ) : (
              <Link href={c.href} className="hover:text-slate-900 dark:hover:text-white">
                {text}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
