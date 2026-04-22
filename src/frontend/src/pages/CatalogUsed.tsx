import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/use-products";
import type { AcType } from "@/types";
import { Link } from "@tanstack/react-router";
import { CheckCircle, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

function savingsPercent(price: number, original: number): number {
  return Math.round(((original - price) / original) * 100);
}

export default function CatalogUsed() {
  const [acType, setAcType] = useState<string>("all");

  const { data: products, isLoading } = useProducts({
    condition: "Refurbished",
    acType: acType !== "all" ? (acType as AcType) : undefined,
  });

  return (
    <div>
      {/* Page header */}
      <div className="bg-success/10 border-b border-success/30">
        <div className="container py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge-savings">BEST VALUE</span>
                <span className="text-xs font-semibold text-success">
                  Save Up to 60%!
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                Second-Hand AC Units
              </h1>
              <p className="text-muted-foreground mt-1 text-sm max-w-xl">
                All refurbished units professionally serviced and tested. Same
                cooling performance at a fraction of new price.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-medium">
              {["Compressor Tested", "Gas Recharged", "Full Service Done"].map(
                (feat) => (
                  <span
                    key={feat}
                    className="flex items-center gap-1 bg-success/10 text-success px-3 py-1.5 rounded-full border border-success/30"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> {feat}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Filters */}
        <div
          className="flex items-center gap-3 mb-6"
          data-ocid="catalog_used.filter.section"
        >
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filter by:</span>
          <Select value={acType} onValueChange={setAcType}>
            <SelectTrigger
              className="w-36"
              data-ocid="catalog_used.type.select"
            >
              <SelectValue placeholder="AC Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Split">Split</SelectItem>
              <SelectItem value="Window">Window</SelectItem>
              <SelectItem value="Inverter">Inverter</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton
                key={i}
                className="h-72 rounded-lg"
                data-ocid={`catalog_used.loading_state.${i}`}
              />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            data-ocid="catalog_used.list"
          >
            {products.map((product, i) => {
              const savings = product.originalPrice
                ? savingsPercent(product.price, product.originalPrice)
                : 0;
              return (
                <Card
                  key={product.id}
                  className="group overflow-hidden hover:shadow-elevated transition-smooth"
                  data-ocid={`catalog_used.item.${i + 1}`}
                >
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
                    <div className="condition-overlay-refurb">REFURBISHED</div>
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
                        <Badge
                          variant="secondary"
                          className="text-xs font-bold"
                        >
                          Out of Stock
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 space-y-2">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      {product.brand} · {product.acType} ·{" "}
                      {product.capacityTons}T
                    </p>
                    <h3 className="font-display font-semibold text-sm text-foreground line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-lg font-bold text-success">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice && (
                        <>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                          <Badge className="bg-success/10 text-success border-success/30 text-xs font-bold px-1.5 py-0">
                            -{savings}%
                          </Badge>
                        </>
                      )}
                    </div>
                    <Button
                      asChild
                      size="sm"
                      className="w-full bg-success text-success-foreground hover:bg-success/90 text-xs h-8 font-semibold mt-1"
                      data-ocid={`catalog_used.enquire.${i + 1}`}
                    >
                      <Link to="/contact">Enquire Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div
            className="text-center py-20 space-y-3"
            data-ocid="catalog_used.empty_state"
          >
            <p className="text-4xl">🔄</p>
            <p className="font-display font-bold text-lg">
              No refurbished units found
            </p>
            <p className="text-muted-foreground text-sm">
              Try adjusting your filters or check back soon for new stock.
            </p>
            <Button variant="outline" onClick={() => setAcType("all")}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
