import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import VideoSection from "@/components/VideoSection";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "919345298561";
const WHATSAPP_MESSAGE = "Hi, I'm interested in your DTCP plots in Janapanchatram Junction. Please share details.";

const handleWhatsApp = () => {
  if (typeof window !== "undefined" && (window as any).dataLayer) {
    (window as any).dataLayer.push({ event: "whatsapp_click" });
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, "_blank");
};

const Index = () => {
  return (
    <>
      <Hero />

      {/* Urgency + WhatsApp Banner */}
      <div className="bg-green-600 text-white py-4 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="font-bold text-lg">⚡ Limited Plots Available – Get Details Instantly!</span>
          <Button
            size="sm"
            onClick={handleWhatsApp}
            className="bg-white text-green-700 hover:bg-green-50 font-bold"
          >
            <MessageCircle className="mr-1 h-4 w-4" /> WhatsApp Now
          </Button>
        </div>
      </div>

      <WhyChooseUs />
      <WhatsAppCTA text="📲 Get Plot Prices on WhatsApp" />

      <Amenities />
      <WhatsAppCTA text="Get Details Instantly on WhatsApp" variant="inline" />

      <Location />
      <WhatsAppCTA text="📲 WhatsApp for Site Visit" />

      <VideoSection />
      <WhatsAppCTA text="Interested? WhatsApp Us Now" variant="inline" />

      <Testimonials />

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-r from-green-600 to-green-700 text-white text-center">
        <div className="container mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Don't Miss Out – Book Your Plot Today!
          </h2>
          <p className="text-white/80 text-lg mb-4 max-w-2xl mx-auto">
            DTCP & RERA Approved | 100% Clear Title | Starting ₹1999/sqft
          </p>
          <p className="text-white/90 font-semibold mb-8">
            📍 Near Bypass Road, Janapanchatram Junction | Only Limited Plots Left
          </p>
          <Button
            size="xl"
            onClick={handleWhatsApp}
            className="bg-white text-green-700 hover:bg-green-50 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            <MessageCircle className="mr-2 h-6 w-6" /> 📲 WhatsApp Now for Price & Location
          </Button>
        </div>
      </section>

      <Contact />
    </>
  );
};

export default Index;
