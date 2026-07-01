import { useForm, ValidationError } from "@formspree/react";
import { SITE, ACCENT } from "@/config/site";

// ─────────────────────────────────────────────────────────────
//  SWAP: Replace with your real Formspree form ID.
//  Steps:
//    1. Go to formspree.io → New Form → name it "Anytime HVAC Quote"
//    2. Copy the 8-char ID from the endpoint URL (e.g. xyzabcde)
//    3. Paste it below
//    4. Add the client's email as the notification recipient in Formspree dashboard
// ─────────────────────────────────────────────────────────────
const FORMSPREE_ID = "xyzabcde"; // ← REPLACE THIS

export default function QuoteForm() {
  const { eyebrow, headline, sub, services } = SITE.form;
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  const inputBase = `
    w-full bg-slate-800 border border-white/10 rounded text-white
    placeholder:text-slate-600 text-sm px-4 py-3
    focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30
    transition-colors duration-200
  `;

  return (
    <section id="quote" className="bg-slate-950 py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: contact info */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-5">
              <span className={`w-8 h-px ${ACCENT.bg}`} />
              <span className={`text-xs font-bold uppercase tracking-[0.25em] ${ACCENT.text}`}>
                {eyebrow}
              </span>
            </div>

            <h2
              className="text-white font-black uppercase leading-tight mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
            >
              {headline.split("\n").map((line, i, arr) => (
                <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
              ))}
            </h2>

            <p className="text-slate-400 text-base leading-relaxed mb-10 max-w-sm">{sub}</p>

            <div className="space-y-5">
              {[
                { icon: "📞", label: "Phone",  value: SITE.phone,   href: SITE.phoneHref },
                { icon: "✉️", label: "Email",  value: SITE.email,   href: `mailto:${SITE.email}` },
                { icon: "📍", label: "Area",   value: `${SITE.location} · ${SITE.area}`, href: undefined },
                { icon: "🕐", label: "Hours",  value: SITE.hours,   href: undefined },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-xl mt-0.5 w-7 text-center flex-shrink-0">{item.icon}</span>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className={`text-sm ${ACCENT.text} font-semibold hover:underline`}>{item.value}</a>
                    ) : (
                      <span className="text-slate-300 text-sm">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-slate-900 border border-white/6 rounded-xl p-8 lg:p-10">
            <h3 className="text-white font-black text-xl uppercase tracking-wide mb-8">
              Free Estimate Request
            </h3>

            {state.succeeded ? (
              /* ── Success state ── */
              <div className="text-center py-12">
                <div className={`w-16 h-16 ${ACCENT.bg} rounded-full flex items-center justify-center mx-auto mb-5`}>
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-white font-black text-xl uppercase mb-2">Request Sent!</h4>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                  Thanks! We'll call you back within the hour during business hours.
                </p>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      className={inputBase}
                      placeholder="John"
                      required
                    />
                    <ValidationError prefix="First Name" field="firstName" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      className={inputBase}
                      placeholder="Smith"
                      required
                    />
                    <ValidationError prefix="Last Name" field="lastName" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                </div>

                {/* Phone + email */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      className={inputBase}
                      placeholder="(864) 308-9103"
                      required
                    />
                    <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      className={inputBase}
                      placeholder="john@email.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs mt-1" />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    className={`${inputBase} cursor-pointer`}
                    required
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ValidationError prefix="Service" field="service" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                    Details (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`${inputBase} resize-none min-h-[96px]`}
                    placeholder="Briefly describe the issue or what you need…"
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                {/* General form errors */}
                <ValidationError errors={state.errors} className="text-red-400 text-xs" />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={state.submitting}
                  className={`
                    w-full ${ACCENT.bg} ${ACCENT.bgHover} text-white
                    font-black uppercase tracking-widest text-sm
                    py-4 rounded transition-all duration-200
                    hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30
                    disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0
                  `}
                >
                  {state.submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending…
                    </span>
                  ) : "Send My Request →"}
                </button>

                <p className="text-slate-600 text-xs text-center">
                  By submitting you agree to be contacted about your request.
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
