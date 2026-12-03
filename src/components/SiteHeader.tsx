import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Menu, X } from "lucide-react";
import { localeNames, locales, localizePath, splitLocale, useI18n } from "../i18n";

function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const { path } = splitLocale(window.location.pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.nav.language}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1.5 rounded-full border border-cc-brown/20 px-3 py-1.5 text-xs font-bold uppercase text-cc-brown hover:border-cc-green hover:text-cc-green transition-colors"
      >
        <Globe className="h-3.5 w-3.5" />
        {locale}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-cc-brown/10 bg-white py-1 shadow-xl">
          {locales.map((l) => (
            <li key={l}>
              <a
                href={localizePath(path, l) + window.location.hash}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className={[
                  "flex items-center justify-between px-4 py-2 text-sm transition-colors",
                  l === locale ? "font-semibold text-cc-green" : "text-cc-brown hover:bg-cc-cream",
                ].join(" ")}
              >
                {localeNames[l]}
                {l === locale && <Check className="h-4 w-4" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t, href } = useI18n();

  const links = [
    { href: href("/#tecnologia"), label: t.nav.tech },
    { href: href("/#prodotti"), label: t.nav.products },
    { href: href("/#ricerca"), label: t.nav.rd },
    { href: href("/#partner"), label: t.nav.partner },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cc-cream/85 backdrop-blur border-b border-cc-brown/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18 py-3">
        <a href={href("/")} className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="h-9 w-9" />
          <span className="text-xl font-medium tracking-tight text-cc-brown">Coffee Core</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-cc-brown">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-cc-green transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href={href("/#contatti")}
            className="px-5 py-2.5 rounded-full bg-cc-brown text-white hover:bg-cc-espresso transition-colors"
          >
            {t.nav.contactCta}
          </a>
          <LanguageSwitch className="-ml-4" />
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <LanguageSwitch />
          <button
            className="p-2 rounded-lg text-cc-brown hover:bg-cc-brown/10"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-cc-brown/10 bg-cc-cream px-4 py-4 flex flex-col gap-1 text-cc-brown font-medium">
          {[...links, { href: href("/#contatti"), label: t.nav.contacts }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
