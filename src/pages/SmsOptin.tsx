import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { config, getHelpText, getStopText } from "@/lib/config";
import { toast } from "@/components/ui/sonner";
import { MessageSquare, Shield, Bell, Phone } from "lucide-react";

const SmsOptin = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyDetails: "",
    smsConsent: false,
    termsConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.propertyDetails.trim()) {
      toast.error("Please enter your property details.");
      return;
    }

    if (!formData.smsConsent || !formData.termsConsent) {
      toast.error("Please check both consent boxes to continue.");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("You have successfully opted in to receive SMS messages from " + config.companyName + "!");
    setFormData({
      name: "",
      phone: "",
      email: "",
      propertyDetails: "",
      smsConsent: false,
      termsConsent: false,
    });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Page Header - Minimal style for inner pages */}
      <section className="border-b border-border bg-secondary/30 py-12 lg:py-16">
        <div className="container">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-medium text-foreground md:text-3xl">
                SMS Opt-in
              </h1>
              <p className="mt-1 text-muted-foreground">
                Subscribe to receive {config.useCase} from {config.companyName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 lg:py-16">
        <div className="container">
          <div className="mx-auto max-w-xl">
            <Card className="border-border/60 shadow-elevated">
              <CardHeader className="pb-4 text-center">
                <CardTitle className="font-display text-2xl font-medium">Subscribe to SMS Updates</CardTitle>
                <CardDescription className="mt-2">
                  Fill out the form below to receive text message updates.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="propertyDetails" className="text-sm font-medium">
                      Property Details *
                    </Label>
                    <Textarea
                      id="propertyDetails"
                      placeholder={`Enter your property address and any relevant details
(e.g., 123 Main St, Austin, TX 78701 - 3 bed/2 bath single family home)`}
                      rows={4}
                      value={formData.propertyDetails}
                      onChange={(e) => setFormData({ ...formData, propertyDetails: e.target.value })}
                      required
                      className="resize-none"
                    />
                  </div>

                  {/* Consent Section */}
                  <div className="space-y-3 rounded-lg border border-border bg-secondary/30 p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="smsConsent"
                        checked={formData.smsConsent}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, smsConsent: checked === true })
                        }
                        className="mt-1"
                        aria-describedby="sms-consent-description"
                      />
                      <Label
                        htmlFor="smsConsent"
                        id="sms-consent-description"
                        className="cursor-pointer text-sm leading-relaxed text-foreground"
                      >
                        By checking, you are allowing to receive transactional/informational SMS communications
                        regarding account notifications, customer care, etc, from {config.companyName}. Message
                        frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to
                        opt-out.
                      </Label>
                    </div>

                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="termsConsent"
                        checked={formData.termsConsent}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, termsConsent: checked === true })
                        }
                        className="mt-1"
                        aria-describedby="terms-consent-description"
                      />
                      <Label
                        htmlFor="termsConsent"
                        id="terms-consent-description"
                        className="cursor-pointer text-sm leading-relaxed text-foreground"
                      >
                        By checking, I accept the{" "}
                        <Link to="/terms" className="font-medium text-accent hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link to="/privacy-policy" className="font-medium text-accent hover:underline">
                          Privacy Policy
                        </Link>
                        .
                      </Label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Subscribing..." : "Subscribe to SMS Updates"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Additional Disclosures */}
            <Card className="mt-8 border-border/60 shadow-soft">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 font-display text-lg font-medium">
                  <Shield className="h-5 w-5 text-primary" />
                  Important Disclosures
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 pt-0">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Opt-Out Instructions</p>
                    <p className="mt-1 text-sm text-muted-foreground">{getStopText()}. You will receive a confirmation message when you opt out.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Bell className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Message Frequency</p>
                    <p className="mt-1 text-sm text-muted-foreground">{config.messageFrequency}.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <MessageSquare className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Cost Disclosure</p>
                    <p className="mt-1 text-sm text-muted-foreground">Standard message and data rates may apply. Check with your carrier for details.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Need Help?</p>
                    <p className="mt-1 text-sm text-muted-foreground">{getHelpText()} for assistance with our SMS service.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SmsOptin;
