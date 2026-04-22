// AC Types
export type AcType = "Split" | "Window" | "Inverter";
export type Condition = "New" | "Refurbished";

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  acType: AcType;
  capacityTons: number;
  condition: Condition;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  description: string;
  inStock: boolean;
  createdAt: bigint;
}

export interface ProductFilter {
  acType?: AcType;
  condition?: Condition;
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  maxCapacity?: number;
}

// Booking Types
export type ServiceType =
  | "Installation"
  | "Repair"
  | "AnnualMaintenance"
  | "GasRefill"
  | "DeepCleaning";

export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "TechnicianAssigned"
  | "Completed";

export interface ServiceBooking {
  id: string;
  customerName: string;
  phone: string;
  serviceType: ServiceType;
  acModel: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  status: BookingStatus;
  notes: string;
  createdAt: bigint;
}

export interface BookingInput {
  customerName: string;
  phone: string;
  serviceType: ServiceType;
  acModel: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

// Inquiry Types
export type InquiryType =
  | "General"
  | "ProductQuery"
  | "ServiceQuery"
  | "Complaint";

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  createdAt: bigint;
}

export interface InquiryInput {
  name: string;
  phone: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
}

// Service info (static)
export interface ServiceInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
  price: string;
  duration: string;
  includes: string[];
}
