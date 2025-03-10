import { Component } from '@angular/core';
import { Clothes } from '../clothes';
import { ClothesService } from '../clothes.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ModalDetailComponent } from "../modal-detail/modal-detail.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ModalDetailComponent,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []
  emailNe: string = ''

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }

  getNotofication(){
    alert("Email của bạn là: " + this.emailNe + "đã đăng kí nhận thông báo");
  }

  getClothes(){
    return this.productAllItem
  }

  toggleFavorite(product: any) {
    product.isFavorite = !product.isFavorite;
  }

  getClothesFemale(){
    return this.productAllItem.filter(item =>{
      return item.gender === 'female'
    }).reverse()
  }

  getClothesMale(){
    return this.productAllItem.filter(item =>{
      return item.gender === 'male'
    })
  }
}
