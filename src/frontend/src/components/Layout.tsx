import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ChevronRight,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Snowflake,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "New ACs", to: "/catalog" },
  { label: "Second-Hand ACs", to: "/catalog/used" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function NavLink({
  to,
  label,
  onClick,
}: {
  to: string;
  label: string;
  onClick?: () => void;
}) {
  const router = useRouter();
  const isActive =
    to === "/"
      ? router.state.location.pathname === "/"
      : router.state.location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      onClick={onClick}
      data-ocid={`nav.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
      className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
        isActive ? "text-primary font-semibold" : "text-foreground/80"
      }`}
    >
      {label}
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground py-1.5 text-center text-xs font-medium tracking-wide">
        📞 Call / WhatsApp:{" "}
        <a
          href="tel:9326114679"
          className="underline underline-offset-2 font-bold"
        >
          9326114679
        </a>{" "}
        &nbsp;·&nbsp; Nagpada, Kamathipura &nbsp;·&nbsp; 15+ Years of Service
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="nav.logo.link"
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm group-hover:shadow-md transition-smooth">
              <Snowflake className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-foreground tracking-tight">
                S.S.K.COOL.POINT
              </span>
              <span className="text-[10px] text-muted-foreground font-body">
                AC Sales &amp; Service
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} label={link.label} />
            ))}
          </nav>

          {/* CTA + mobile trigger */}
          <div className="flex items-center gap-2">
            <a
              href="tel:9326114679"
              className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
              data-ocid="nav.phone.link"
            >
              <Phone className="w-4 h-4" />
              <span>9326114679</span>
            </a>
            <Button
              asChild
              size="sm"
              className="hidden md:inline-flex font-semibold"
              data-ocid="nav.book_service.primary_button"
            >
              <Link to="/services">Book Service</Link>
            </Button>

            {/* Mobile hamburger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                  data-ocid="nav.mobile_menu.toggle"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-card">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-8 pt-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <Snowflake className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="font-display font-bold text-base">
                      S.S.K.COOL.POINT
                    </span>
                  </div>
                  <nav className="flex flex-col gap-1 flex-1">
                    {NAV_LINKS.map((link) => (
                      <SheetClose asChild key={link.to}>
                        <Link
                          to={link.to}
                          data-ocid={`nav.mobile_${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                          className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors duration-200"
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="border-t border-border pt-4 space-y-3 pb-4">
                    <a
                      href="tel:9326114679"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-primary"
                    >
                      <Phone className="w-4 h-4" />
                      9326114679
                    </a>
                    <a
                      href="https://wa.me/919326114679"
                      className="flex items-center gap-2 mx-4 px-4 py-2 rounded-lg bg-success text-success-foreground text-sm font-semibold"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                  <Snowflake className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm">
                    S.S.K.COOL.POINT
                  </p>
                  <p className="text-xs text-muted-foreground">
                    AC Sales &amp; Service
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your trusted local partner for affordable AC solutions. New
                &amp; second-hand units, installation, repair, and maintenance.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links column */}
            <div>
              <h3 className="font-display font-semibold text-sm mb-4 text-foreground">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1"
                    >
                      <ChevronRight className="w-3 h-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div>
              <h3 className="font-display font-semibold text-sm mb-4 text-foreground">
                Contact Us
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <div>
                    <a
                      href="tel:+919326114679"
                      className="hover:text-primary transition-colors font-medium"
                    >
                      +91 93261 14679
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>
                    Nagpada, Kamathipura, 6th Gali,
                    <br />
                    Mumbai - 400008
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageCircle className="w-4 h-4 mt-0.5 text-success flex-shrink-0" />
                  <a
                    href="https://wa.me/919326114679"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-success transition-colors font-medium"
                  >
                    WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Service area column */}
            <div>
              <h3 className="font-display font-semibold text-sm mb-4 text-foreground">
                Service Areas
              </h3>
              <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">
                Mumbai &amp; Surroundings
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Nagpada",
                  "Kamathipura",
                  "Grant Road",
                  "Byculla",
                  "Bhendi Bazaar",
                  "Dongri",
                  "Crawford Market",
                  "Mazgaon",
                  "Null Bazaar",
                  "Mohammed Ali Road",
                ].map((area) => (
                  <span
                    key={area}
                    className="text-xs px-2 py-0.5 rounded-sm bg-muted text-muted-foreground"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-xs font-semibold text-primary mb-1">
                  Business Hours
                </p>
                <p className="text-xs text-muted-foreground">
                  Mon–Sat: 9:00 AM – 7:00 PM
                </p>
                <p className="text-xs text-muted-foreground">
                  Sun: 10:00 AM – 4:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border">
          <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>© {year} S.S.K.COOL.POINT. All rights reserved.</span>
            <span>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
