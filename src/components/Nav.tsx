import { useState, useEffect } from "react";
import { SITE, ACCENT } from "@/config/site";
import PromoBanner from "@/components/PromoBanner";

export default function Nav() {
  const [scrolled,     setScrolled]     = useState(false);
  const [open,         setOpen]         = useState(false);
  const [showBanner,   setShowBanner]   = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "About",    href: "#about"    },
    { label: "Reviews",  href: "#reviews"  },
    { label: "Contact",  href: "#quote"    },
  ];

  return (
    // Single fixed container — banner + nav stacked together
    <header className="fixed inset-x-0 top-0 z-50">

      {/* Promo banner — lives inside the fixed header so nav always sits below it */}
      {showBanner && (
        <div className="relative">
          <PromoBanner onDismiss={() => setShowBanner(false)} />
        </div>
      )}

      {/* Nav bar */}
      <div className={`transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-md border-b border-white/8 shadow-xl shadow-black/30"
          : "bg-slate-950/80 backdrop-blur-sm"
      }`}>
        <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <span className={`w-7 h-7 rounded ${ACCENT.bg} flex items-center justify-center flex-shrink-0`}>
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2.5}>
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="font-black text-white text-lg tracking-tight uppercase leading-none">
              {SITE.name.split(" ")[0]}{" "}
              <span className={ACCENT.text}>{SITE.name.split(" ").slice(1).join(" ")}</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors tracking-wide"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className={`text-base font-black tracking-wide ${ACCENT.text} font-mono`}
            >
              {SITE.phone}
            </a>
            <a
              href="#quote"
              className={`${ACCENT.bg} ${ACCENT.bgHover} text-white text-sm font-bold uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/30`}
            >
              Free Quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </nav>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"}`}>
          <div className="border-t border-white/8 px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-white font-medium py-1 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.phoneHref}
              className={`${ACCENT.bg} text-white text-center font-bold uppercase tracking-widest py-3 rounded mt-2`}
            >
              📞 {SITE.phone}
            </a>
          </div>
        </div>
      </div>

    </header>
  );
}
