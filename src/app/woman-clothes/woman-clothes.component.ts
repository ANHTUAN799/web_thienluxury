import { Component } from '@angular/core';
import { ClothesService } from '../clothes.service';
import { Clothes } from '../clothes';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-woman-clothes',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './woman-clothes.component.html',
  styleUrl: './woman-clothes.component.css'
})
export class WomanClothesComponent {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }
  
  toggleFavorite(product: any) {
    product.isFavorite = !product.isFavorite;
  }
  getClothesFemale(){
    return this.productAllItem.filter(item =>{
      return item.gender === 'female'
    })
  }
}
