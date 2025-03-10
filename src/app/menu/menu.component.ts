import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../cart.service';
import { CartListDetailComponent } from "../cart-list-detail/cart-list-detail.component";
import { LoginComponent } from "../customer/login/login.component";
import { RegisterComponent } from "../customer/register/register.component";

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CartListDetailComponent, LoginComponent, RegisterComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  constructor(private cart: CartService){

  }

  itemCount(){
    return this.cart.ItemCount()
  }
}
