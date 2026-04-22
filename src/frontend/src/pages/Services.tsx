import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ServiceInfo } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Droplets,
  Phone,
  ShieldCheck,
  SprayCanIcon,
  Wrench,
  Zap,
} from "lucide-react";

export const SERVICES_DATA: ServiceInfo[] = [
  {
    id: "installation",
    title: "AC Installation",
    description:
      "Professional installation of split, window, and inverter ACs with full copper piping, wall bracket, and outdoor unit placement.",
    icon: "Zap",
    price: "₹1500",
    duration: "2–4 hours",
    includes: [
      "Indoor and outdoor unit mounting",
      "Copper pipe installation (up to 3m)",
      "Electrical connections",
      "Gas leak test",
      "Demo and first run",
    ],
  },
  {
    id: "repair",
    title: "AC Repair",
    description:
      "Fast diagnosis and repair for all AC brands. Cooling issues, compressor problems, remote faults, PCB repairs and more.",
    icon: "Wrench",
    price: "₹1500",
    duration: "1–3 hours",
    includes: [
      "Free diagnosis visit",
      "Genuine spare parts",
      "Cooling performance check",
    ],
  },
  {
    id: "maintenance",
    title: "Annual Maintenance",
    description:
      "Comprehensive yearly AMC covering 2 services — keeps your AC running efficiently and prevents expensive breakdowns.",
    icon: "ShieldCheck",
    price: "₹1500",
    duration: "2–3 hours per visit",
    includes: [
      "2 preventive services/year",
      "Filter cleaning & coil wash",
      "Gas pressure check",
      "Priority booking",
      "Minor part replacements free",
    ],
  },
  {
    id: "gas-refill",
    title: "Gas Refill / Recharge",
    description:
      "R22, R32, R410A refrigerant top-up for all brands. Leak check included with every gas refill service.",
    icon: "Droplets",
    price: "₹1500",
    duration: "1–2 hours",
    includes: [
      "Refrigerant level check",
      "Leak detection test",
      "Gas top-up / full recharge",
      "Cooling capacity test after",
    ],
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "High-pressure jet cleaning of indoor unit, filters, coils, and blower to remove dust, mould, and bacteria.",
    icon: "SprayCan",
    price: "₹1500",
    duration: "1–1.5 hours",
    includes: [
      "Filter removal and wash",
      "Coil jet cleaning",
      "Blower fan cleaning",
      "Drain tray cleaning",
      "Anti-bacterial foam treatment",
    ],
  },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Wrench,
  ShieldCheck,
  Droplets,
  SprayCan: SprayCanIcon,
};

export default function Services() {
  return (
    <div>
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container py-8">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Expert Technicians
          </p>
          <h1 className="font-display text-3xl font-bold text-foreground">
            AC Services
          </h1>
          <p className="text-muted-foreground mt-1 text-sm max-w-xl">
            From installation to annual maintenance — our certified team handles
            all brands across Chennai.
          </p>
        </div>
      </div>

      <div className="container py-10">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="services.list"
        >
          {SERVICES_DATA.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Wrench;
            return (
              <Card
                key={service.id}
                className="group hover:shadow-elevated transition-smooth"
                data-ocid={`services.item.${i + 1}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="font-display font-bold text-base leading-tight">
                        {service.title}
                      </h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm font-bold text-primary">
                          {service.price}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {service.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-foreground/70"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 text-xs font-semibold"
                      data-ocid={`services.book.${i + 1}`}
                    >
                      <Link to="/contact">Book Now</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      data-ocid={`services.detail.${i + 1}`}
                    >
                      <Link
                        to="/services/$serviceId"
                        params={{ serviceId: service.id }}
                      >
                        Details <ArrowRight className="w-3 h-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick call CTA */}
        <div className="mt-12 rounded-xl bg-primary/5 border border-primary/20 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-lg">
              Need Emergency AC Repair?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Call us now — same-day service available across Chennai.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="font-bold flex-shrink-0"
            data-ocid="services.emergency_call.primary_button"
          >
            <a href="tel:+919884012345">
              <Phone className="w-4 h-4 mr-2" /> Call +91 98840 12345
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
