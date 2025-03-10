import { Component } from '@angular/core';
import { Clothes } from '../clothes';
import { ClothesService } from '../clothes.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-men-clothes',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './men-clothes.component.html',
  styleUrl: './men-clothes.component.css'
})
export class MenClothesComponent {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }
  
  toggleFavorite(product: any) {
    product.isFavorite = !product.isFavorite;
  }
  getClothesMale(){
    return this.productAllItem.filter(item =>{
      return item.gender === 'male'
    })
  }
}
