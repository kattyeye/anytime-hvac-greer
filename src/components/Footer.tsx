import { SITE, ACCENT } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className={`w-7 h-7 rounded ${ACCENT.bg} flex items-center justify-center`}>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="font-black text-white text-lg tracking-tight uppercase">
                {SITE.name.split(" ")[0]}{" "}
                <span className={ACCENT.text}>{SITE.name.split(" ").slice(1).join(" ")}</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-6">
              {SITE.footer.description}
            </p>
            <a
              href={SITE.phoneHref}
              className={`inline-flex items-center gap-2 ${ACCENT.bg} ${ACCENT.bgHover} text-white font-bold uppercase tracking-widest text-xs px-5 py-2.5 rounded transition-all duration-200`}
            >
              📞 {SITE.phone}
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-5">Services</h4>
            <ul className="space-y-3">
              {SITE.footer.serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className={`text-sm text-slate-400 ${ACCENT.textHover} transition-colors`}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-5">Service Area</h4>
            <ul className="space-y-3">
              {SITE.footer.areaLinks.map((a) => (
                <li key={a}>
                  <span className="text-sm text-slate-400">{a}, SC</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-slate-600 text-xs">
            © {year} {SITE.nameFull}. All rights reserved.
          </span>
          <span className="text-slate-600 text-xs">
            {SITE.license} · {SITE.area}
          </span>
        </div>
      </div>
    </footer>
  );
}
