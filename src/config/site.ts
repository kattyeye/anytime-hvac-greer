// ============================================================
//  SITE CONFIG — Anytime HVAC | Greer, SC
// ============================================================

export const SITE = {
  // ── Company info ──────────────────────────────────────────
  name:        "Anytime HVAC",
  nameFull:    "Anytime HVAC LLC",
  tagline:     "Greer's Go-To Heating & Cooling Team",
  established: "2018",
  license:     "SC Licensed & Insured",
  phone:       "(864) 308-9103",
  phoneHref:   "tel:+18643089103",
  email:       "info@anytimehvac.com",
  location:    "Greer, SC",
  area:        "Serving the Upstate",
  hours:       "Mon–Fri 8am–5pm · Call anytime for emergencies",

  // ── Hero content ──────────────────────────────────────────
  hero: {
    eyebrow:   "Greer, SC · Licensed & Insured",
    headline1: "Call Anytime.",
    headline2: "Fixed Fast.",
    sub:       "Greer's trusted heating and cooling team. Exceptional service, quality workmanship, and lasting relationships with every customer we serve.",
    cta1:      "Get a Free Estimate",
    cta2:      "Call Now",
  },

  // ── Stats bar ─────────────────────────────────────────────
  stats: [
    { num: "5★",       label: "Yelp Rating"         },
    { num: "$75",      label: "Tune-Up Special"      },
    { num: "Fast",     label: "Response Time"        },
    { num: "100%",     label: "Satisfaction Promise" },
  ],

  // ── Services grid ─────────────────────────────────────────
  services: {
    eyebrow:  "What We Do",
    headline: "Full-Service Heating\n& Cooling Solutions",
    sub:      "From emergency repairs to seasonal tune-ups, we handle everything HVAC across Greer and the surrounding Upstate.",
    items: [
      { icon: "❄️", title: "AC Repair & Service",    body: "System down in the SC heat? We diagnose fast and get you cool again — most repairs completed same day." },
      { icon: "🔥", title: "Heating Repair",          body: "Furnaces, heat pumps, and gas systems serviced right. We keep your family warm when temperatures drop." },
      { icon: "🏠", title: "System Installation",     body: "Free in-home estimates on new units. We match the right system to your home size, layout, and budget." },
      { icon: "🌡️", title: "$75 Tune-Up Special",    body: "Our Spring Preventive Maintenance & System Check-Up keeps your unit running at peak efficiency all season." },
      { icon: "💨", title: "Air Quality & Ductwork",  body: "Duct cleaning, sealing, and indoor air quality upgrades to help your family breathe cleaner air year-round." },
      { icon: "🔧", title: "Maintenance Plans",       body: "Priority scheduling, discounted repairs, and seasonal check-ups — all for one low monthly rate." },
    ],
  },

  // ── Why us section ────────────────────────────────────────
  whyUs: {
    eyebrow:  "Why Anytime HVAC",
    headline: "Quality Work.\nHonest Pricing.",
    body:     "We built Anytime HVAC on one idea: treat every customer like a neighbor — because in Greer, you probably are. No upsells, no runaround. Just reliable techs who show up, fix it right, and leave your home the way they found it.",
    reasons: [
      { icon: "⚡", title: "Fast Response",          body: "We pick up the phone and we show up on time. When your AC dies mid-July, you can't afford to wait three days." },
      { icon: "🤝", title: "Lasting Relationships",  body: "We're not a call-center company. Our customers call us back year after year because we earn that trust every visit." },
      { icon: "💵", title: "Upfront Pricing",        body: "You'll know the price before we touch anything. No hidden fees, no surprise charges when the invoice arrives." },
    ],
    yearsLabel: "Serving\nGreer, SC",
  },

  // ── Testimonials ──────────────────────────────────────────
  testimonials: {
    eyebrow:  "Real Customers",
    headline: "What Greer Says",
    sub:      "Don't take our word for it — here's what our neighbors have to say.",
    items: [
      { initials: "JB", name: "Judy B.",    location: "Greer, SC",    stars: 5, quote: "FAST response. Friendly service tech and was able to repair quickly. I would recommend to call ANYTIME for your needs." },
      { initials: "MR", name: "Marcus R.",  location: "Greer, SC",    stars: 5, quote: "Called on a Friday afternoon and they were out first thing Saturday. Fixed in under two hours, fair price, no pressure. Exactly what you want in an HVAC company." },
      { initials: "TW", name: "Tasha W.",   location: "Taylors, SC",  stars: 5, quote: "Had our system inspected and the tech was thorough, explained everything clearly, and didn't try to sell us stuff we didn't need. Refreshing. Will use again." },
    ],
  },

  // ── Quote form ────────────────────────────────────────────
  form: {
    eyebrow:  "Get in Touch",
    headline: "Ready to Get\nYour Estimate?",
    sub:      "Fill out the form and we'll call you back fast. Need us right now? Just call — we pick up.",
    services: [
      "AC Repair",
      "Heating Repair",
      "New System Installation",
      "$75 Tune-Up Special",
      "Ductwork / Air Quality",
      "Maintenance Plan",
      "Other / Not Sure",
    ],
  },

  // ── Footer ────────────────────────────────────────────────
  footer: {
    description: "Greer's trusted heating and cooling team. Exceptional customer service, quality workmanship, and lasting relationships — that's the Anytime HVAC promise.",
    serviceLinks: ["AC Repair", "Heating Repair", "System Installation", "$75 Tune-Up", "Maintenance Plans"],
    areaLinks:    ["Greer", "Taylors", "Greenville", "Simpsonville", "Spartanburg"],
  },
} as const;

// ── Accent color — deep blue for Anytime HVAC ─────────────────
// Differentiated from orange-template to give them a unique identity
export const ACCENT = {
  bg:        "bg-blue-600",
  bgHover:   "hover:bg-blue-700",
  bgLight:   "bg-blue-600/10",
  border:    "border-blue-500/30",
  text:      "text-blue-400",
  textHover: "hover:text-blue-300",
  ring:      "focus:ring-blue-500",
} as const;
