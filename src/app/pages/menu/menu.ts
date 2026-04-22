import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { Product } from '../../models/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedSpice: number | null = null;
  onlyNuts: boolean = false;
  onlyvegeterian: boolean = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getProducts().subscribe(res => {
      this.products = res;
      this.filteredProducts = res;
    });
  }

  applyFilter() {
    this.filteredProducts = this.products.filter(p => {
      const spiceMatch =
        this.selectedSpice === null || p.spiciness === this.selectedSpice;
      const nutsMatch =
        !this.onlyNuts || Boolean(p.nuts);
      const vegMatch =
        !this.onlyvegeterian || p.vegeterian === true;
      return spiceMatch && nutsMatch && vegMatch;
    });
  }

  resetFilter() {
    this.selectedSpice = null;
    this.onlyNuts = false;
    this.onlyvegeterian = false;
    this.filteredProducts = this.products;
  }
}