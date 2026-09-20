import { Component,OnInit,signal } from '@angular/core';
import { brandModel } from '../../../../Interface';
import { ActivatedRoute, Router } from '@angular/router';
import { SD_Url } from '../../../../../Utility/SD';
import { BrandApi } from '../../../../Apis/brand-api';

@Component({
  imports: [],
  selector: 'app-brand-section',
  styleUrl: './brand-section.css',
  templateUrl: './brand-section.html',
})
export class BrandSection implements OnInit {
    SD_Url=SD_Url;
  
    brands = signal<brandModel[]>([]);
  
    constructor(private brandApi:BrandApi) {}
      ngOnInit() {
    this.getBrands();
  }

  getBrands() {
    this.brandApi.getBrands().subscribe({
      next: (response) => {
        this.brands.set(response.result ?? []);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}
