import { SITE, ACCENT } from "@/config/site";

export default function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-slate-900/98 backdrop-blur-sm border-t border-white/8 px-4 py-3 flex gap-3 shadow-2xl shadow-black/50">
      <a
        href={SITE.phoneHref}
        className="flex-1 border border-white/20 text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded text-center transition-colors hover:bg-white/5"
      >
        📞 Call Now
      </a>
      <a
        href="#quote"
        className={`flex-1 ${ACCENT.bg} ${ACCENT.bgHover} text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded text-center transition-colors`}
      >
        Free Quote
      </a>
    </div>
  );
}
