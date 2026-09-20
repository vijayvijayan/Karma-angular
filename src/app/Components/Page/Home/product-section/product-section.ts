import { Component ,AfterViewInit, OnInit, signal} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { shopProductModel } from '../../../../Interface';
import { ShopProductApi } from '../../../../Apis/shop-product-api';
import { SD_Url } from '../../../../../Utility/SD';

// declare var $:any;
@Component({
  imports: [RouterLink],
  selector: 'app-product-section',
  styleUrl: './product-section.css',
  templateUrl: './product-section.html',
})
export class ProductSection implements OnInit  {
  products = signal<shopProductModel[]>([]);
    SD_Url=SD_Url;
    constructor(private shopProductApi: ShopProductApi,private router: Router) {}
  
    ngAfterViewInit() {
  console.log('View initialized');
}
    ngOnInit() {
      this.getShopProducts();
    }
  
 getShopProducts() {
  this.shopProductApi.getshopProduct(0, 0).subscribe({
    next: (response) => {
      this.products.set(response.result ?? []);
      console.log(response.result);

      // setTimeout(() => {
      //   this.initOwlCarousel();
      // });

    },
    error: (error) => {
      console.error(error);
    }
  });
}

//     initOwlCarousel() {
//   const $slider = $('.single-product-slider.owl-carousel');

//   if ($slider.hasClass('owl-loaded')) {
//     $slider.trigger('destroy.owl.carousel');
//     $slider.removeClass('owl-loaded');
//     $slider.find('.owl-stage-outer').children().unwrap();
//   }

//   $slider.owlCarousel({
//     items: 4,
//     loop: true,
//     margin: 30,
//     nav: true,
//     dots: false,
//     responsive: {
//       0: { items: 1 },
//       768: { items: 2 },
//       992: { items: 4 }
//     }
//   });
// }

}
