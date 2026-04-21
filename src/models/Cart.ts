import type { Product } from "./Product";
import type { CartItem } from "./CartItem";

export class Cart {
  items: CartItem[] = [];

  addItem(product: Product) {
    const item = this.items.find(i => i.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeItem(product: Product) {
    this.items = this.items.filter(
      i => i.product.id !== product.id
    );
  }

  getTotalItems(): number {
    return this.items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  getTotalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }
}