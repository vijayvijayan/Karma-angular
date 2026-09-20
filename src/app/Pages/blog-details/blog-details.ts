import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { BlogCommentCard } from '../../Components/Page/blog-comment-card/blog-comment-card';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { BlogApi } from '../../Apis/blog-api';

import { blogModel, articleNewModel } from '../../Interface';

import { SD_Url } from '../../../Utility/SD';
import { ToastrService } from '@openng/ngx-toastr';

@Component({
  imports: [
    BreadCrumbs,
    MainLoader,
    BlogCommentCard,
    RouterLink,
    ReactiveFormsModule
  ],
  selector: 'app-blog-details',
  styleUrl: './blog-details.css',
  templateUrl: './blog-details.html',
})
export class BlogDetails implements OnInit {

  article = signal<articleNewModel | null>(null);

  blogData = signal<any[]>([]);
  comments = signal<any[]>([]);

  blogItem = signal<any | null>(null);
  prevBlogItem = signal<any | null>(null);
  nextBlogItem = signal<any | null>(null);

  blogId = signal<number>(0);

  loading = signal<boolean>(true);

  senderName = signal<string>('');
  selectedParentId = signal<number>(0);

  commentForm = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    emailId: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),

    subject: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  SD_Url = SD_Url;

  constructor(
    private route: ActivatedRoute,
    private articleNewApi: ArticleNewApi,
    private blogApi: BlogApi,
    private toastr: ToastrService
  ) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('blogId');

    this.blogId.set(
      id && id !== '' ? Number(id) : 0
    );

    this.getArticleNew();
    this.getBlog();
    this.getComments();
  }

  getArticleNew() {

    const template = this.route.snapshot.url[0]?.path ?? '';

    this.articleNewApi.getArticleNewByTemplate(template).subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  getBlog() {

    this.blogApi.getBlogItemWithNextPrev(this.blogId()).subscribe({
      next: (response) => {

        const result = response.result ?? [];

        this.blogData.set(result);

        this.blogItem.set(
          result.find((item: any) =>
            item.blogId === this.blogId()
          ) ?? null
        );

        this.prevBlogItem.set(
          result.find((item: any) =>
            item.blogId < this.blogId()
          ) ?? null
        );

        this.nextBlogItem.set(
          result.find((item: any) =>
            item.blogId > this.blogId()
          ) ?? null
        );

        this.checkLoading();

      },
      error: (error) => {
        console.error(error);
        this.checkLoading();
      }
    });
  }

  getComments() {

    this.blogApi.getBlogCommentsUsingParentId(
      0,
      this.blogId()
    ).subscribe({
      next: (response) => {

        this.comments.set(response ?? []);

        this.checkLoading();

      },
      error: (error) => {
        console.error(error);
        this.checkLoading();
      }
    });
  }

  checkLoading() {
    this.loading.set(false);
  }

  handleReply(senderName: string, commentId: number) {

    this.senderName.set(senderName);
    this.selectedParentId.set(commentId);

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }

  saveComment() {

    if (this.commentForm.invalid) {

      this.commentForm.markAllAsTouched();

      return;
    }

    const values = this.commentForm.getRawValue();

    const commentData = {
      blogId: this.blogId(),
      senderName: values.fullName,
      emailId: values.emailId,
      subject: values.subject,
      message: values.message,
      parentId: this.selectedParentId(),
      createdDate: new Date().toISOString(),
      replyCount: 0
    };

    this.blogApi.blogCommentInsert(commentData).subscribe({

      next: (response) => {

        console.log(response);

        this.toastr.success('Submitted Successfully.');

        this.commentForm.reset();

        this.senderName.set('');
        this.selectedParentId.set(0);

        this.getComments();
      },

      error: (error) => {

        console.error(error);

        const message =
          error?.error?.errorMessages?.[0] ??
          'Error occurred while submitting the comment.';

        this.toastr.error(message);
      }

    });
  }
}