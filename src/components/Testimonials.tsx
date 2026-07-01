import { SITE, ACCENT } from "@/config/site";

export default function Testimonials() {
  const { eyebrow, headline, sub, items } = SITE.testimonials;

  return (
    <section id="reviews" className="bg-slate-900 py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className={`w-8 h-px ${ACCENT.bg}`} />
              <span className={`text-xs font-bold uppercase tracking-[0.25em] ${ACCENT.text}`}>
                {eyebrow}
              </span>
            </div>
            <h2
              className="text-white font-black uppercase leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
            >
              {headline}
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-xs leading-relaxed">{sub}</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>

        {/* Google badge */}
        <div className="mt-10 flex items-center gap-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${ACCENT.text}`} viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-slate-400 text-sm">
            4.9 average · 200+ Google reviews
          </span>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ initials, name, location, stars, quote }: {
  initials: string;
  name: string;
  location: string;
  stars: number;
  quote: string;
}) {
  return (
    <div className="group bg-slate-800/50 border border-white/5 rounded-lg p-7 flex flex-col gap-5 hover:border-white/10 hover:bg-slate-800/80 transition-all duration-300">
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: stars }).map((_, i) => (
          <svg key={i} className={`w-4 h-4 ${ACCENT.text}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-slate-300 text-sm leading-relaxed flex-1">
        "{quote}"
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/6">
        <div className={`w-9 h-9 rounded-full ${ACCENT.bg} flex items-center justify-center text-white text-xs font-black tracking-wide flex-shrink-0`}>
          {initials}
        </div>
        <div>
          <div className="text-white text-sm font-semibold leading-tight">{name}</div>
          <div className="text-slate-500 text-xs mt-0.5">{location} · Google</div>
        </div>
      </div>
    </div>
  );
}
