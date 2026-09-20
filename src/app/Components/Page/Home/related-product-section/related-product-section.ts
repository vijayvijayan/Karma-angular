import { Component, OnInit, signal } from '@angular/core';
import { dealProductModel } from '../../../../Interface';
import { DealApi } from '../../../../Apis/deal-api';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SD_Url } from '../../../../../Utility/SD';

@Component({
  imports: [RouterLink],
  selector: 'app-related-product-section',
  styleUrl: './related-product-section.css',
  templateUrl: './related-product-section.html',
})
export class RelatedProductSection implements OnInit{

  SD_Url=SD_Url;

  dealProducts = signal<dealProductModel[]>([]);

  constructor(private dealApi:DealApi) {}

  ngOnInit() {
    this.getDealProducts();
  }

  getDealProducts() {
    this.dealApi.getDeal(3).subscribe({
      next: (response) => {
        this.dealProducts.set(response.result ?? []);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}
