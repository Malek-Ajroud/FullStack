import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CartService } from '../shared/cart.service';
import { Produit } from '../shared/produit.modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {

  cartItems: Produit[] = [];
  private destroy$ = new Subject<void>();

  constructor(private cartService: CartService, private router: Router) { }

  ngOnInit(): void {
    this.cartService.cart$.pipe(takeUntil(this.destroy$)).subscribe(items => {
      this.cartItems = items;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  removeFromCart(productId: string): void {
    this.cartService.removeFromCart(productId);
    alert('Produit retiré du panier!');
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + item.price, 0);
  }

  checkout(): void {
    alert('Commande passée! Merci pour votre achat.');
    this.cartService.clearCart();
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  trackByProductId(index: number, product: Produit): string {
    return product.id;
  }
}
