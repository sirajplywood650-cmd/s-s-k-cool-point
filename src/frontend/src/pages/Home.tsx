import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeaturedProducts } from "@/hooks/use-products";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Star,
  ThumbsUp,
  Wrench,
  Zap,
} from "lucide-react";

function savingsPercent(price: number, original: number): number {
  return Math.round(((original - price) / original) * 100);
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const savings = product.originalPrice
    ? savingsPercent(product.price, product.originalPrice)
    : 0;
  return (
    <Link to="/catalog" data-ocid={`featured.item.${index + 1}`}>
      <Card className="group overflow-hidden hover:shadow-elevated transition-smooth cursor-pointer border-border">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          {savings > 0 && (
            <div className="savings-overlay">SAVE {savings}%</div>
          )}
          <div
            className={
              product.condition === "New"
                ? "condition-overlay-new"
                : "condition-overlay-refurb"
            }
          >
            {product.condition === "New" ? "NEW" : "REFURBISHED"}
          </div>
        </div>
        <CardContent className="p-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
            {product.brand} · {product.acType} · {product.capacityTons}T
          </p>
          <h3 className="font-display font-semibold text-sm text-foreground line-clamp-1 mb-2">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {!product.inStock && (
            <Badge variant="secondary" className="mt-2 text-xs">
              Out of Stock
            </Badge>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

const SERVICES_PREVIEW = [
  {
    icon: Wrench,
    title: "AC Repair",
    desc: "Fast diagnosis, genuine parts, same-day fix for most issues.",
    price: "₹1500",
  },
  {
    icon: ShieldCheck,
    title: "Annual Maintenance",
    desc: "Keep your AC running at peak efficiency year-round.",
    price: "₹1500",
  },
  {
    icon: Zap,
    title: "AC Installation",
    desc: "Professional installation with full piping and testing.",
    price: "₹1500",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh K.",
    area: "Anna Nagar",
    stars: 5,
    text: "Got a refurbished Daikin 1.5T for just ₹14,000. Works like new! Saved almost ₹25,000 compared to buying new.",
  },
  {
    name: "Priya S.",
    area: "Ambattur",
    stars: 5,
    text: "Quick service booking, technician came on time. Deep cleaning done perfectly. Very professional team.",
  },
  {
    name: "Anand M.",
    area: "Perambur",
    stars: 5,
    text: "Needed urgent repair — called SSK COOL POINT and they fixed my AC within 3 hours. Highly recommended!",
  },
];

const STATS = [
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "2000+", label: "Happy Customers", icon: ThumbsUp },
  { value: "50+", label: "AC Brands Served", icon: ShieldCheck },
  { value: "24h", label: "Service Response", icon: CheckCircle },
];

export default function Home() {
  const { data: featured, isLoading } = useFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* ── Hero Section ── */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-foreground translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-foreground -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="container relative py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground space-y-6">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-secondary text-secondary-foreground border-0 font-semibold text-xs px-3">
                  🏆 15+ Years Trusted
                </Badge>
                <Badge className="bg-success text-success-foreground border-0 font-semibold text-xs px-3">
                  💰 Save Up to 60% on Second-Hand
                </Badge>
              </div>
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-extrabold leading-tight">
                  <span className="text-secondary">Affordable</span> AC
                  <br />
                  Solutions for Every Home
                </h1>
                <p className="mt-4 text-primary-foreground/80 text-lg leading-relaxed">
                  Chennai's trusted AC store — new units, premium refurbished
                  ACs, expert repairs &amp; installation. All at prices that
                  won't break your budget.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold shadow-md"
                  data-ocid="hero.shop_refurbished.primary_button"
                >
                  <Link to="/catalog/used">
                    Shop Refurbished &amp; Save
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  data-ocid="hero.view_new_acs.secondary_button"
                >
                  <Link to="/catalog">View New ACs</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-primary-foreground/80">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-success" /> Free
                  Installation Quote
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-success" /> Same-Day
                  Service
                </span>
              </div>
            </div>
            {/* Hero image */}
            <div className="hidden lg:flex justify-center">
              <img
                src="/assets/generated/hero-ac-technician.dim_600x500.jpg"
                alt="AC Technician at work"
                className="w-full max-w-md rounded-2xl shadow-elevated object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-secondary/20 border-y border-border">
        <div className="container py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 justify-center lg:justify-start"
                  data-ocid={`stats.${stat.label.toLowerCase().replace(/\s+/g, "_")}.card`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-foreground leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Second-Hand Banner ── */}
      <section
        className="bg-success/10 border-b border-success/30"
        data-ocid="secondhand.banner.section"
      >
        <div className="container py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="badge-savings">HOT DEAL</span>
                <span className="text-xs font-semibold text-success">
                  Limited Stock!
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-3xl font-extrabold text-foreground">
                Second-Hand ACs Starting at{" "}
                <span className="text-success">₹25,000</span>
              </h2>
              <p className="text-muted-foreground text-sm max-w-lg">
                All refurbished units are professionally serviced and gas
                recharged. Save up to 60% compared to new.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start text-xs font-medium text-foreground/70">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-success" />
                  Compressor Tested
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-success" />
                  Gas Recharged
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-success" />
                  Full Service Done
                </span>
              </div>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-success text-success-foreground hover:bg-success/90 font-bold shadow-md flex-shrink-0"
              data-ocid="secondhand.cta.primary_button"
            >
              <Link to="/catalog/used">
                Browse Second-Hand ACs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-14 bg-background" data-ocid="featured.section">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                Our Collection
              </p>
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                Featured AC Units
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              data-ocid="featured.view_all.link"
            >
              <Link to="/catalog">
                View All <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton
                  key={i}
                  className="h-72 rounded-lg"
                  data-ocid={`featured.loading_state.${i}`}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured?.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Services Preview ── */}
      <section
        className="py-14 bg-muted/30 border-t border-border"
        data-ocid="services_preview.section"
      >
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
              What We Do
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
              Expert AC Services
            </h2>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto text-sm">
              From installation to deep cleaning — our certified technicians
              handle everything.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_PREVIEW.map((service, i) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="group hover:shadow-md transition-smooth"
                  data-ocid={`service_preview.item.${i + 1}`}
                >
                  <CardContent className="p-6 flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base mb-1">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
                      <span className="text-sm font-bold text-primary">
                        {service.price}
                      </span>
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="text-xs"
                      >
                        <Link to="/services">
                          Book Now <ArrowRight className="w-3 h-3 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Button
              asChild
              size="lg"
              data-ocid="services_preview.view_all.primary_button"
            >
              <Link to="/services">
                View All Services <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="py-14 bg-background border-t border-border"
        data-ocid="testimonials.section"
      >
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
              Customer Love
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <Card
                key={t.name}
                className="bg-muted/20"
                data-ocid={`testimonial.item.${i + 1}`}
              >
                <CardContent className="p-6 space-y-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }, (_, j) => j).map((j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-warning text-warning"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-2 pt-2 border-t border-border">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        {t.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.area}, Chennai
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-12 bg-primary" data-ocid="cta.section">
        <div className="container text-center space-y-5">
          <div className="flex items-center justify-center gap-2">
            <Snowflake className="w-6 h-6 text-primary-foreground" />
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground">
              Ready for Cool, Comfortable Air?
            </h2>
          </div>
          <p className="text-primary-foreground/80 max-w-md mx-auto text-sm">
            Call us today for a free consultation or WhatsApp us to get a quick
            quote on any AC unit or service.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold"
              data-ocid="cta.call_now.primary_button"
            >
              <a href="tel:+919884012345">
                <Phone className="w-4 h-4 mr-2" /> Call Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-success text-success-foreground hover:bg-success/90 font-bold"
              data-ocid="cta.whatsapp.primary_button"
            >
              <a
                href="https://wa.me/919884012345"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
