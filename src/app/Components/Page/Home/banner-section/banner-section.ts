import { Component,AfterViewInit } from '@angular/core';

declare var $:any;

@Component({
  imports: [],
  selector: 'app-banner-section',
  styleUrl: './banner-section.css',
  templateUrl: './banner-section.html',
})
export class BannerSection implements AfterViewInit {
 ngAfterViewInit(): void {

    if ($('.active-banner-slider').hasClass('owl-loaded')) {
      $('.active-banner-slider')
        .trigger('destroy.owl.carousel')
        .removeClass('owl-loaded');

      $('.active-banner-slider')
        .find('.owl-stage-outer')
        .children()
        .unwrap();
    }

    $('.active-banner-slider').owlCarousel({
      items: 1,
      autoplay: false,
      autoplayTimeout: 5000,
      loop: true,
      nav: true,
      navText: [
        "<img src='img/banner/prev.png'>",
        "<img src='img/banner/next.png'>"
      ],
      dots: false
    });

  }
}
