import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { config, formatFullAddress, getContactOptInLanguage } from "@/lib/config";
import { toast } from "@/components/ui/sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    smsConsent: false,
    smsTermsConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("Please enter your message.");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Your message has been sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "", smsConsent: false });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Page Header - Minimal style for inner pages */}
      <section className="border-b border-border bg-secondary/30 py-12 lg:py-16">
        <div className="container">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-medium text-foreground md:text-3xl">
                Contact Us
              </h1>
              <p className="mt-1 text-muted-foreground">
                Have questions? We'd love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 lg:py-16">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5 lg:gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <Card className="h-full border-border/60 shadow-soft">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-xl font-medium">Get in Touch</CardTitle>
                  <CardDescription className="mt-1">
                    Reach out to us through any of these channels.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-2">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{formatFullAddress()}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Phone</p>
                      <a
                        href={`tel:${config.phoneRaw}`}
                        className="mt-1 block text-sm text-accent hover:underline"
                        aria-label={`Call ${config.phone}`}
                      >
                        {config.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Email</p>
                      <a
                        href={`mailto:${config.email}`}
                        className="mt-1 block text-sm text-accent hover:underline"
                        aria-label={`Email ${config.email}`}
                      >
                        {config.email}
                      </a>
                    </div>
                  </div>

                  <div className="mt-8 rounded-lg bg-secondary/50 p-5">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{config.companyName}</span>
                      <br />
                      <span className="mt-1 block">{config.businessType} • {config.industry}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="border-border/60 shadow-elevated">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-xl font-medium">Send a Message</CardTitle>
                  <CardDescription className="mt-1">
                    Fill out the form below and we'll get back to you promptly.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-2">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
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
                        <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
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
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="h-11"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-sm font-medium">Subject</Label>
                        <Input
                          id="subject"
                          type="text"
                          placeholder="Property inquiry"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="h-11"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Hi, I would like to learn more about your services."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        className="resize-none"
                      />
                    </div>

                    {/* Optional SMS Consent */}
                    <div className="rounded-lg border border-border bg-secondary/30 p-4">
                      <p className="mb-3 text-sm font-medium text-foreground">
                        Optional: Opt in to SMS updates
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="smsConsent"
                            checked={formData.smsConsent}
                            onCheckedChange={(checked) =>
                              setFormData({ ...formData, smsConsent: checked === true })
                            }
                            className="mt-1"
                            aria-describedby="contact-sms-consent-description"
                          />
                          <Label
                            htmlFor="smsConsent"
                            id="contact-sms-consent-description"
                            className="cursor-pointer text-sm leading-relaxed text-muted-foreground"
                          >
                            By checking, you are allowing to receive transactional/informational SMS communications
                            regarding account notifications, customer care, etc, from {config.companyName}. Message
                            frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to
                            opt-out.
                          </Label>
                        </div>

                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="smsTermsConsent"
                            checked={formData.smsTermsConsent}
                            onCheckedChange={(checked) =>
                              setFormData({ ...formData, smsTermsConsent: checked === true })
                            }
                            className="mt-1"
                            aria-describedby="contact-terms-consent-description"
                          />
                          <Label
                            htmlFor="smsTermsConsent"
                            id="contact-terms-consent-description"
                            className="cursor-pointer text-sm leading-relaxed text-muted-foreground"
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
                    </div>

                    <Button
                      type="submit"
                      className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
