import { Component } from '@angular/core';
import { Clothes } from '../clothes';
import { ClothesService } from '../clothes.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-best-seller',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './best-seller.component.html',
  styleUrl: './best-seller.component.css'
})
export class BestSellerComponent {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }
  
  toggleFavorite(product: any) {
    product.isFavorite = !product.isFavorite;
  }
  getClothesBestSeller(){
    return this.productAllItem
      .sort((a, b) => a.stock - b.stock)
      
  }
}
