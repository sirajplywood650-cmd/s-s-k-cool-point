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
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function Catalog() {
  const [acType, setAcType] = useState<string>("all");

  const { data: products, isLoading } = useProducts({
    condition: "New",
    acType: acType !== "all" ? (acType as AcType) : undefined,
  });

  return (
    <div>
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="container py-8">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Our Catalog
          </p>
          <h1 className="font-display text-3xl font-bold text-foreground">
            New AC Units
          </h1>
          <p className="text-muted-foreground mt-1 text-sm max-w-xl">
            Brand-new air conditioners from top brands — with full manufacturer
            warranty and professional installation.
          </p>
          <div className="mt-2">
            <Link
              to="/catalog/used"
              className="text-sm text-success font-semibold flex items-center gap-1 w-fit hover:underline"
              data-ocid="catalog.view_used.link"
            >
              💰 Looking for second-hand? Save up to 60%{" "}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Filters */}
        <div
          className="flex items-center gap-3 mb-6"
          data-ocid="catalog.filter.section"
        >
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filter by:</span>
          <Select value={acType} onValueChange={setAcType}>
            <SelectTrigger className="w-36" data-ocid="catalog.type.select">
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
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton
                key={i}
                className="h-72 rounded-lg"
                data-ocid={`catalog.loading_state.${i}`}
              />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            data-ocid="catalog.list"
          >
            {products.map((product, i) => (
              <Card
                key={product.id}
                className="group overflow-hidden hover:shadow-elevated transition-smooth"
                data-ocid={`catalog.item.${i + 1}`}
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
                  <div className="condition-overlay-new">NEW</div>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
                      <Badge variant="secondary" className="text-xs font-bold">
                        Out of Stock
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-4 space-y-2">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {product.brand} · {product.acType} · {product.capacityTons}T
                  </p>
                  <h3 className="font-display font-semibold text-sm text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-lg font-bold text-primary">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="text-xs h-7"
                      data-ocid={`catalog.enquire.${i + 1}`}
                    >
                      <Link to="/contact">Enquire</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div
            className="text-center py-20 space-y-3"
            data-ocid="catalog.empty_state"
          >
            <p className="text-4xl">❄️</p>
            <p className="font-display font-bold text-lg">No units found</p>
            <p className="text-muted-foreground text-sm">
              Try adjusting your filters or browse all products.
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
