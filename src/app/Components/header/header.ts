import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { MenuApi } from '../../Apis/menu-api';
import { AuthService } from '../../storage/auth-service';
import { ShoppingCartService } from '../../storage/shopping-cart-service';

import { MainLoader } from '../Page/main-loader/main-loader';

import { menuModel } from '../../Interface';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MainLoader
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {

  menuItems = signal<menuModel[]>([]);

  loading = signal<boolean>(true);

  constructor(
    private menuApi: MenuApi,
    public authService: AuthService,
    public shoppingCartService: ShoppingCartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.getMenu();
  }

  getMenu() {

    this.menuApi.getMenu().subscribe({
      next: (response) => {

        this.menuItems.set(response.result ?? []);

        this.loading.set(false);

        // Wait until Angular has rendered the header
        // before running the existing jQuery logic.
        this.initializeHeader();
      },

      error: (error) => {

        console.error(error);

        this.loading.set(false);
      }
    });
  }

  initializeHeader() {

    setTimeout(() => {

      const $ = (window as any).$;

      if (!$) {
        console.error('jQuery is not available');
        return;
      }

      // Hide search box initially
      // $('#search_input_box').hide();

      // Sticky header
      $('.sticky-header').sticky();

      // Search
      // $('#search')
      //   .off('click')
      //   .on('click', () => {

      //     $('#search_input_box').slideToggle();
      //     $('#search_input').focus();

      //   });

      // Close search
      // $('#close_search')
      //   .off('click')
      //   .on('click', () => {

      //     $('#search_input_box').slideUp(500);

      //   });

      // Dropdown hover
      $('.navbar-nav li.dropdown')
        .off('mouseenter mouseleave')
        .on('mouseenter', function (this: HTMLElement) {

          $(this)
            .find('.dropdown-menu')
            .stop(true, true)
            .fadeIn(300);

        })
        .on('mouseleave', function (this: HTMLElement) {

          $(this)
            .find('.dropdown-menu')
            .stop(true, true)
            .fadeOut(300);

        });

    }, 0);
  }

  getSubMenuItems(parentId: number): menuModel[] {

    return this.menuItems().filter(
      item => item.parentId === parentId
    );
  }

  handleLogout() {

    this.authService.logout();

    this.router.navigate(['/login']);
  }
}