import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Category } from '../../models/category';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.html'
})
export class CategoryListComponent {

  @Input() categories: Category[] | null = [];
  @Output() select = new EventEmitter<number | null>();

  selectCategory(id: number | null) {
    this.select.emit(id);
  }
}