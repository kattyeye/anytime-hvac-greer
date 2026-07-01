import { SITE, ACCENT } from "@/config/site";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">

      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover object-center opacity-20"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/88 to-blue-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Angled accent bar — signature element */}
      <div
        className={`absolute right-0 top-0 bottom-0 w-1/3 ${ACCENT.bg} opacity-[0.04] z-0`}
        style={{ clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 pb-32">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className={`w-8 h-px ${ACCENT.bg}`} />
            <span className={`text-xs font-bold uppercase tracking-[0.25em] ${ACCENT.text}`}>
              {SITE.hero.eyebrow}
            </span>
          </div>

          {/* Headline — industrial condensed */}
          <h1 className="font-black text-white uppercase leading-[0.9] mb-6" style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)", letterSpacing: "-0.02em" }}>
            {SITE.hero.headline1}
            <br />
            <span className={ACCENT.text}>{SITE.hero.headline2}</span>
          </h1>

          {/* Sub */}
          <p className="text-slate-400 text-lg leading-relaxed max-w-lg mb-10">
            {SITE.hero.sub}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a
              href="#quote"
              className={`${ACCENT.bg} ${ACCENT.bgHover} text-white font-bold uppercase tracking-widest text-sm px-8 py-4 rounded transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/40`}
            >
              {SITE.hero.cta1}
            </a>
            <a
              href={SITE.phoneHref}
              className="border border-white/20 hover:border-white/40 text-white font-bold uppercase tracking-widest text-sm px-8 py-4 rounded transition-all duration-200 hover:bg-white/5"
            >
              📞 {SITE.hero.cta2}
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-10 gap-y-6 border-t border-white/10 pt-10">
            {SITE.stats.map((s) => (
              <div key={s.label}>
                <div className={`text-3xl font-black ${ACCENT.text} leading-none tracking-tight`}>
                  {s.num}
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-[0.12em] mt-1.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom angled cutout */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-slate-950 z-10"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
}
