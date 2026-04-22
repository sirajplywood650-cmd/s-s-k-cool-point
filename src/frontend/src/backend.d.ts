import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export interface ProductInput {
    acType: AcType;
    model: string;
    inStock: boolean;
    originalPrice?: bigint;
    name: string;
    description: string;
    imageUrl: string;
    brand: string;
    capacityTons: number;
    price: bigint;
    condition: Condition;
}
export type Timestamp = bigint;
export interface ServiceBookingInput {
    customerName: string;
    serviceType: ServiceType;
    preferredDate: string;
    address: string;
    notes: string;
    preferredTime: string;
    phone: string;
    acModel: string;
}
export interface ServiceBooking {
    id: BookingId;
    customerName: string;
    status: BookingStatus;
    serviceType: ServiceType;
    createdAt: Timestamp;
    preferredDate: string;
    address: string;
    notes: string;
    preferredTime: string;
    phone: string;
    acModel: string;
}
export interface ProductFilter {
    acType?: AcType;
    maxCapacity?: number;
    maxPrice?: bigint;
    minPrice?: bigint;
    condition?: Condition;
    minCapacity?: number;
}
export type InquiryId = bigint;
export interface ContactInquiryInput {
    inquiryType: InquiryType;
    name: string;
    email: string;
    message: string;
    phone: string;
}
export type ProductId = bigint;
export interface ContactInquiry {
    id: InquiryId;
    inquiryType: InquiryType;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
    phone: string;
}
export interface Product {
    id: ProductId;
    acType: AcType;
    model: string;
    inStock: boolean;
    originalPrice?: bigint;
    name: string;
    createdAt: Timestamp;
    description: string;
    imageUrl: string;
    brand: string;
    capacityTons: number;
    price: bigint;
    condition: Condition;
}
export enum AcType {
    Split = "Split",
    Window = "Window",
    Inverter = "Inverter"
}
export enum BookingStatus {
    TechnicianAssigned = "TechnicianAssigned",
    Confirmed = "Confirmed",
    Completed = "Completed",
    Pending = "Pending"
}
export enum Condition {
    New = "New",
    Refurbished = "Refurbished"
}
export enum InquiryType {
    ProductQuery = "ProductQuery",
    General = "General",
    ServiceQuery = "ServiceQuery",
    Complaint = "Complaint"
}
export enum ServiceType {
    GasRefill = "GasRefill",
    Repair = "Repair",
    DeepCleaning = "DeepCleaning",
    AnnualMaintenance = "AnnualMaintenance",
    Installation = "Installation"
}
export interface backendInterface {
    addProduct(input: ProductInput): Promise<Product>;
    getBooking(id: BookingId): Promise<ServiceBooking | null>;
    getInquiry(id: InquiryId): Promise<ContactInquiry | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    isAdmin(): Promise<boolean>;
    listAllBookings(): Promise<Array<ServiceBooking>>;
    listAllInquiries(): Promise<Array<ContactInquiry>>;
    listProducts(filter: ProductFilter): Promise<Array<Product>>;
    registerAdmin(): Promise<boolean>;
    removeProduct(id: ProductId): Promise<boolean>;
    submitBooking(input: ServiceBookingInput): Promise<ServiceBooking>;
    submitInquiry(input: ContactInquiryInput): Promise<ContactInquiry>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<ServiceBooking | null>;
    updateProduct(id: ProductId, input: ProductInput): Promise<Product | null>;
}
