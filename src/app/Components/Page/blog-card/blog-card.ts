import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { blogModel } from '../../../Interface';
import { SD_Url } from '../../../../Utility/SD';

@Component({
  imports: [RouterLink],
  selector: 'app-blog-card',
  styleUrl: './blog-card.css',
  templateUrl: './blog-card.html',
})
export class BlogCard {

  blogItem = input<blogModel>();

  SD_Url = SD_Url;

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-GB');
  }
}