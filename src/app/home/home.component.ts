import { Component, OnInit, OnDestroy } from '@angular/core';
import { Clothes } from '../clothes';
import { ClothesService } from '../clothes.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ModalDetailComponent } from "../modal-detail/modal-detail.component";
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ModalDetailComponent,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  clothes: Clothes[] = []
  productAllItem: Clothes[] = []
  emailNe: string = ''
  saleProducts: Clothes[] = []
  countdownTime: any = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  }
  private countdownSubscription?: Subscription;
  saleEndDate = new Date();

  constructor(private cloth:ClothesService){
    this.clothes = cloth.getAllClothes()
    this.productAllItem = this.clothes
  }

  ngOnInit() {
    // Set sale end date to 7 days from now
    this.saleEndDate.setDate(this.saleEndDate.getDate() + 7);
    
    // Get random products for sale
    this.getRandomProductsForSale();
    
    // Start countdown timer
    this.startCountdown();
  }

  ngOnDestroy() {
    // Clean up subscription when component is destroyed
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }

  getRandomProductsForSale() {
    // Get 4 random products from all products
    const shuffled = [...this.productAllItem].sort(() => 0.5 - Math.random());
    this.saleProducts = shuffled.slice(0, 4);
  }

  startCountdown() {
    this.countdownSubscription = interval(1000).subscribe(() => {
      const now = new Date().getTime();
      const distance = this.saleEndDate.getTime() - now;
      
      if (distance > 0) {
        this.countdownTime.days = Math.floor(distance / (1000 * 60 * 60 * 24));
        this.countdownTime.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        this.countdownTime.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        this.countdownTime.seconds = Math.floor((distance % (1000 * 60)) / 1000);
      } else {
        // Sale has ended
        if (this.countdownSubscription) {
          this.countdownSubscription.unsubscribe();
        }
      }
    });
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
