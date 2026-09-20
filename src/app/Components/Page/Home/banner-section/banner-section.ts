import { AfterViewInit, Component, OnInit, signal } from '@angular/core';
import { HomePageBannerApi } from '../../../../Apis/home-page-banner-api';
import { homePageBannerModel } from '../../../../Interface';
import { SD_Url } from '../../../../../Utility/SD';
import { MainLoader } from '../../main-loader/main-loader';

@Component({
  selector: 'app-banner-section',
  imports: [MainLoader],
  templateUrl: './banner-section.html',
  styleUrl: './banner-section.css'
})
export class BannerSection implements OnInit {

  banners = signal<homePageBannerModel[]>([]);
  loading = signal(true);

  SD_Url = SD_Url;

  constructor(
    private homePageBannerApi: HomePageBannerApi
  ) {}

  ngOnInit(): void {
    this.getHomePageBanners();
  }

//   ngAfterViewInit(): void {
//   this.initializeCarousel();
// }

private initializeCarousel(): void {
  const $ = (window as any).$;

  if (!$) {
    return;
  }

  const $slider = $('.active-banner-slider');

  if ($slider.length === 0) {
    return;
  }

  if ($slider.hasClass('owl-loaded')) {
    $slider.trigger('destroy.owl.carousel');
  }

  $slider.owlCarousel({
    items: 1,
    loop: true,
    autoplay: false,
    nav: true,
    navText: [
      "<img src='img/banner/prev.png'>",
      "<img src='img/banner/next.png'>"
    ],
    dots: false
  });
}

  getHomePageBanners(): void {
  this.homePageBannerApi.getHomePageBanners().subscribe({
    next: (response) => {
      this.banners.set(response.result ?? []);
      this.loading.set(false);

      setTimeout(() => {
        this.initializeCarousel();
      });
    },
    error: (error) => {
      console.error('Error loading homepage banners:', error);
      this.loading.set(false);
    }
  });
}
}