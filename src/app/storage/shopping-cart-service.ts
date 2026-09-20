import { Injectable, signal } from '@angular/core';
import { shoppingCartModel } from '../Interface';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartService {

  private storageKey = 'shoppingCart';

  cartItems = signal<shoppingCartModel[]>(
    this.getCartFromStorage()
  );

  private getCartFromStorage(): shoppingCartModel[] {

    const cart = localStorage.getItem(this.storageKey);

    if (!cart) {
      return [];
    }

    try {
      return JSON.parse(cart);
    } catch (error) {
      console.error('Error reading shopping cart:', error);
      return [];
    }
  }

  private saveCartToStorage(items: shoppingCartModel[]) {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );
  }

  setShoppingCart(item: shoppingCartModel) {

    this.cartItems.update(items => {

      const existingItem = items.find(
        cartItem => cartItem.productId === item.productId
      );

      let updatedItems: shoppingCartModel[];

      if (existingItem) {

        updatedItems = items.map(cartItem =>
          cartItem.productId === item.productId
            ? {
                ...cartItem,
                count: (cartItem.count ?? 0) + (item.count ?? 1)
              }
            : cartItem
        );

      } else {

        updatedItems = [...items, item];

      }

      this.saveCartToStorage(updatedItems);

      return updatedItems;
    });
  }

  updateQuantity(productId: number, count: number) {

    this.cartItems.update(items => {

      const updatedItems = items.map(item =>
        item.productId === productId
          ? {
              ...item,
              count: count
            }
          : item
      );

      this.saveCartToStorage(updatedItems);

      return updatedItems;
    });
  }

  removeFromCart(productId: number) {

    this.cartItems.update(items => {

      const updatedItems = items.filter(
        item => item.productId !== productId
      );

      this.saveCartToStorage(updatedItems);

      return updatedItems;
    });
  }

  clearCart() {

    this.cartItems.set([]);

    localStorage.removeItem(this.storageKey);
  }
}