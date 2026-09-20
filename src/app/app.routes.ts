import { Routes } from '@angular/router';
import { Confirmation, ContactUs, Home, PageNotFound, ShoppingCart, ShopProduct, Tracking} from './Pages';
import { Thankyou } from './Pages/thankyou/thankyou';
import { ProductDetails } from './Pages/product-details/product-details';
import { Article } from './Pages/article/article';
import { Register } from './Pages/register/register';
import { Login } from './Pages/login/login';
import { Blog } from './Pages/blog/blog';
import { BlogDetails } from './Pages/blog-details/blog-details';
import { Checkout } from './Pages/checkout/checkout';


export const routes: Routes = [
    {path:'',component:Home},
    {path:'thankyou',component:Thankyou},
    {path:'productdetails/:shopProductId',component:ProductDetails},
    {path:'article/:menuId',component:Article},
    {path:'register',component:Register},
     {path:'blog',component:Blog},
     {path:'blogdetails/:blogId',component:BlogDetails},
    {path:'login',component:Login},
    {path:'cart',component:ShoppingCart},
    {path:'checkout',component:Checkout},
     {path:'confirmation/:orderId',component:Confirmation},
     {path:'tracking',component:Tracking},
{path:'shopproduct',component:ShopProduct},
{path:'shopproduct/:subCategoryId',component:ShopProduct},
{path:'contactus',component:ContactUs},
     {path:'**',component:PageNotFound}
    
];
