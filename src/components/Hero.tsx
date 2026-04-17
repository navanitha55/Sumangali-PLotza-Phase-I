import { ChevronDown, MapPin, MessageCircle, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.jpg";

const WHATSAPP_NUMBER = "919345298561";
const WHATSAPP_MESSAGE = "Hi, I'm interested in your DTCP plots in Janapanchatram Junction. Please share details.";

const Hero = () => {
  const handleWhatsApp = () => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({ event: "whatsapp_click" });
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, "_blank");
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Premium residential plots" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-secondary/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo */}
          <img src={logo} alt="Sathya Elite Properties" className="w-20 h-20 rounded-2xl mx-auto mb-6 object-contain bg-white/90 p-1.5 animate-fade-in" />

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-4 py-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-primary-foreground text-sm font-bold">DTCP Approved</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span className="text-primary-foreground text-sm font-bold">RERA Approved</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2">
              <CheckCircle className="w-4 h-4 text-blue-400" />
              <span className="text-primary-foreground text-sm font-bold">100% Clear Title</span>
            </div>
          </div>

          {/* Main Heading with Price Hook */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4 animate-slide-up">
            <span className="text-gradient">DTCP Approved Plots</span>
            <br />
            <span className="text-accent">@ Janapanchatram Junction</span>
          </h1>

          {/* Price & Offer */}
          <div className="bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-2xl px-6 py-4 mb-6 inline-block animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <p className="text-2xl md:text-3xl font-bold text-accent">
              Starting ₹1999/sqft
            </p>
            <p className="text-primary-foreground/80 text-sm mt-1">
              Sumangali Plotza by Sathya Elite Properties
            </p>
          </div>

          {/* Urgency */}
          <div className="flex items-center justify-center gap-2 mb-4 animate-slide-up" style={{ animationDelay: "0.15s" }}>
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-300 font-bold text-lg">⚡ Only Limited Plots Available – Book Now!</span>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-primary-foreground/90 mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <MapPin className="h-5 w-5 text-accent" />
            <span>Janapanchatram Junction, Ponneri Taluk</span>
          </div>

          {/* WhatsApp as PRIMARY CTA */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button
              size="xl"
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] hover:scale-105 transition-all"
              id="hero-whatsapp-button"
            >
              <MessageCircle className="mr-2 h-6 w-6" /> 📲 WhatsApp Now for Price & Location
            </Button>
            <Button
              size="xl"
              onClick={() => window.location.href = "tel:044-47649464"}
              variant="outline-light"
            >
              📞 Call Now
            </Button>
          </div>

          {/* Nearby Landmarks */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            {[
              { label: "Bypass Road", dist: "300m" },
              { label: "Velammal School", dist: "1.5 km" },
              { label: "Mahindra IT Park", dist: "3 km" },
              { label: "SIPCOT", dist: "20 min" },
            ].map((item) => (
              <div key={item.label} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl px-3 py-2 border border-primary-foreground/10">
                <div className="text-accent font-bold text-sm">{item.dist}</div>
                <div className="text-primary-foreground/70 text-xs">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-primary-foreground/20 animate-slide-up" style={{ animationDelay: "0.5s" }}>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">116+</div>
              <div className="text-sm text-primary-foreground/70">Premium Plots</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">450+</div>
              <div className="text-sm text-primary-foreground/70">Sq.ft Starting</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-accent">100%</div>
              <div className="text-sm text-primary-foreground/70">Legal Approval</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/60 animate-float">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </div>
    </section>
  );
};

export default Hero;
