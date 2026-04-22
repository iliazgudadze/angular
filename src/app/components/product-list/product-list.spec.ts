import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html'
})
export class ProductListComponent {

  @Input() products: Product[] | null = [];
}