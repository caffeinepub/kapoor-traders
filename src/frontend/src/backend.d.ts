import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Booking {
    id: bigint;
    customerName: string;
    customerPhone: string;
    productId: bigint;
    quantity: bigint;
    totalPrice: bigint;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    price: bigint;
}
export interface backendInterface {
    createBooking(customerName: string, customerPhone: string, productId: bigint, quantity: bigint): Promise<Booking>;
    getBooking(bookingId: bigint): Promise<Booking | null>;
    getProductCatalog(): Promise<Array<Product>>;
}
