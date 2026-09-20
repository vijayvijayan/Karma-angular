import { Component, OnInit, signal } from '@angular/core';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { articleNewModel } from '../../Interface';
import { ArticleNewApi } from '../../Apis/article-new-api';
import { ToastrService } from '@openng/ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthApi } from '../../Apis/auth-api';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { SD_Roles } from '../../../Utility/SD';

@Component({
  imports: [
    BreadCrumbs,
    ReactiveFormsModule
  ],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register implements OnInit {

  article = signal<articleNewModel | null>(null);

  constructor(
    private authApi: AuthApi,
    private articleNewApi: ArticleNewApi,
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.getArticleNew();
  }

  getArticleNew() {

    const template =
      this.route.snapshot.url[0]?.path ?? '';

    this.articleNewApi.getArticleNewByTemplate(template).subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  registerForm = new FormGroup({

    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    userName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    role: new FormControl(SD_Roles.CUSTOMER, {
      nonNullable: true
    })

  });


  saveRegister() {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const registerData =
      this.registerForm.getRawValue();

    this.authApi.registerUser(registerData).subscribe({

      next: (response) => {

        console.log(response);

        this.toastr.success(
          'Registration successful!'
        );

        this.router.navigate(['/login']);
      },

      error: (error) => {

        console.error(error);

        this.toastr.error(
          'Error Occurred!'
        );

      }

    });
  }
}