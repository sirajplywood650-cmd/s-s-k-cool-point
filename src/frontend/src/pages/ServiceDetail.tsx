import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Droplets,
  Phone,
  ShieldCheck,
  SprayCanIcon,
  Wrench,
  Zap,
} from "lucide-react";
import type React from "react";
import { SERVICES_DATA } from "./Services";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Wrench,
  ShieldCheck,
  Droplets,
  SprayCan: SprayCanIcon,
};

export default function ServiceDetail() {
  const { serviceId } = useParams({ from: "/services/$serviceId" });
  const service = SERVICES_DATA.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div
        className="container py-20 text-center space-y-4"
        data-ocid="service_detail.empty_state"
      >
        <p className="text-4xl">🔧</p>
        <h2 className="font-display font-bold text-xl">Service not found</h2>
        <Button asChild variant="outline">
          <Link to="/services">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
          </Link>
        </Button>
      </div>
    );
  }

  const Icon = ICON_MAP[service.icon] || Wrench;

  return (
    <div>
      <div className="bg-card border-b border-border">
        <div className="container py-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
            data-ocid="service_detail.back.link"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">
                {service.title}
              </h1>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xl font-bold text-primary">
                  {service.price}
                </span>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {service.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display font-bold text-lg mb-3">
                About this Service
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>

            <div>
              <h2 className="font-display font-bold text-lg mb-4">
                What's Included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border"
                  >
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking sidebar */}
          <div className="space-y-4">
            <Card
              className="sticky top-20"
              data-ocid="service_detail.booking_card"
            >
              <CardContent className="p-6 space-y-4">
                <h3 className="font-display font-bold text-base">
                  Book this Service
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Starting price
                    </span>
                    <span className="font-bold text-primary">
                      {service.price}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{service.duration}</span>
                  </div>
                </div>
                <Button
                  asChild
                  className="w-full font-semibold"
                  data-ocid="service_detail.book_now.primary_button"
                >
                  <Link to="/contact">Book Now</Link>
                </Button>
                <div className="border-t border-border pt-4 text-center">
                  <p className="text-xs text-muted-foreground mb-2">
                    Or call us directly
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full text-sm"
                    data-ocid="service_detail.call.secondary_button"
                  >
                    <a href="tel:+919884012345">
                      <Phone className="w-4 h-4 mr-2" /> +91 98840 12345
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
