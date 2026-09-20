import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';
import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { BlogCard } from '../../Components/Page/blog-card/blog-card';

import { ArticleNewApi } from '../../Apis/article-new-api';
import { BlogApi } from '../../Apis/blog-api';

import { articleNewModel, blogModel, blogTypeModel } from '../../Interface';
import { SD_Url } from '../../../Utility/SD';

@Component({
  imports: [
    BreadCrumbs,
    MainLoader,
    BlogCard
  ],
  selector: 'app-blog',
  styleUrl: './blog.css',
  templateUrl: './blog.html',
})
export class Blog implements OnInit {

  article = signal<articleNewModel | null>(null);

  blogTypes = signal<blogTypeModel[]>([]);
  blogs = signal<blogModel[]>([]);

  page = signal<number>(1);
  blogTypeId = signal<number>(0);

  pageSize = 10;
  totalPages = signal<number>(0);

  loading = signal<boolean>(false);

  SD_Url = SD_Url;

  constructor(
    private articleNewApi: ArticleNewApi,
    private blogApi: BlogApi,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.getArticleNew();
    this.getBlogType();
    this.getBlogs();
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

  getBlogType() {

    this.blogApi.getBlogType().subscribe({
      next: (response) => {
        this.blogTypes.set(response.result ?? []);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  getBlogs() {

    this.loading.set(true);

    this.blogApi.getBlogPagination(
      this.blogTypeId(),
      this.page(),
      this.pageSize
    ).subscribe({
      next: (response) => {

        this.blogs.set(response.blogs ?? []);

        const totalCount = response.totalCount ?? 0;
        const responsePageSize = response.pageSize ?? this.pageSize;

        this.totalPages.set(
          Math.ceil(totalCount / responsePageSize)
        );

        this.loading.set(false);
      },
      error: (error) => {

        console.error(error);
        this.loading.set(false);

      }
    });
  }

  handleFilterWithBlogType(blogTypeId: number) {

    this.blogTypeId.set(blogTypeId);
    this.page.set(1);

    this.getBlogs();
  }

  previousPage() {

    if (this.page() > 1) {
      this.page.update(page => page - 1);
      this.getBlogs();
    }
  }

  nextPage() {

    if (this.page() < this.totalPages()) {
      this.page.update(page => page + 1);
      this.getBlogs();
    }
  }

  goToPage(page: number) {

    this.page.set(page);
    this.getBlogs();
  }

  getPages(): number[] {

    return Array.from(
      { length: this.totalPages() },
      (_, i) => i + 1
    );
  }
}