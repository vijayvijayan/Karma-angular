import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';

import { MenuApi } from '../../Apis/menu-api';
import { SubscribeApi } from '../../Apis/subscribe-api';

import { MainLoader } from '../Page/main-loader/main-loader';

import { menuModel } from '../../Interface';

@Component({
  selector: 'app-footer',
  imports: [
    RouterLink,
    MainLoader
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer implements OnInit {

  menuItems = signal<menuModel[]>([]);

  loading = signal<boolean>(true);

  email = signal<string>('');

  emailError = signal<string>('');

  processing = signal<boolean>(false);
  currentYear = new Date().getFullYear();

  constructor(
    private menuApi: MenuApi,
    private subscribeApi: SubscribeApi,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.getMenu();
  }

  getMenu(): void {

    this.menuApi.getMenu().subscribe({
      next: response => {

        this.menuItems.set(
          response.result ?? []
        );

        this.loading.set(false);
      },

      error: error => {

        console.error(error);

        this.loading.set(false);
      }
    });
  }

  getFooterMenu(): menuModel[] {

    return this.menuItems().filter(
      item => item.showInFooter === true
    );
  }

  handleSubscribeInput(event: Event): void {

    const input = event.target as HTMLInputElement;

    this.email.set(input.value);

    this.emailError.set('');
  }

  handleSubmit(event: Event): void {

    event.preventDefault();

    const email = this.email().trim();

    // Required validation
    if (email === '') {

      this.emailError.set('Enter Email Id');

      return;
    }

    // Same validation logic as React
    if (!email.includes('@')) {

      this.emailError.set('Invalid Email Id');

      return;
    }

    this.emailError.set('');

    this.processing.set(true);

    const contactDetails = {
      emailId: email
    };

    this.subscribeApi.createSubscribe(contactDetails).subscribe({

      next: response => {

        console.log(response);

        if (response?.isSuccess === true) {

          this.toastr.success(
            'Subscribed Successfully!'
          );

          this.emailError.set(
            'Subscribed Successfully'
          );

          this.email.set('');

        }
        else if (response?.statusCode === 302) {

          this.toastr.error(
            'Already Subscribed!'
          );

          this.emailError.set(
            'Already Subscribed'
          );

        }
        else {

          this.toastr.error(
            'Error Occurred!'
          );

          this.emailError.set(
            'Error Occurred'
          );
        }

        this.processing.set(false);
      },

      error: error => {

        console.error(
          'Error during submission',
          error
        );

        this.toastr.error(
          'Error Occurred!'
        );

        this.emailError.set(
          'Error Occurred'
        );

        this.processing.set(false);
      }
    });
  }
}