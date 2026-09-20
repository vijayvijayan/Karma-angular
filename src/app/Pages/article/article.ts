import { Component, OnInit, signal } from '@angular/core';
import { ToastrService } from '@openng/ngx-toastr';
import { ArticleNewApi } from '../../Apis/article-new-api';
import { ActivatedRoute, Router } from '@angular/router';
import { articleNewModel } from '../../Interface';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';

@Component({
  imports: [BreadCrumbs],
  selector: 'app-article',
  styleUrl: './article.css',
  templateUrl: './article.html',
})
export class Article implements OnInit {
  article = signal<articleNewModel | null>(null);
  constructor(private articleNewApi: ArticleNewApi,private toastr: ToastrService,private router: Router,private route:ActivatedRoute) {}
    ngOnInit() {
    this.getArticleNew();
  }

  getArticleNew() {
    const menuId = this.route.snapshot.paramMap.get('menuId');
    const menuIdFormatted = menuId ? Number(menuId) : 0;
    this.articleNewApi.getArticleNewByMenuId(menuIdFormatted).subscribe({
      next: (response) => {
        this.article.set(response.result ?? null);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

}
