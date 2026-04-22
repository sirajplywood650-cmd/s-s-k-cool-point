import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllInquiries } from "@/hooks/use-inquiries";
import type { ContactInquiry } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, Mail, Phone } from "lucide-react";

const INQUIRY_TYPE_COLOR: Record<ContactInquiry["inquiryType"], string> = {
  General: "bg-muted text-muted-foreground",
  ProductQuery: "bg-primary/10 text-primary",
  ServiceQuery: "bg-secondary/40 text-secondary-foreground",
  Complaint: "bg-destructive/10 text-destructive",
};

const INQUIRY_TYPE_LABEL: Record<ContactInquiry["inquiryType"], string> = {
  General: "General",
  ProductQuery: "Product Query",
  ServiceQuery: "Service Query",
  Complaint: "Complaint",
};

function formatDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminInquiries() {
  const { data: inquiries, isLoading } = useAllInquiries();

  return (
    <div className="container py-8">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6"
        data-ocid="admin_inquiries.back.link"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Customer Inquiries</h1>
        <Badge variant="secondary" className="font-semibold">
          {inquiries?.length ?? 0} total
        </Badge>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton
              key={i}
              className="h-28 rounded-lg"
              data-ocid={`admin_inquiries.loading_state.${i}`}
            />
          ))}
        </div>
      ) : inquiries && inquiries.length > 0 ? (
        <div className="space-y-4" data-ocid="admin_inquiries.list">
          {inquiries.map((inquiry, i) => (
            <Card key={inquiry.id} data-ocid={`admin_inquiries.item.${i + 1}`}>
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-display font-bold text-base">
                        {inquiry.name}
                      </h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-semibold ${INQUIRY_TYPE_COLOR[inquiry.inquiryType]}`}
                      >
                        {INQUIRY_TYPE_LABEL[inquiry.inquiryType]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {inquiry.phone}
                      </span>
                      {inquiry.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {inquiry.email}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(inquiry.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed border-l-2 border-primary/30 pl-3 mt-1">
                      {inquiry.message}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div
          className="text-center py-20 space-y-3"
          data-ocid="admin_inquiries.empty_state"
        >
          <p className="text-4xl">📬</p>
          <p className="font-display font-bold text-lg">No inquiries yet</p>
          <p className="text-muted-foreground text-sm">
            Customer messages and inquiries will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
