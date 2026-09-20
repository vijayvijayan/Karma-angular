import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { OrderApi } from '../../Apis/order-api';

import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { TrackingIndicator } from '../../Components/Page/tracking-indicator/tracking-indicator';

import { articleNewModel } from '../../Interface';
import { SD_Status } from '../../../Utility/SD';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-tracking',
  imports: [
    FormsModule,
    BreadCrumbs,
    MainLoader,
    TrackingIndicator,
    DatePipe
  ],
  templateUrl: './tracking.html',
  styleUrl: './tracking.css'
})
export class Tracking implements OnInit {

  article = signal<articleNewModel | null>(null);

  orderId = signal<string>('');

  emailId = signal<string>('');

  trackingResult = signal<any | null>(null);

  postback = signal<boolean>(false);

  loading = signal<boolean>(false);

  error = signal<string>('');

  SD_Status = SD_Status;

  constructor(
    private articleNewApi: ArticleNewApi,
    private orderApi: OrderApi
  ) {}

  ngOnInit(): void {
    this.getArticle();
  }

  getArticle(): void {

    const template = 'tracking';

    this.articleNewApi
      .getArticleNewByTemplate(template)
      .subscribe({
        next: response => {
          this.article.set(response.result ?? null);
        },

        error: error => {
          console.error(error);
        }
      });
  }

  handleTracking(event: Event): void {

    event.preventDefault();

    this.error.set('');

    if (!this.handleValidation()) {
      return;
    }

    this.loading.set(true);

    this.orderApi
      .getTrackingResult(
        Number(this.orderId()),
        this.emailId()
      )
      .subscribe({

        next: response => {

          this.trackingResult.set(
            response?.result ?? null
          );

          this.postback.set(true);

          this.loading.set(false);
        },

        error: error => {

          console.error(error);

          this.trackingResult.set(null);

          this.postback.set(true);

          this.loading.set(false);
        }

      });
  }

  handleValidation(): boolean {

    let isValid = true;

    if (this.orderId().trim() === '') {
      isValid = false;
    }

    if (this.emailId().trim() === '') {
      isValid = false;
    }

    return isValid;
  }
}