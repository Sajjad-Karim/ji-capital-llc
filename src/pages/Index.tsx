import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { config, formatFullAddress } from "@/lib/config";
import {
  ArrowRight,
  Shield,
  MessageSquare,
  Building2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
          <div className="absolute -left-32 -top-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-32 bottom-[-6rem] h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
        </div>

        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: copy + primary actions */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft backdrop-blur">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                A2P 10DLC compliant financial messaging
              </div>

              <h1 className="mt-6 animate-fade-in font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Modern SMS programs for{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {config.companyName}
                </span>
              </h1>

              <p className="mt-6 animate-slide-up text-lg leading-relaxed text-muted-foreground md:text-xl stagger-1">
                Your trusted partner for {config.industry.toLowerCase()}{" "}
                solutions. We help you keep clients informed with compliant,
                transparent SMS updates.
              </p>

              <div className="mt-8 flex flex-col items-start gap-4 animate-slide-up stagger-2 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-primary text-primary-foreground shadow-elevated hover:bg-primary/90 sm:w-auto"
                >
                  <Link to="/sms-optin">
                    Sign Up for SMS Updates
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full border-border bg-card/60 text-foreground hover:bg-card sm:w-auto"
                >
                  <Link to="/contact">Talk to our team</Link>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/70 px-3 py-1">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>A2P 10DLC & TCPA aligned</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Clear opt-in and easy opt-out</span>
                </div>
              </div>
            </div>

            {/* Right: business snapshot card */}
            <div className="animate-scale-in lg:justify-self-end">
              <Card className="border border-border/70 bg-card/90 shadow-elevated backdrop-blur">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                        Overview
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-medium text-foreground">
                        {config.companyName}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {config.businessType} • {config.industry}
                      </p>
                    </div>
                    <div className="hidden rounded-xl bg-primary/10 p-3 lg:flex">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          Headquarters
                        </p>
                        <p className="mt-1 text-foreground">
                          {formatFullAddress()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <Phone className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          Primary contact
                        </p>
                        <p className="mt-1 text-foreground">{config.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <MessageSquare className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          SMS program
                        </p>
                        <p className="mt-1 text-foreground">
                          {config.useCase.charAt(0).toUpperCase() +
                            config.useCase.slice(1)}
                          .
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {config.messageFrequency}.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-medium text-foreground md:text-4xl">
              Why Choose Us
            </h2>
            <p className="mt-4 text-muted-foreground">
              We believe in transparent, compliant communication that respects
              your privacy.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            <Card className="border-border/60 shadow-soft transition-all duration-300 hover:shadow-elevated hover:-translate-y-1">
              <CardContent className="flex flex-col items-center p-8 text-center lg:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium">
                  A2P 10DLC Compliant
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Our SMS services fully comply with A2P 10DLC and TCPA
                  regulations for your protection.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-soft transition-all duration-300 hover:shadow-elevated hover:-translate-y-1">
              <CardContent className="flex flex-col items-center p-8 text-center lg:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                  <MessageSquare className="h-7 w-7 text-accent" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium">
                  Transparent Communication
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Clear opt-in, easy opt-out. You're always in control of the
                  messages you receive.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-soft transition-all duration-300 hover:shadow-elevated hover:-translate-y-1">
              <CardContent className="flex flex-col items-center p-8 text-center lg:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Building2 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium">
                  Trusted Business
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A registered {config.businessType} based in{" "}
                  {config.address.state}, serving clients nationwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Info Section */}
      <section className="bg-secondary/50 py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-display text-3xl font-medium text-foreground md:text-4xl">
              About Our Business
            </h2>

            <Card className="mt-14 border-border/60 shadow-elevated">
              <CardContent className="p-8 lg:p-12">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      {config.companyName}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {config.businessType} • {config.industry}
                    </p>

                    <div className="mt-8 space-y-5">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            Address
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {formatFullAddress()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            Phone
                          </p>
                          <a
                            href={`tel:${config.phoneRaw}`}
                            className="mt-1 block text-sm text-accent hover:underline"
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
                          <p className="text-sm font-medium text-foreground">
                            Email
                          </p>
                          <a
                            href={`mailto:${config.email}`}
                            className="mt-1 block text-sm text-accent hover:underline"
                          >
                            {config.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center rounded-xl bg-primary/5 p-8">
                    <h4 className="font-display text-lg font-medium text-foreground">
                      Stay Connected
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      Sign up for our SMS updates to receive {config.useCase}.
                    </p>
                    <Button
                      asChild
                      className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Link to="/sms-optin">
                        Subscribe to SMS
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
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

export default Index;
