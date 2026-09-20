import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { CountryApi } from '../../Apis/country-api';
import { OrderApi } from '../../Apis/order-api';
import { ShoppingCartApi } from '../../Apis/shopping-cart-api';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { ShoppingCartService } from '../../storage/shopping-cart-service';
import { AuthService } from '../../storage/auth-service';
import { CurrencyPipe } from '@angular/common';

import {
  articleNewModel,
  countryModel,
  shopProductModel,
  stateModel
} from '../../Interface';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { SD_Status } from '../../../Utility/SD';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule,MainLoader,BreadCrumbs,CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {

  article = signal<articleNewModel | null>(null);

  countries = signal<countryModel[]>([]);
  states = signal<stateModel[]>([]);
  cartProducts = signal<shopProductModel[]>([]);

  loading = signal<boolean>(true);
  error = signal<string>('');

  checkoutForm = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    phoneNumber: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    emailAddress: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    street: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    town: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    countryId: new FormControl<number | null>(null, {
      validators: [Validators.required]
    }),

    stateId: new FormControl<number | null>(null, {
      validators: [Validators.required]
    }),

    postCode: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  constructor(
    private articleNewApi: ArticleNewApi,
    private countryApi: CountryApi,
    private shoppingCartApi: ShoppingCartApi,
    private shoppingCartService: ShoppingCartService,
    private orderApi: OrderApi,
    private authService: AuthService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getArticle();
    this.getCountries();
    this.getCart();

    this.checkoutForm.controls.countryId.valueChanges.subscribe(countryId => {

      if (countryId) {
        this.getStates(countryId);
      } else {
        this.states.set([]);
      }

      this.checkoutForm.controls.stateId.setValue(null);
    });
  }

  getArticle(): void {
    const template = 'checkout';

    this.articleNewApi.getArticleNewByTemplate(template).subscribe({
      next: response => {
        this.article.set(response.result ?? null);
      },
      error: error => {
        console.error(error);
      }
    });
  }

  getCountries(): void {
    this.countryApi.getCountries().subscribe({
      next: response => {
        this.countries.set(response.result ?? []);
      },
      error: error => {
        console.error(error);
      }
    });
  }

  getStates(countryId: number): void {
    this.countryApi.getStatesByCountryId(countryId).subscribe({
      next: response => {
        this.states.set(response.result ?? []);
      },
      error: error => {
        console.error(error);
      }
    });
  }

  getCart(): void {
    const cartItems = this.shoppingCartService.cartItems();

    this.shoppingCartApi.getCart(cartItems).subscribe({
      next: response => {
        this.cartProducts.set(response.result ?? []);
        this.loading.set(false);
      },
      error: error => {
        console.error(error);
        this.loading.set(false);
      }
    });
  }

  getTotalPrice(): number {
    return this.cartProducts().reduce(
      (total, product) =>
        total +
        (product.productSellingPrice ?? 0) *
        (product.tempProductRequestedQuantity ?? 0),
      0
    );
  }

  submitOrder(): void {

    this.error.set('');

    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const user = this.authService.getLoggedInUser();

    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    const orderDetailsDTO = this.cartProducts().map(product => ({
      shopProductId: product.shopProductId,
      count: product.tempProductRequestedQuantity,
      price: product.productSellingPrice,
      productName: product.productName
    }));

    const formValue = this.checkoutForm.getRawValue();

    const orderData = {
      id: 0,
      createdBy: user.id,
      orderDate: new Date().toISOString(),
      shippingDate: new Date().toISOString(),
      finalOrderTotal: this.getTotalPrice(),
      orderStatus: SD_Status.StatusOrderPlaced,
      paymentDate: new Date().toISOString(),
      transactionId: 'string',
      phoneNumber: formValue.phoneNumber,
      streetAddress: formValue.street,
      city: formValue.town,
      stateId: formValue.stateId,
      postalCode: formValue.postCode,
      fullName: formValue.fullName,
      email: formValue.emailAddress,
      orderDetailsDTO: orderDetailsDTO
    };

    this.loading.set(true);
console.log(orderData);
    this.orderApi.orderInsert(orderData).subscribe({
      next: response => {

        if (response?.isSuccess) {

          this.toastr.success('Ordered Successfully!');

          this.shoppingCartService.clearCart();

          this.router.navigate([
            '/confirmation',
            response.result.orderId
          ]);

        } else {

          this.error.set(
            response?.errorMessages?.[0] ??
            response?.message ??
            'Something went wrong.'
          );

          this.loading.set(false);
        }
      },

      error: error => {

        console.error(error);

        this.error.set(
          error?.error?.errorMessages?.[0] ??
          'Something went wrong while placing the order.'
        );

        this.loading.set(false);
      }
    });
  }
}