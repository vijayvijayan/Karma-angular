import { Component  } from '@angular/core';
import { BrandSection, FeaturesSection, CategorySection, ProductSection, ExclusiveDealSection, RelatedProductSection, BannerSection } from '../../Components';


@Component({
  imports: [BrandSection, FeaturesSection, CategorySection, ProductSection, ExclusiveDealSection, RelatedProductSection, BannerSection],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home 
{
     
}
