import { SITE, ACCENT } from "@/config/site";

export default function Services() {
  const { eyebrow, headline, sub, items } = SITE.services;

  return (
    <section id="services" className="bg-slate-900 py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16 max-w-xl">
          <div className="flex items-center gap-3 mb-4">
            <span className={`w-8 h-px ${ACCENT.bg}`} />
            <span className={`text-xs font-bold uppercase tracking-[0.25em] ${ACCENT.text}`}>
              {eyebrow}
            </span>
          </div>
          <h2 className="text-white font-black text-4xl lg:text-5xl uppercase leading-tight tracking-tight mb-4" style={{ letterSpacing: "-0.01em" }}>
            {headline.split("\n").map((line, i) => (
              <span key={i}>{line}{i < headline.split("\n").length - 1 && <br />}</span>
            ))}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">{sub}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-lg overflow-hidden border border-white/5">
          {items.map((item, i) => (
            <ServiceCard key={i} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, body, index }: {
  icon: string;
  title: string;
  body: string;
  index: number;
}) {
  return (
    <div className={`
      group relative bg-slate-900 p-8 cursor-default
      transition-all duration-300
      hover:bg-slate-800/80
    `}>
      {/* Top accent line — reveals on hover */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${ACCENT.bg} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />

      {/* Index number — structural, not decorative (shows which step in the service list) */}
      <span className="absolute top-5 right-6 text-xs font-black text-white/10 font-mono tracking-wider">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Icon */}
      <div className={`w-12 h-12 rounded-lg ${ACCENT.bgLight} ${ACCENT.border} border flex items-center justify-center text-2xl mb-5 transition-transform duration-200 group-hover:scale-110`}>
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-white font-black text-lg uppercase tracking-wide mb-3 leading-snug">
        {title}
      </h3>

      {/* Body */}
      <p className="text-slate-400 text-sm leading-relaxed">{body}</p>

      {/* Learn more arrow */}
      <div className={`mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${ACCENT.text} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
        <span>Learn More</span>
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  );
}
