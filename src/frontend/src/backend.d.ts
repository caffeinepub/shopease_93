import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CartItemWithProduct {
    quantity: bigint;
    product: Product;
    subtotal: number;
}
export interface Product {
    id: bigint;
    inStock: boolean;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    rating: number;
    isNew: boolean;
    price: number;
    reviewCount: bigint;
}
export interface backendInterface {
    addToCart(cartKey: string, productId: bigint, quantity: bigint): Promise<void>;
    clearCart(cartKey: string): Promise<void>;
    getCart(cartKey: string): Promise<Array<CartItemWithProduct>>;
    getCartTotal(cartKey: string): Promise<number>;
    getProduct(id: bigint): Promise<Product>;
    listProducts(): Promise<Array<Product>>;
    removeFromCart(cartKey: string, productId: bigint): Promise<void>;
    updateCartItemQuantity(cartKey: string, productId: bigint, newQuantity: bigint): Promise<void>;
}
