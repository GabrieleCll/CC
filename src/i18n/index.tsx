import { createContext, useContext } from "react";
import { it, type Dictionary } from "./it";
import { en } from "./en";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";
import { productBases, type Product } from "../products";

export const locales = ["it", "en", "de", "fr", "es"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  it: "Italiano",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};

const dictionaries: Record<Locale, Dictionary> = { it, en, de, fr, es };

const localizedProducts = Object.fromEntries(
  (Object.keys(dictionaries) as Locale[]).map((l) => [
    l,
    productBases.map((b) => ({ ...b, ...dictionaries[l].products[b.id] })),
  ]),
) as Record<Locale, Product[]>;

export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  for (const l of locales) {
    if (l !== "it" && (clean === `/${l}` || clean.startsWith(`/${l}/`))) {
      return { locale: l, path: clean.slice(l.length + 1) || "/" };
    }
  }
  return { locale: "it", path: clean };
}

// Accepts "/", "/estratto-secco", "/#prodotti" and returns the same page in the given locale.
export function localizePath(path: string, locale: Locale) {
  if (locale === "it") return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

export const LocaleContext = createContext<Locale>("it");

export function useI18n() {
  const locale = useContext(LocaleContext);
  return {
    locale,
    t: dictionaries[locale],
    products: localizedProducts[locale],
    href: (path: string) => localizePath(path, locale),
  };
}

/** Renders `**bold**` segments of a dictionary string as <strong>. */
export function rich(text: string, strongClassName?: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={strongClassName}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
