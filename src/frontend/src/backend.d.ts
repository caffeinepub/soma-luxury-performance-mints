import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    benefits: Array<string>;
    certifications: Array<string>;
    priceInr: bigint;
    ingredients: Array<Ingredient>;
    usageTiming: string;
}
export type ProductId = bigint;
export interface Ingredient {
    function: string;
    name: string;
    origin: string;
}
export interface backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
    addProduct(product: Product, stock: bigint): Promise<void>;
    decreaseStock(productID: bigint, quantity: bigint): Promise<boolean>;
    getProductById(id: ProductId): Promise<Product | null>;
    getStock(productID: ProductId): Promise<bigint>;
}
