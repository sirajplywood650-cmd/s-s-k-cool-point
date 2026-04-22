import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useBookingMutation } from "@/hooks/use-bookings";
import { useInquiryMutation } from "@/hooks/use-inquiries";
import type {
  BookingInput,
  InquiryInput,
  InquiryType,
  ServiceType,
} from "@/types";
import { CheckCircle, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SERVICE_TYPES: { value: ServiceType; label: string }[] = [
  { value: "Installation", label: "AC Installation" },
  { value: "Repair", label: "AC Repair" },
  { value: "AnnualMaintenance", label: "Annual Maintenance (AMC)" },
  { value: "GasRefill", label: "Gas Refill / Recharge" },
  { value: "DeepCleaning", label: "Deep Cleaning" },
];

const INQUIRY_TYPES: { value: InquiryType; label: string }[] = [
  { value: "General", label: "General Inquiry" },
  { value: "ProductQuery", label: "Product / AC Query" },
  { value: "ServiceQuery", label: "Service Query" },
  { value: "Complaint", label: "Complaint" },
];

function BookingForm() {
  const mutation = useBookingMutation();
  const [form, setForm] = useState<BookingInput>({
    customerName: "",
    phone: "",
    serviceType: "Repair",
    acModel: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      toast.success(
        "Booking submitted! We'll call you within 2 hours to confirm.",
        { duration: 5000 },
      );
      setForm({
        customerName: "",
        phone: "",
        serviceType: "Repair",
        acModel: "",
        address: "",
        preferredDate: "",
        preferredTime: "",
        notes: "",
      });
    } catch {
      toast.error("Something went wrong. Please call us directly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      data-ocid="contact.booking_form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="cname">Your Name *</Label>
          <Input
            id="cname"
            placeholder="e.g. Rajesh Kumar"
            required
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            data-ocid="contact.name.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cphone">Phone Number *</Label>
          <Input
            id="cphone"
            placeholder="10-digit mobile number"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            data-ocid="contact.phone.input"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="stype">Service Type *</Label>
          <Select
            value={form.serviceType}
            onValueChange={(v) =>
              setForm({ ...form, serviceType: v as ServiceType })
            }
          >
            <SelectTrigger data-ocid="contact.service_type.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SERVICE_TYPES.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="acmodel">AC Model (if known)</Label>
          <Input
            id="acmodel"
            placeholder="e.g. Daikin 1.5 Ton Split"
            value={form.acModel}
            onChange={(e) => setForm({ ...form, acModel: e.target.value })}
            data-ocid="contact.ac_model.input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="caddr">Full Address *</Label>
        <Input
          id="caddr"
          placeholder="House/flat no, street, area, Mumbai"
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          data-ocid="contact.address.input"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="cdate">Preferred Date *</Label>
          <Input
            id="cdate"
            type="date"
            required
            value={form.preferredDate}
            onChange={(e) =>
              setForm({ ...form, preferredDate: e.target.value })
            }
            data-ocid="contact.date.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ctime">Preferred Time</Label>
          <Select
            value={form.preferredTime}
            onValueChange={(v) => setForm({ ...form, preferredTime: v })}
          >
            <SelectTrigger data-ocid="contact.time.select">
              <SelectValue placeholder="Choose time" />
            </SelectTrigger>
            <SelectContent>
              {[
                "9:00 AM",
                "10:00 AM",
                "11:00 AM",
                "12:00 PM",
                "2:00 PM",
                "3:00 PM",
                "4:00 PM",
                "5:00 PM",
                "6:00 PM",
              ].map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="cnotes">Additional Notes</Label>
        <Textarea
          id="cnotes"
          placeholder="Describe the issue or any specific requirements..."
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          data-ocid="contact.notes.textarea"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full font-semibold"
        disabled={mutation.isPending}
        data-ocid="contact.booking.submit_button"
      >
        {mutation.isPending ? "Submitting..." : "Book Service"}
      </Button>
      {mutation.isSuccess && (
        <div
          className="flex items-center gap-2 text-success text-sm font-medium"
          data-ocid="contact.booking.success_state"
        >
          <CheckCircle className="w-4 h-4" /> Booking submitted successfully!
        </div>
      )}
    </form>
  );
}

function InquiryForm() {
  const mutation = useInquiryMutation();
  const [form, setForm] = useState<InquiryInput>({
    name: "",
    phone: "",
    email: "",
    inquiryType: "General",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      toast.success("Message sent! We'll get back to you within 24 hours.", {
        duration: 5000,
      });
      setForm({
        name: "",
        phone: "",
        email: "",
        inquiryType: "General",
        message: "",
      });
    } catch {
      toast.error("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      data-ocid="contact.inquiry_form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="iname">Your Name *</Label>
          <Input
            id="iname"
            placeholder="Your full name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            data-ocid="contact.inquiry_name.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="iphone">Phone Number *</Label>
          <Input
            id="iphone"
            placeholder="Mobile number"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            data-ocid="contact.inquiry_phone.input"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="iemail">Email (optional)</Label>
          <Input
            id="iemail"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            data-ocid="contact.inquiry_email.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Inquiry Type *</Label>
          <Select
            value={form.inquiryType}
            onValueChange={(v) =>
              setForm({ ...form, inquiryType: v as InquiryType })
            }
          >
            <SelectTrigger data-ocid="contact.inquiry_type.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {INQUIRY_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="imsg">Message *</Label>
        <Textarea
          id="imsg"
          placeholder="Write your question or message here..."
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          data-ocid="contact.inquiry_message.textarea"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full font-semibold"
        disabled={mutation.isPending}
        data-ocid="contact.inquiry.submit_button"
      >
        {mutation.isPending ? "Sending..." : "Send Message"}
      </Button>
      {mutation.isSuccess && (
        <div
          className="flex items-center gap-2 text-success text-sm font-medium"
          data-ocid="contact.inquiry.success_state"
        >
          <CheckCircle className="w-4 h-4" /> Message sent successfully!
        </div>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <div>
      <div className="bg-card border-b border-border">
        <div className="container py-8">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Get in Touch
          </p>
          <h1 className="font-display text-3xl font-bold">Contact Us</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Book a service or send an inquiry — we respond fast.
          </p>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <Tabs defaultValue="booking" data-ocid="contact.tab">
                  <TabsList className="mb-6">
                    <TabsTrigger
                      value="booking"
                      data-ocid="contact.booking.tab"
                    >
                      Book a Service
                    </TabsTrigger>
                    <TabsTrigger
                      value="inquiry"
                      data-ocid="contact.inquiry.tab"
                    >
                      Send Inquiry
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="booking">
                    <BookingForm />
                  </TabsContent>
                  <TabsContent value="inquiry">
                    <InquiryForm />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-display font-bold text-base">
                  Quick Contact
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Call / WhatsApp</p>
                      <a
                        href="tel:+919326114679"
                        className="text-primary hover:underline"
                      >
                        +91 93261 14679
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        Nagpada, Kamathipura, 6th Gali,
                        <br />
                        Mumbai - 400008
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Working Hours</p>
                      <p className="text-muted-foreground text-xs">
                        Mon–Sat: 9AM – 7PM
                        <br />
                        Sun: 10AM – 4PM
                      </p>
                    </div>
                  </div>
                </div>
                <Button
                  asChild
                  className="w-full bg-success text-success-foreground hover:bg-success/90 font-semibold"
                  data-ocid="contact.whatsapp.primary_button"
                >
                  <a
                    href="https://wa.me/919326114679"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" /> Chat on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
            <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
              <p className="text-xs font-semibold text-primary mb-1">
                ⚡ Fast Response
              </p>
              <p className="text-xs text-muted-foreground">
                We call back within 2 hours for all service bookings. WhatsApp
                for even faster response!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
