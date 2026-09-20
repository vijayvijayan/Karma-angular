import { Component,OnInit,signal } from '@angular/core';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { Router, RouterLink } from '@angular/router';
import { articleNewModel } from '../../Interface';
import { ArticleNewApi } from '../../Apis/article-new-api';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { ContactApi } from '../../Apis/contact-api';
import { ToastrService } from '@openng/ngx-toastr';
import { ActivatedRoute } from '@angular/router';


@Component({
  imports: [BreadCrumbs,RouterLink,ReactiveFormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs implements OnInit {
article = signal<articleNewModel | null>(null);

  constructor(private contactApi:ContactApi, private articleNewApi: ArticleNewApi,private toastr: ToastrService,private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.getArticleNew();
  }

  getArticleNew() {
    const template = this.route.snapshot.url[0]?.path; 
    this.articleNewApi.getArticleNewByTemplate(template).subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  contactForm = new FormGroup({
  // id: new FormControl<number>(0, { nonNullable: true }),

  name: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),

  email: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),

  subject: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),
  message: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),
});
  saveContact() {
  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return;
  }

  const contactVals = this.contactForm.getRawValue();

  const formData = new FormData();

  formData.append('Name', contactVals.name);
  formData.append('Email', contactVals.email);
  formData.append('Subject', contactVals.subject);
  formData.append('Message', contactVals.message);

  this.contactApi.createContact(formData).subscribe({
    next: (response) => {
      console.log(response);
      this.toastr.success('Submitted successfully!');
      this.router.navigate(['/thankyou']);
    },
    error: (error) => {
      console.error(error);
      this.toastr.error('Error Occurred!');
    }
  });
}

}
