import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Snowflake,
  Star,
  Users,
} from "lucide-react";

const TEAM = [
  {
    name: "S. Suresh Kumar",
    role: "Founder & Master Technician",
    exp: "15+ years",
    spec: "All brands, specialised in inverter ACs",
  },
  {
    name: "K. Selvam",
    role: "Senior Service Engineer",
    exp: "10+ years",
    spec: "Installation, gas refill, PCB repairs",
  },
  {
    name: "R. Pradeep",
    role: "Technician",
    exp: "7+ years",
    spec: "Repair, maintenance, deep cleaning",
  },
];

const WHY_US = [
  {
    icon: CheckCircle,
    title: "Certified Technicians",
    desc: "All technicians are company-trained and background verified.",
  },
  {
    icon: Award,
    title: "Genuine Parts",
    desc: "Only OEM-approved spare parts used in every repair.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    desc: "We value your time — punctuality is our promise.",
  },
  {
    icon: Star,
    title: "Transparent Pricing",
    desc: "No hidden charges. Full quote before any work begins.",
  },
  {
    icon: Users,
    title: "2000+ Happy Customers",
    desc: "Trusted by homes and businesses across Chennai since 2009.",
  },
  {
    icon: Snowflake,
    title: "All Brands Covered",
    desc: "Daikin, LG, Samsung, Voltas, Hitachi, Carrier and 40+ more.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-primary text-primary-foreground">
        <div className="container py-16">
          <div className="max-w-2xl">
            <Badge className="bg-secondary text-secondary-foreground border-0 mb-4">
              Est. 2009
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-tight mb-4">
              Chennai's Most Trusted
              <br />
              AC Solutions Partner
            </h1>
            <p className="text-primary-foreground/80 leading-relaxed text-base mb-6">
              S.S.K.COOL.POINT started in Ambattur, Chennai with one mission —
              make quality air conditioning accessible and affordable for every
              family. Today, we serve 2000+ happy customers across the city,
              offering new ACs, refurbished units, expert repairs, and
              full-service maintenance.
            </p>
            <div className="flex gap-3">
              <Button
                asChild
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold"
                data-ocid="about.contact_us.primary_button"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-ocid="about.our_services.secondary_button"
              >
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Why choose us */}
      <section className="py-14 bg-background" data-ocid="about.why_us.section">
        <div className="container">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Why SSK COOL POINT
          </p>
          <h2 className="font-display text-2xl font-bold mb-8">
            What Sets Us Apart
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_US.map((item, i) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="hover:shadow-sm transition-smooth"
                  data-ocid={`about.why_us.item.${i + 1}`}
                >
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="py-14 bg-muted/30 border-t border-border"
        data-ocid="about.team.section"
      >
        <div className="container">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Our People
          </p>
          <h2 className="font-display text-2xl font-bold mb-8">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <Card key={member.name} data-ocid={`about.team.item.${i + 1}`}>
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-primary">
                      {member.name[0]}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base">
                      {member.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {member.role}
                    </p>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {member.exp}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground border-t border-border pt-3">
                    {member.spec}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section
        className="py-14 bg-background border-t border-border"
        data-ocid="about.location.section"
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                  Find Us
                </p>
                <h2 className="font-display text-2xl font-bold">
                  Visit Our Shop
                </h2>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Shop Address</p>
                    <p className="text-muted-foreground">
                      Shop No. 5, Krishna Nagar,
                      <br />
                      Ambattur, Chennai - 600053
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Phone / WhatsApp</p>
                    <a
                      href="tel:+919884012345"
                      className="text-primary hover:underline"
                    >
                      +91 98840 12345
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Working Hours</p>
                    <p className="text-muted-foreground">
                      Monday–Saturday: 9:00 AM – 7:00 PM
                      <br />
                      Sunday: 10:00 AM – 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
              <Button
                asChild
                className="font-semibold"
                data-ocid="about.whatsapp.primary_button"
              >
                <a
                  href="https://wa.me/919884012345"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp for Quick
                  Reply
                </a>
              </Button>
            </div>
            {/* Service area list */}
            <div className="rounded-xl bg-muted/30 border border-border p-6">
              <h3 className="font-display font-bold text-base mb-4">
                Service Area — Chennai &amp; Surroundings
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Ambattur",
                  "Anna Nagar",
                  "Padi",
                  "Kolathur",
                  "Perambur",
                  "Villivakkam",
                  "Thirumangalam",
                  "Mogappair",
                  "Avadi",
                  "Redhills",
                  "Korattur",
                  "Madhavaram",
                  "Manali",
                  "Poonamallee",
                  "Valasaravakkam",
                  "Koyambedu",
                  "Arumbakkam",
                ].map((area) => (
                  <span
                    key={area}
                    className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Don't see your area? Call us — we likely cover it!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
