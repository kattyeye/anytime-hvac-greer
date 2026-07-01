import PromoBanner  from "@/components/PromoBanner";
import Nav          from "@/components/Nav";
import Hero         from "@/components/Hero";
import Services     from "@/components/Services";
import WhyUs        from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import QuoteForm    from "@/components/QuoteForm";
import Footer       from "@/components/Footer";
import MobileCTA    from "@/components/MobileCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 antialiased">
      <PromoBanner />
      <Nav />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
