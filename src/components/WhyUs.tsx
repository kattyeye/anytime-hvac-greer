import { SITE, ACCENT } from "@/config/site";

export default function WhyUs() {
  const { eyebrow, headline, body, reasons, yearsLabel } = SITE.whyUs;

  return (
    <section id="about" className="bg-slate-950 py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: text */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className={`w-8 h-px ${ACCENT.bg}`} />
              <span className={`text-xs font-bold uppercase tracking-[0.25em] ${ACCENT.text}`}>
                {eyebrow}
              </span>
            </div>

            <h2
              className="text-white font-black uppercase leading-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", letterSpacing: "-0.02em" }}
            >
              {headline.split("\n").map((line, i) => (
                <span key={i}>{line}{i < headline.split("\n").length - 1 && <br />}</span>
              ))}
            </h2>

            <p className="text-slate-400 text-base leading-relaxed mb-10 max-w-md">{body}</p>

            {/* Reasons */}
            <div className="space-y-6">
              {reasons.map((r, i) => (
                <div key={i} className="flex gap-5">
                  <div className={`flex-shrink-0 w-11 h-11 rounded-lg ${ACCENT.bgLight} ${ACCENT.border} border flex items-center justify-center text-xl`}>
                    {r.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-black uppercase tracking-wider text-sm mb-1">
                      {r.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{r.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image + floating badge */}
          <div className="relative hidden lg:block">
            {/* Decorative bracket lines */}
            <div className={`absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 ${ACCENT.bg.replace("bg-","border-")} opacity-40`} />
            <div className={`absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 ${ACCENT.bg.replace("bg-","border-")} opacity-40`} />

            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="HVAC technician"
                className="w-full h-full object-cover grayscale contrast-110"
              />
              {/* Colour tint */}
              <div className={`absolute inset-0 ${ACCENT.bg} mix-blend-multiply opacity-10`} />
            </div>

            {/* Floating years badge */}
            <div className={`absolute -bottom-6 -left-6 ${ACCENT.bg} text-white rounded-lg p-5 text-center shadow-xl shadow-blue-900/40`}>
              <span className="block text-5xl font-black leading-none tracking-tight">
                {SITE.established
                  ? String(new Date().getFullYear() - parseInt(SITE.established))
                  : "18"}
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] mt-1.5 opacity-90 leading-tight whitespace-pre-line">
                {yearsLabel}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
