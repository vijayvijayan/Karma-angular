import {
  Component,
  OnInit,
  signal
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ShopProductApi } from '../../Apis/shop-product-api';
import { PhotoGalleryApi } from '../../Apis/photo-gallery-api';
import { ArticleNewApi } from '../../Apis/article-new-api';
import { ShoppingCartService } from '../../storage/shopping-cart-service';

import {
  shopProductModel,
  photoGalleryModel,
  ShopProductRatingRequestDTO,
  articleNewModel
} from '../../Interface';

import { SD_Url } from '../../../Utility/SD';

import { MainLoader } from '../../Components/Page/main-loader/main-loader';
import { BreadCrumbs } from '../../Components/Page/bread-crumbs/bread-crumbs';

import { ToastrService } from '@openng/ngx-toastr';


@Component({
  selector: 'app-product-details',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MainLoader,
    BreadCrumbs
  ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  // ================= Product =================

  product = signal<shopProductModel | null>(null);


  // ================= Article / Breadcrumb =================

  article = signal<articleNewModel | null>(null);


  // ================= Photo Gallery =================

  photoGallery = signal<photoGalleryModel[]>([]);

  selectedImage = signal<string>('');


  // ================= Ratings =================

  productRatings = signal<ShopProductRatingRequestDTO[]>([]);

  overAllRating = signal<number>(0);

  productRating = signal<number>(0);


  // ================= Quantity =================

  productCount = signal<number>(1);


  // ================= Loading =================

  productLoading = signal<boolean>(true);

  photoGalleryLoading = signal<boolean>(true);

  articleLoading = signal<boolean>(true);

  productRatingLoading = signal<boolean>(true);


  // ================= Error =================

  error = signal<string>('');


  // ================= Form =================

  reviewForm = new FormGroup({

    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    emailId: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    phoneNumber: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });


  // ================= Utility =================

  SD_Url = SD_Url;

  private productId = 0;


  constructor(
    private route: ActivatedRoute,
    private shopProductApi: ShopProductApi,
    private photoGalleryApi: PhotoGalleryApi,
    private articleNewApi: ArticleNewApi,
    private toastr: ToastrService,
    public shoppingCartService: ShoppingCartService
  ) {}


  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('shopProductId');

    this.productId = id ? Number(id) : 0;

    this.getProduct();

    //this.getPhotoGallery();

    // Same page_template concept as React.
    // Change this value if your actual template name is different.
    this.getArticle('shopproduct');

    this.getProductRatings();
  }


  // =========================================================
  // Product
  // =========================================================

  getProduct(): void {

    this.productLoading.set(true);

    this.shopProductApi
      .getshopProductById(this.productId)
      .subscribe({

        next: (response) => {

          console.log('Product:', response);

          const result: any =
            response.result;

          // Your React code sometimes treats result as an array
          // and sometimes as an object, so support both.
          const product =
            Array.isArray(result)
              ? result[0]
              : result;

          this.product.set(
            product ?? null
          );

          this.productLoading.set(false);
          //load gallery only after product is loaded
          this.getPhotoGallery();
        },

        error: (error) => {

          console.error(
            'Product Error:',
            error
          );

          this.productLoading.set(false);
        }

      });
  }


  // =========================================================
  // Photo Gallery
  // =========================================================

  getPhotoGallery(): void {

    this.photoGalleryLoading.set(true);

    this.photoGalleryApi
      .getPhotoGalleryById(
        this.productId,
        'shopproduct'
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Photo Gallery:',
            response
          );

          const galleryImages =
            response.result ?? [];

          const productImage =
            this.product()?.productImage;

          const images:
            photoGalleryModel[] = [];


          // Main product image

          if (productImage) {

            images.push({

              id: 0,

              title: '',

              image: productImage

            });

          }


          // Gallery images

          images.push(
            ...galleryImages
          );


          this.photoGallery.set(
            images
          );


          // Select first image

          if (images.length > 0) {

            this.selectedImage.set(
              SD_Url.FileUploadPath +
              images[0].image
            );

          }


          this.photoGalleryLoading.set(
            false
          );
        },

        error: (error) => {

          console.error(
            'Photo Gallery Error:',
            error
          );

          this.photoGalleryLoading.set(
            false
          );
        }

      });
  }


  // =========================================================
  // Select Product Image
  // =========================================================

  selectImage(image: string | undefined): void {
  if (!image) {
    return;
  }
    this.selectedImage.set(
      SD_Url.FileUploadPath + image
    );
    console.log(this.selectedImage);
  }


  // =========================================================
  // Article / Breadcrumb
  // =========================================================

  getArticle(pageTemplate: string): void {

    this.articleLoading.set(true);

    this.articleNewApi
      .getArticleNewByTemplate(
        pageTemplate
      )
      .subscribe({

        next: (response) => {

          this.article.set(
            response.result ?? null
          );

          this.articleLoading.set(false);
        },

        error: (error) => {

          console.error(
            'Article Error:',
            error
          );

          this.articleLoading.set(false);
        }

      });
  }


  // =========================================================
  // Product Ratings
  // =========================================================

  getProductRatings(): void {

    this.productRatingLoading.set(true);

    this.shopProductApi
      .getShopProductRatingByProductId(
        this.productId
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Ratings:',
            response
          );

          const ratings =
            response.result ?? [];

          this.productRatings.set(
            ratings
          );


          if (ratings.length > 0) {

            const total =
              ratings.reduce(
                (
                  sum: number,
                  item: ShopProductRatingRequestDTO
                ) =>
                  sum + (item.rating ?? 0),
                0
              );

            this.overAllRating.set(
              total / ratings.length
            );

          } else {

            this.overAllRating.set(0);

          }


          this.productRatingLoading.set(
            false
          );
        },

        error: (error) => {

          console.error(
            'Rating Error:',
            error
          );

          this.productRatingLoading.set(
            false
          );
        }

      });
  }


  // =========================================================
  // Rating Selection
  // =========================================================

  handleProductRating(
    value: number
  ): void {

    this.productRating.set(
      value
    );
  }


  // =========================================================
  // Quantity
  // =========================================================

  handleProductCount(
    type: string
  ): void {

    const currentCount =
      this.productCount();


    if (type === 'in') {

      const maxProductCount =
        this.product()?.productQuantity;


      if (maxProductCount == null) {

        return;

      }


      if (
        currentCount <
        maxProductCount
      ) {

        this.productCount.set(
          currentCount + 1
        );

      }


    } else if (type === 'de') {

      if (currentCount > 1) {

        this.productCount.set(
          currentCount - 1
        );

      }

    }

  }


  // =========================================================
  // Add Review
  // =========================================================

  submitReview(): void {

    if (this.productRating() === 0) {

      this.error.set(
        'Select Rating'
      );

      return;

    }


    if (this.reviewForm.invalid) {

      this.reviewForm.markAllAsTouched();

      return;

    }


    this.error.set('');


    const values =
      this.reviewForm.getRawValue();


    const ratingData: any = {

      shopProductId:
        this.productId,

      senderName:
        values.fullName,

      rating:
        this.productRating(),

      emailId:
        values.emailId,

      phoneNumber:
        values.phoneNumber,

      message:
        values.message,

      createdDate:
        new Date().toISOString()

    };


    this.shopProductApi
      .shopProductRatingInsert(
        ratingData
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Rating submitted:',
            response
          );

          this.toastr.success(
            'Submitted Successfully.'
          );


          this.reviewForm.reset();

          this.productRating.set(0);

          this.getProductRatings();
        },

        error: (error) => {

          console.error(
            'Rating Error:',
            error
          );

          this.error.set(
            error?.error?.errorMessages?.[0]
              ?? 'Error Occurred!'
          );


          this.toastr.error(
            this.error()
          );
        }

      });
  }


  // =========================================================
  // Add To Cart
  // =========================================================

  handleCart(): void {

    this.shoppingCartService.setShoppingCart({

      productId:
        this.productId,

      count:
        this.productCount()

    });


    this.toastr.success(
      'Product added to cart'
    );
  }

}