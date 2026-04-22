import type { Product, ProductFilter } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Static seed data since backend bindings are empty (bindgen not yet run with catalog methods)
const SEED_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Daikin 1.5 Ton Split AC",
    brand: "Daikin",
    model: "FTKF50TV16U",
    acType: "Split",
    capacityTons: 1.5,
    condition: "New",
    price: 42000,
    imageUrl: "/assets/images/ac-split-new.jpg",
    description:
      "5-star rated inverter split AC with PM 2.5 filter and auto-restart. Best for medium rooms.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "2",
    name: "LG 1.5 Ton Inverter AC",
    brand: "LG",
    model: "KS-Q18HNZD",
    acType: "Inverter",
    capacityTons: 1.5,
    condition: "New",
    price: 38500,
    imageUrl: "/assets/images/ac-inverter-new.jpg",
    description:
      "Energy-efficient dual inverter with anti-virus protection and Wi-Fi enabled smart control.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "3",
    name: "Voltas 1 Ton Window AC",
    brand: "Voltas",
    model: "12LZE",
    acType: "Window",
    capacityTons: 1.0,
    condition: "Refurbished",
    price: 9800,
    originalPrice: 22000,
    imageUrl: "/assets/images/ac-window-refurb.jpg",
    description:
      "Fully serviced window AC. Compressor tested, gas recharged, ready to use.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "4",
    name: "Samsung 1.5 Ton Split AC",
    brand: "Samsung",
    model: "AR18NV5PAWK",
    acType: "Split",
    capacityTons: 1.5,
    condition: "Refurbished",
    price: 14500,
    originalPrice: 35000,
    imageUrl: "/assets/images/ac-split-refurb.jpg",
    description:
      "Premium split AC reconditioned to factory standards. Triangle inverter technology.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "5",
    name: "Hitachi 2 Ton Split AC",
    brand: "Hitachi",
    model: "RAU224HVDL",
    acType: "Split",
    capacityTons: 2.0,
    condition: "New",
    price: 56000,
    imageUrl: "/assets/images/ac-split-new.jpg",
    description:
      "Heavy-duty 2-ton split AC ideal for large halls and offices. 5-star BEE rating.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "6",
    name: "Carrier 1 Ton Inverter AC",
    brand: "Carrier",
    model: "12K ESKO NEO",
    acType: "Inverter",
    capacityTons: 1.0,
    condition: "Refurbished",
    price: 11200,
    originalPrice: 28000,
    imageUrl: "/assets/images/ac-inverter-refurb.jpg",
    description:
      "Carrier inverter AC fully refurbished. Ideal for compact rooms. Gas topped up, all parts checked.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "7",
    name: "Godrej 1.5 Ton Window AC",
    brand: "Godrej",
    model: "GWC 18DTC3-WTA",
    acType: "Window",
    capacityTons: 1.5,
    condition: "New",
    price: 24000,
    imageUrl: "/assets/images/ac-window-new.jpg",
    description:
      "Reliable window AC with turbo cool and auto-restart. Perfect for budget-conscious buyers.",
    inStock: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "8",
    name: "Panasonic 1 Ton Split AC",
    brand: "Panasonic",
    model: "CS/CU-SU12XKYW",
    acType: "Split",
    capacityTons: 1.0,
    condition: "Refurbished",
    price: 12000,
    originalPrice: 27500,
    imageUrl: "/assets/images/ac-split-refurb.jpg",
    description:
      "Japanese-grade build quality. Full service done, compressor tested and fine.",
    inStock: false,
    createdAt: BigInt(Date.now()),
  },
];

function applyFilter(products: Product[], filter: ProductFilter): Product[] {
  return products.filter((p) => {
    if (filter.condition && p.condition !== filter.condition) return false;
    if (filter.acType && p.acType !== filter.acType) return false;
    if (filter.minPrice != null && p.price < filter.minPrice) return false;
    if (filter.maxPrice != null && p.price > filter.maxPrice) return false;
    if (filter.minCapacity != null && p.capacityTons < filter.minCapacity)
      return false;
    if (filter.maxCapacity != null && p.capacityTons > filter.maxCapacity)
      return false;
    return true;
  });
}

export function useProducts(filter?: ProductFilter) {
  return useQuery<Product[]>({
    queryKey: ["products", filter],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      if (filter) return applyFilter(SEED_PRODUCTS, filter);
      return SEED_PRODUCTS;
    },
  });
}

export function useProduct(id: string) {
  return useQuery<Product | undefined>({
    queryKey: ["product", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SEED_PRODUCTS.find((p) => p.id === id);
    },
    enabled: !!id,
  });
}

export function useNewACs() {
  return useProducts({ condition: "New" });
}

export function useRefurbishedACs() {
  return useProducts({ condition: "Refurbished" });
}

export function useFeaturedProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SEED_PRODUCTS.slice(0, 4);
    },
  });
}

export function useAddProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Omit<Product, "id" | "createdAt">) => {
      const newProduct: Product = {
        ...product,
        id: String(Date.now()),
        createdAt: BigInt(Date.now()),
      };
      return newProduct;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
