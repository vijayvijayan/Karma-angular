import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { ShoppingCartApi } from '../../Apis/shopping-cart-api';
import { ShoppingCartService } from '../../storage/shopping-cart-service'; 


import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';

import { articleNewModel, shopProductModel } from '../../Interface';
import { SD_Url } from '../../../Utility/SD';


@Component({
  imports: [
    RouterLink,
    BreadCrumbs,
    MainLoader
  ],
  selector: 'app-shopping-cart',
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html'
})
export class ShoppingCart implements OnInit {

  article = signal<articleNewModel | null>(null);

  cartProducts = signal<shopProductModel[]>([]);

  loading = signal<boolean>(true);

  SD_Url = SD_Url;

  constructor(
    private articleNewApi: ArticleNewApi,
    private shoppingCartApi: ShoppingCartApi,
    private shoppingCartService: ShoppingCartService
  ) {}

  ngOnInit() {
    this.getArticleNew();
    this.getCart();
  }

  getArticleNew() {

    const template = 'cart';

    this.articleNewApi.getArticleNewByTemplate(template).subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  getCart() {

    const cartItems = this.shoppingCartService.cartItems();

    this.shoppingCartApi.getCart(cartItems).subscribe({
      next: (response) => {

        console.log('Cart:', response);

        this.cartProducts.set(response.result ?? []);

        this.loading.set(false);
      },
      error: (error) => {

        console.error(error);

        this.loading.set(false);
      }
    });
  }

  removeItem(productId: number | undefined) {

    if (productId === undefined) {
      return;
    }

    this.shoppingCartService.removeFromCart(productId);

    this.getCart();
  }

  getTotalPrice(): number {

    return this.cartProducts().reduce((sum, item) => {

      return sum +
        (item.productSellingPrice ?? 0) *
        (item.tempProductRequestedQuantity ?? 0);

    }, 0);
  }
}