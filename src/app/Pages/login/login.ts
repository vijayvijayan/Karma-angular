import { Component, OnInit, signal } from '@angular/core';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { articleNewModel } from '../../Interface';
import { AuthApi } from '../../Apis/auth-api';
import { ArticleNewApi } from '../../Apis/article-new-api';
import { ToastrService } from '@openng/ngx-toastr';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SD_Roles } from '../../../Utility/SD';
import { jwtDecode } from 'jwt-decode';
import { AuthService } from '../../storage/auth-service';
import { userModel } from '../../Interface';

@Component({
  imports: [BreadCrumbs, RouterLink,ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  article = signal<articleNewModel | null>(null);
  constructor(
    private authApi: AuthApi,
    private articleNewApi: ArticleNewApi,
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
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

  loginForm = new FormGroup({
    
    userName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

  });

  loginUser() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData =this.loginForm.getRawValue();

    this.authApi.loginUser(loginData).subscribe({

      next: (response) => {

        console.log(response);
        
        this.toastr.success(
          'Logged in successful!'
        );
const token = response.result?.token;

if (token) {
  const user = jwtDecode<userModel>(token);

  console.log(user);

  localStorage.setItem('token', token);

  // save logged-in user
  
   this.authService.setLoggedInUser({
    fullName: user.fullName,
    id: user.id,
    email: user.email,
    role: user.role
  });

  this.router.navigate(['/']);
}
      this.router.navigate(['/shopproduct']);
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
