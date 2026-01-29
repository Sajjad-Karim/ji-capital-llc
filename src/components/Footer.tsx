import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { config, formatAddress } from "@/lib/config";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background/10">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-medium">
                {config.companyName}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-background/70">
              Technology Solutions Provider committed to A2P 10DLC compliance and protecting your privacy.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="font-display text-base font-medium">Contact</h3>
            <ul className="space-y-4 text-sm text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-background/50" />
                <span className="leading-relaxed">{formatAddress()}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-background/50" />
                <a 
                  href={`tel:${config.phoneRaw}`} 
                  className="transition-colors hover:text-background"
                  aria-label={`Call ${config.phone}`}
                >
                  {config.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-background/50" />
                <a 
                  href={`mailto:${config.email}`} 
                  className="transition-colors hover:text-background"
                  aria-label={`Email ${config.email}`}
                >
                  {config.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="font-display text-base font-medium">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  to="/" 
                  className="text-background/70 transition-colors hover:text-background"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/sms-optin" 
                  className="text-background/70 transition-colors hover:text-background"
                >
                  SMS Opt-in
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-background/70 transition-colors hover:text-background"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-5">
            <h3 className="font-display text-base font-medium">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  to="/privacy-policy" 
                  className="text-background/70 transition-colors hover:text-background"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/terms" 
                  className="text-background/70 transition-colors hover:text-background"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-background/10 pt-8">
          <p className="text-center text-sm text-background/50">
            © {new Date().getFullYear()} {config.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
