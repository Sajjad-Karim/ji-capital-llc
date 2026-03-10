import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { config, formatFullAddress, getHelpText, getStopText } from "@/lib/config";
import { Shield } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <Layout>
      {/* Page Header - Minimal style for inner pages */}
      <section className="border-b border-border bg-secondary/30 py-12 lg:py-16">
        <div className="container">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-medium text-foreground md:text-3xl">
                Privacy Policy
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
                  {config.companyName} ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you use our services, including our SMS text messaging service.
                </p>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  1. Information We Collect
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We may collect the following types of information:
                </p>
                <ul className="mt-4 space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Personal Information:</strong> Name, email address, phone number, and mailing address</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">SMS Subscription Data:</strong> Mobile phone number, opt-in consent status, timestamp of consent, and messaging preferences</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Usage Data:</strong> Information about how you interact with our services</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Device Information:</strong> Device type, operating system, and browser type</span>
                  </li>
                </ul>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  2. How We Use Your Information
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We use the information we collect to:
                </p>
                <ul className="mt-4 space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Provide, maintain, and improve our services</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Send SMS text messages for {config.useCase}</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Communicate with you about updates, services, and promotional offers (with your consent)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Process transactions and send related information</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Respond to your comments, questions, and requests</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Comply with legal obligations</span>
                  </li>
                </ul>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  3. SMS Text Message Service
                </h2>
                <div className="mt-4 rounded-lg border border-border bg-secondary/30 p-6">
                  <p className="text-muted-foreground">
                    When you opt in to receive SMS text messages from {config.companyName}, we collect and use your 
                    mobile phone number to send you messages related to {config.useCase}.
                  </p>
                  <ul className="mt-5 space-y-4 text-muted-foreground">
                    <li>
                      <strong className="text-foreground">Purpose:</strong> Messages are sent as follow-up
                      communications related to your property inquiry and other transactional or informational
                      updates that you request.
                    </li>
                    <li>
                      <strong className="text-foreground">No Third-Party Sharing:</strong> Mobile information will NOT
                      be shared with third parties for marketing. We do not sell or share your mobile number with
                      third parties for marketing or promotional purposes.
                    </li>
                    <li>
                      <strong className="text-foreground">Message Frequency:</strong> Message frequency varies based
                      on your property inquiry and ongoing engagement with our services.
                    </li>
                    <li>
                      <strong className="text-foreground">Costs:</strong> Message and data rates may apply. 
                      Please check with your mobile carrier for details.
                    </li>
                    <li>
                      <strong className="text-foreground">Opt-Out:</strong> Reply STOP to opt out of SMS
                      communications at any time. {getStopText()} You will receive a confirmation message when you
                      opt out.
                    </li>
                    <li>
                      <strong className="text-foreground">Help:</strong> Reply HELP for assistance with our SMS
                      program. {getHelpText()}
                    </li>
                  </ul>
                </div>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  4. Information Sharing
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We do not sell, trade, or transfer your personal information to third parties for marketing 
                  or promotional purposes. We may share your information only in the following circumstances:
                </p>
                <ul className="mt-4 space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Service Providers:</strong> With trusted third parties who assist us in operating our services</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Legal Requirements:</strong> When required by law or to protect our rights</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span><strong className="text-foreground">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</span>
                  </li>
                </ul>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  5. A2P 10DLC Compliance
                </h2>
                <div className="mt-4 rounded-lg border-2 border-primary/20 bg-primary/5 p-6">
                  <p className="text-muted-foreground">
                    {config.companyName} is committed to full compliance with A2P 10DLC (Application-to-Person 
                    10-Digit Long Code) regulations and the Telephone Consumer Protection Act (TCPA). Our practices include:
                  </p>
                  <ul className="mt-5 space-y-3 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Obtaining explicit opt-in consent before sending any SMS messages</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Providing clear and easy opt-out mechanisms</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Maintaining transparent disclosures about message frequency and costs</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Proper registration with The Campaign Registry (TCR)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Maintaining records of consent with timestamps</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-medium">✓</span>
                      <span>Honoring all opt-out requests immediately</span>
                    </li>
                  </ul>
                </div>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  6. Your Rights
                </h2>
                <p className="mt-4 text-muted-foreground">
                  You have the right to:
                </p>
                <ul className="mt-4 space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Access, correct, or delete your personal information</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Opt out of SMS communications at any time</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Request information about how your data is used</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Withdraw consent for data processing</span>
                  </li>
                </ul>

                <h2 className="mt-12 font-display text-2xl font-medium text-foreground">
                  7. Data Security
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We implement appropriate technical and organizational security measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or destruction. 
                  However, no method of transmission over the Internet or electronic storage is 100% secure.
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
                    If you have any questions about this Privacy Policy, please contact us using the information above.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
