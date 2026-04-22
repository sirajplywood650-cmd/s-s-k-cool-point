import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/use-products";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Package, Plus } from "lucide-react";
import { useState } from "react";

export default function AdminProducts() {
  const { data: products, isLoading } = useProducts();
  const [editingId, setEditingId] = useState<string | null>(null);

  function handleEdit(id: string) {
    setEditingId(editingId === id ? null : id);
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    // TODO: wire to delete mutation when backend actor is ready
    console.log("Delete product", id);
  }

  return (
    <div className="container py-8">
      <Link
        to="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6"
        data-ocid="admin_products.back.link"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">AC Products</h1>
        <Button
          size="sm"
          className="font-semibold"
          data-ocid="admin_products.add.primary_button"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Product
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton
              key={i}
              className="h-40 rounded-lg"
              data-ocid={`admin_products.loading_state.${i}`}
            />
          ))}
        </div>
      ) : products && products.length > 0 ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          data-ocid="admin_products.list"
        >
          {products.map((product, i) => (
            <Card
              key={product.id}
              data-ocid={`admin_products.item.${i + 1}`}
              className={editingId === product.id ? "ring-2 ring-primary" : ""}
            >
              <CardContent className="p-4 space-y-3">
                <div className="aspect-[4/3] bg-muted rounded-md overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-sm line-clamp-1">
                      {product.name}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${product.condition === "New" ? "bg-primary/10 text-primary" : "bg-success/10 text-success"}`}
                    >
                      {product.condition === "New" ? "NEW" : "REFURB"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {product.brand} · {product.acType} · {product.capacityTons}T
                  </p>
                  <p className="text-sm font-bold text-primary mt-1">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                  {!product.inStock && (
                    <Badge variant="secondary" className="text-[10px] mt-1">
                      Out of Stock
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2 pt-1 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs h-7"
                    onClick={() => handleEdit(product.id)}
                    data-ocid={`admin_products.edit_button.${i + 1}`}
                  >
                    {editingId === product.id ? "Close" : "Edit"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(product.id)}
                    data-ocid={`admin_products.delete_button.${i + 1}`}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div
          className="text-center py-20 space-y-3"
          data-ocid="admin_products.empty_state"
        >
          <Package className="w-12 h-12 mx-auto text-muted-foreground" />
          <p className="font-display font-bold text-lg">No products yet</p>
          <p className="text-muted-foreground text-sm">
            Add your first AC product listing.
          </p>
          <Button data-ocid="admin_products.add_first.primary_button">
            <Plus className="w-4 h-4 mr-1.5" /> Add First Product
          </Button>
        </div>
      )}
    </div>
  );
}
