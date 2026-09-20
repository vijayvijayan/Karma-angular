import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { OrderApi } from '../../Apis/order-api';

import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { DecimalPipe,DatePipe } from '@angular/common';

import { articleNewModel } from '../../Interface';

@Component({
  selector: 'app-confirmation',
  imports: [
    BreadCrumbs,
    MainLoader,
    DecimalPipe,
    DatePipe
  ],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation implements OnInit {

  article = signal<articleNewModel | null>(null);

  orderData = signal<any | null>(null);

  loading = signal<boolean>(true);

  orderId = signal<number>(0);

  private articleLoaded = false;
  private orderLoaded = false;

  constructor(
    private route: ActivatedRoute,
    private articleNewApi: ArticleNewApi,
    private orderApi: OrderApi
  ) {}

  ngOnInit(): void {

    const orderIdParam =
      this.route.snapshot.paramMap.get('orderId');

    if (orderIdParam) {
      this.orderId.set(Number(orderIdParam));
    }

    this.getArticle();
    this.getOrder();
  }

  getArticle(): void {

    const template = 'confirmation';

    this.articleNewApi
      .getArticleNewByTemplate(template)
      .subscribe({
        next: response => {
          this.article.set(response.result ?? null);
          this.articleLoaded = true;
          this.checkLoading();
        },

        error: error => {
          console.error(error);
          this.articleLoaded = true;
          this.checkLoading();
        }
      });
  }

  getOrder(): void {

    const id = this.orderId();

    if (!id) {
      this.orderLoaded = true;
      this.checkLoading();
      return;
    }

    this.orderApi
      .getOrderByOrderId(id)
      .subscribe({
        next: response => {

          console.log(response.result);

          this.orderData.set(
            response.result ?? null
          );

          this.orderLoaded = true;
          this.checkLoading();
        },

        error: error => {
          console.error(error);
          this.orderLoaded = true;
          this.checkLoading();
        }
      });
  }

  private checkLoading(): void {

    if (this.articleLoaded && this.orderLoaded) {
      this.loading.set(false);
    }
  }
}