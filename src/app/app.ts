import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from "./pages/menu/menu";
import { CategoryListComponent } from "./components/category-list/category-list";
import { ProductListComponent } from "./components/product-list/product-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent, CategoryListComponent, ProductListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular');
}
