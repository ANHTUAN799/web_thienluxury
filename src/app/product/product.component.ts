import { Component } from '@angular/core';
import { Clothes } from '../clothes';
import { ClothesService } from '../clothes.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []
  searching: string = ''
  selectedCategory: string = 'all'

  // Thêm biến để quản lý trạng thái dropdown
  isDropdownOpen = {
    ao: false,
    vay: false,
    quan: false
  };

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }

  toggleFavorite(product: any) {
    product.isFavorite = !product.isFavorite;
  }

  getResultSearch(){
    return this.clothes
      .filter(item => {
        const matchCategory = this.selectedCategory === 'all' || item.category === this.selectedCategory;
        const matchSearch = item.clothName.toLowerCase().includes(this.searching.toLowerCase());
        return matchCategory && matchSearch;
      });
  }

  filterByCategory(categoryName: string) {
    this.selectedCategory = categoryName;
  }

  // Thêm hàm để toggle dropdown
  toggleDropdown(category: string) {
    this.isDropdownOpen[category as keyof typeof this.isDropdownOpen] = 
      !this.isDropdownOpen[category as keyof typeof this.isDropdownOpen];
  }
}
