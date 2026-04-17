import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const trackEvent = (eventName: string) => {
  if (typeof window !== "undefined" && (window as any).dataLayer) {
    (window as any).dataLayer.push({ event: eventName });
  }
};

const StickyCTA = () => {
  const handleCall = () => {
    trackEvent("call_click");
    window.location.href = "tel:044-47649464";
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click");
    window.open("https://wa.me/919345298561?text=Hi, I'm interested in your DTCP plots in Janapanchatram Junction. Please share details.", "_blank");
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary/95 backdrop-blur-lg border-t border-secondary-foreground/10 py-3 px-4 z-50 md:hidden">
      <div className="container mx-auto">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            onClick={handleCall}
            className="flex-1"
            variant="outline"
            id="cta-call-button"
          >
            <Phone className="mr-2 h-4 w-4" />
            Call
          </Button>
          <Button
            size="lg"
            onClick={handleWhatsApp}
            className="flex-[2] bg-green-500 hover:bg-green-600 text-white font-bold text-base"
            id="cta-whatsapp-button"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            📲 WhatsApp Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;
