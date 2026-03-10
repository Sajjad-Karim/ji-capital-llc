import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { config, formatFullAddress, getHelpText, getStopText } from "@/lib/config";
import { FileText } from "lucide-react";

const Terms = () => {
  return (
    <Layout>
      {/* Page Header - Minimal style for inner pages */}
      <section className="border-b border-border bg-secondary/30 py-12 lg:py-16">
        <div className="container">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-medium text-foreground md:text-3xl">
                Terms of Service
              </h1>
              <p className="mt-1 text-muted-foreground">
                Last Updated: {config.legal.lastUpdated}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 lg:py-16">
        <div className="container">
          <Card className="mx-auto max-w-4xl border-border/60 shadow-soft">
            <CardContent className="p-8 lg:p-12">
              <div className="prose prose-slate max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Welcome to {config.companyName}. By accessing or using our services, you agree to be bound 
                  by these Terms of Service. Please read them carefully.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-4 text-muted-foreground">
                  By accessing or using the services provided by {config.companyName} ({config.businessType}), 
                  you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, please do not use our services.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  2. SMS Text Message Service Terms
                </h2>
                <div className="mt-4 rounded-lg border border-border bg-secondary/30 p-6">
                  <h3 className="text-lg font-medium text-foreground">Consent</h3>
                  <p className="mt-2 text-muted-foreground">
                    By providing your mobile phone number and checking the consent box on our opt-in form, 
                    you expressly consent to receive SMS text messages from {config.companyName} for {config.useCase}.
                  </p>

                  <h3 className="mt-6 text-lg font-medium text-foreground">Message Frequency and Charges</h3>
                  <ul className="mt-2 space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{config.messageFrequency}.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Message and data rates may apply. Please check with your mobile carrier for details.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Carriers are not liable for delayed or undelivered messages.</span>
                    </li>
                  </ul>

                  <h3 className="mt-6 text-lg font-medium text-foreground">How to Opt Out</h3>
                  <p className="mt-2 text-muted-foreground">
                    Reply STOP to opt out of SMS communications at any time. {getStopText()} You will receive a
                    confirmation message when you successfully opt out of our SMS service.
                  </p>

                  <h3 className="mt-6 text-lg font-medium text-foreground">How to Get Help</h3>
                  <p className="mt-2 text-muted-foreground">
                    Reply HELP for assistance with our SMS service or any questions about our messaging program.
                    {` `}{getHelpText()}
                  </p>
                </div>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  3. A2P 10DLC Compliance
                </h2>
                <div className="mt-4 rounded-lg border-2 border-primary/20 bg-primary/5 p-6">
                  <p className="text-muted-foreground">
                    Our SMS services comply with A2P 10DLC (Application-to-Person 10-Digit Long Code) regulations 
                    and the Telephone Consumer Protection Act (TCPA). We are committed to:
                  </p>
                  <ul className="mt-5 space-y-3 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Requiring explicit opt-in consent before sending SMS messages</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Providing clear and immediate opt-out mechanisms</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Maintaining records of consent with timestamps</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Using messages only for stated and consented purposes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Never sharing mobile numbers with third parties for marketing</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Honoring all opt-out requests immediately</span>
                    </li>
                  </ul>
                </div>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  4. Prohibited Uses
                </h2>
                <p className="mt-4 text-muted-foreground">
                  You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:
                </p>
                <ul className="mt-4 space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Use the service in any way that violates applicable laws or regulations</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Provide false or misleading information</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Interfere with the proper functioning of the service</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Attempt to gain unauthorized access to any part of the service</span>
                  </li>
                </ul>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  5. Privacy and Data Protection
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Your privacy is important to us. We will never sell or share your mobile phone number or any 
                  personal information with third parties for marketing or promotional purposes. For complete 
                  details on how we collect, use, and protect your information, please review our{" "}
                  <Link to="/privacy-policy" className="font-medium text-accent hover:underline">
                    Privacy Policy
                  </Link>.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  6. Limitation of Liability
                </h2>
                <p className="mt-4 text-muted-foreground">
                  To the fullest extent permitted by applicable law, {config.companyName} shall not be liable 
                  for any indirect, incidental, special, consequential, or punitive damages, including but not 
                  limited to loss of profits, data, or other intangible losses, resulting from your use of or 
                  inability to use our services.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  7. Changes to Terms
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We reserve the right to modify these Terms of Service at any time. We will notify users of 
                  any material changes by updating the "Last Updated" date at the top of this page. Your 
                  continued use of our services after any changes constitutes acceptance of the new terms.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  8. Contact Information
                </h2>
                <div className="mt-4 rounded-lg border border-border bg-card p-6">
                  <p className="font-medium text-foreground">{config.companyName}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {formatFullAddress()}<br />
                    Phone: {config.phone}<br />
                    Email: {config.email}
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    If you have any questions about these Terms of Service, please contact us using the information above.
                  </p>
                </div>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  9. Governing Law
                </h2>
                <p className="mt-4 text-muted-foreground">
                  These Terms of Service shall be governed by and construed in accordance with the laws of the 
                  State of {config.legal.state}, without regard to its conflict of law provisions. Any disputes 
                  arising under or in connection with these Terms shall be subject to the exclusive jurisdiction 
                  of the courts located in {config.legal.state}.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
