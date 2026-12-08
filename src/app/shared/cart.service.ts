import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Produit } from './produit.modal';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: Produit[] = [];
  private cartSubject = new BehaviorSubject<Produit[]>([]);
  cart$ = this.cartSubject.asObservable();

  constructor() { }

  addToCart(product: Produit): void {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    if (!existingItem) {
      this.cartItems.push(product);
      this.cartSubject.next([...this.cartItems]);
    }
  }

  removeFromCart(productId: string): void {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.cartSubject.next([...this.cartItems]);
  }

  getCartItems(): Produit[] {
    return [...this.cartItems];
  }

  getTotalItems(): number {
    return this.cartItems.length;
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }
}
