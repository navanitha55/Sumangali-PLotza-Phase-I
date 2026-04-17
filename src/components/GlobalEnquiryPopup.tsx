import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { User, Phone, MapPin, UserCheck, Mail, MessageSquare, CheckCircle, Loader2, X, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.jpg";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";
const STORAGE_KEY = "sumangali_enquiry_submitted";

interface FormErrors {
  name?: string;
  number?: string;
  location?: string;
}

const GlobalEnquiryPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    reference: "Plotza",
    location: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const alreadySubmitted = localStorage.getItem(STORAGE_KEY) === "true";
    if (alreadySubmitted) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleNumberInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, number: val }));
    if (val.length === 10) {
      setErrors((prev) => ({ ...prev, number: undefined }));
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.number.trim()) {
      newErrors.number = "Phone number is required";
    } else if (formData.number.length !== 10) {
      newErrors.number = "Phone number must be exactly 10 digits";
    }
    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        number: formData.number.trim(),
        reference: formData.reference.trim(),
        location: formData.location.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        mode: "no-cors",
      });

      // Fire GTM/GA4 conversion event
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "form_submit",
          form_name: "enquiry_popup",
          form_data: { name: payload.name, phone: payload.number },
        });
      }

      localStorage.setItem(STORAGE_KEY, "true");
      setIsSuccess(true);
      
      // Redirect to WhatsApp after 2 seconds
      const whatsappMessage = encodeURIComponent(
        `Hi, my name is ${payload.name}. My number is ${payload.number}. I'm interested in your plots. Please share details.`
      );
      setTimeout(() => {
        window.open(`https://wa.me/919345298561?text=${whatsappMessage}`, "_blank");
        setIsOpen(false);
      }, 2000);
      
      setFormData({ name: "", number: "", reference: "Plotza", location: "", email: "", message: "" });
      setErrors({});
    } catch {
      toast({
        title: "❌ Submission Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-md border-none shadow-2xl p-0 overflow-hidden [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Custom Close Button - always visible */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-50 bg-white/20 hover:bg-white/40 rounded-full p-1.5 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4 text-primary-foreground" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-secondary p-6 text-center">
          <img
            src={logo}
            alt="Sathya Elite Properties"
            className="w-16 h-16 rounded-xl mx-auto mb-3 object-contain bg-white/90 p-1"
          />
          <DialogHeader className="space-y-1">
            <DialogTitle className="text-xl font-serif text-primary-foreground">
              Enquire Now
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/80 text-sm">
              Get details about DTCP & RERA approved premium plots
            </DialogDescription>
          </DialogHeader>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">Thank you!</h3>
            <p className="text-muted-foreground mb-2">Redirecting to WhatsApp...</p>
            <p className="text-xs text-muted-foreground">Our team will contact you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-primary" /> Name *
              </label>
              <Input
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (e.target.value.trim()) setErrors((p) => ({ ...p, name: undefined }));
                }}
                className={`h-10 border-2 focus:border-primary ${errors.name ? "border-red-500" : ""}`}
                maxLength={100}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-primary" /> Number *
                </label>
                <Input
                  type="tel"
                  placeholder="10-digit number"
                  value={formData.number}
                  onChange={handleNumberInput}
                  className={`h-10 border-2 focus:border-primary ${errors.number ? "border-red-500" : ""}`}
                  maxLength={10}
                  inputMode="numeric"
                />
                {errors.number && <p className="text-xs text-red-500">{errors.number}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-primary" /> Reference *
                </label>
                <Input
                  placeholder="Reference"
                  value={formData.reference}
                  onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                  className="h-10 border-2 focus:border-primary"
                  required
                  maxLength={100}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" /> Location *
              </label>
              <Input
                placeholder="Your current location"
                value={formData.location}
                onChange={(e) => {
                  setFormData({ ...formData, location: e.target.value });
                  if (e.target.value.trim()) setErrors((p) => ({ ...p, location: undefined }));
                }}
                className={`h-10 border-2 focus:border-primary ${errors.location ? "border-red-500" : ""}`}
                maxLength={100}
              />
              {errors.location && <p className="text-xs text-red-500">{errors.location}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" /> Email
              </label>
              <Input
                type="email"
                placeholder="Email (optional)"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-10 border-2 focus:border-primary"
                maxLength={255}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-primary" /> Message
              </label>
              <Textarea
                placeholder="Any specific requirements? (optional)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={2}
                maxLength={1000}
                className="border-2 focus:border-primary"
              />
            </div>

            <Button
              type="submit"
              variant="hero"
              className="w-full h-12 text-base font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Submit Enquiry
                </>
              )}
            </Button>

            <p className="text-[10px] text-center text-muted-foreground">
              By submitting, you agree to receive property updates via WhatsApp, SMS & Email.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default GlobalEnquiryPopup;
