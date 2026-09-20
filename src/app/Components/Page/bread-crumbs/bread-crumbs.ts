import { Component, input  } from '@angular/core';
import { articleNewModel } from '../../../Interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-bread-crumbs',
  styleUrl: './bread-crumbs.css',
  templateUrl: './bread-crumbs.html',
})
export class BreadCrumbs {
  article = input <articleNewModel | null>(null);
}
