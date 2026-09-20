import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { articleNewModel, shopProductModel } from '../../Interface';
import { shopCategoryModel } from '../../Interface';
import { shopSubCategoryModel } from '../../Interface';

import { ShopProductApi } from '../../Apis/shop-product-api';

import { SD_Url } from '../../../Utility/SD';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { ArticleNewApi } from '../../Apis/article-new-api';


@Component({
  imports: [RouterLink, BreadCrumbs],
  selector: 'app-shop-product',
  styleUrl: './shop-product.css',
  templateUrl: './shop-product.html',
})
export class ShopProduct implements OnInit {
article = signal<articleNewModel | null>(null);
  products = signal<shopProductModel[]>([]);
  categories = signal<shopCategoryModel[]>([]);
  subCategories = signal<shopSubCategoryModel[]>([]);

  page = signal<number>(1);
  pageSize = signal<number>(12);
  sort = signal<string>('default');

  subCategoryId = signal<number>(0);

  totalPages = signal<number>(0);

  SD_Url = SD_Url;

  constructor(
    private shopProductApi: ShopProductApi,
    private route: ActivatedRoute,
    private router: Router,
    private articleNewApi: ArticleNewApi
  ) {}

  ngOnInit() {
    this.getArticleNew();
     this.getShopCategories();
    this.getShopSubCategories();
     this.route.paramMap.subscribe(params => {
    const id = params.get('subCategoryId');

    this.subCategoryId.set(
      id && id !== '' ? Number(id) : 0
    );

    this.page.set(1);
    this.getShopProducts();
  });

  }

  getArticleNew() {
    this.articleNewApi.getArticleNewByTemplate("ShopProduct").subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  getShopCategories() {

    this.shopProductApi.getShopCategories().subscribe({
      next: (response) => {

        this.categories.set(response.result ?? []);

        console.log('Categories:', response.result);
      },

      error: (error) => {
        console.error(error);
      }
    });
  }


  getShopSubCategories() {

    this.shopProductApi.getShopSubCategories().subscribe({
      next: (response) => {

        this.subCategories.set(response.result ?? []);

        console.log('Sub Categories:', response.result);
      },

      error: (error) => {
        console.error(error);
      }
    });
  }


 getShopProducts() {
  this.shopProductApi.getShopProductPagination({
    subCategoryId: this.subCategoryId(),
    page: this.page(),
    pageSize: this.pageSize(),
    sort: this.sort()
  }).subscribe({
    next: (response) => {

      console.log('Products:', response);

      this.products.set(response.products ?? []);

      const totalCount = response.totalCount ?? 0;
      const responsePageSize = response.pageSize ?? this.pageSize();

      this.totalPages.set(
        Math.ceil(totalCount / responsePageSize)
      );
    },

    error: (error) => {
      console.error('Product API Error:', error);
    }
  });
}


  handleFilterWithSort(value: string) {

    this.sort.set(value);
    this.page.set(1);

    this.getShopProducts();
  }


  handleFilterWithPageSize(value: string) {

    this.pageSize.set(Number(value));
    this.page.set(1);

    this.getShopProducts();
  }


  previousPage() {

    if (this.page() > 1) {

      this.page.update(page => page - 1);

      this.getShopProducts();
    }
  }


  nextPage() {

    if (this.page() < this.totalPages()) {

      this.page.update(page => page + 1);

      this.getShopProducts();
    }
  }


  goToPage(page: number) {

    this.page.set(page);

    this.getShopProducts();
  }


  getPages(): number[] {

    return Array.from(
      { length: this.totalPages() },
      (_, i) => i + 1
    );
  }


  getSubCategories(categoryId: number): shopSubCategoryModel[] {

    return this.subCategories().filter(
      item => item.shopCategoryId === categoryId
    );
  }

}