import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../cart.service';
import { CartListDetailComponent } from "../cart-list-detail/cart-list-detail.component";
import { LoginComponent } from "../customer/login/login.component";
import { RegisterComponent } from "../customer/register/register.component";
import { UserLoginService } from '../user-login.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CartListDetailComponent, LoginComponent, RegisterComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private cart: CartService,
    private userLoginService: UserLoginService
  ){}

  ngOnInit(): void {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }

    // Subscribe to user login changes
    this.userLoginService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  itemCount(){
    return this.cart.ItemCount()
  }

  logout() {
    this.userLoginService.logout();
  }
}
