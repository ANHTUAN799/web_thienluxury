import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { UserLoginService } from './user-login.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private userLoginService: UserLoginService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Get the current user from the service
    const currentUser = this.userLoginService.getCurrentUser();
    
    // Check if user is logged in and has admin role
    if (currentUser && currentUser.role === 'admin') {
      return true; // Allow access to the route
    }
    
    // If not admin, redirect to home page with an alert
    alert('Bạn không có quyền truy cập vào trang này!');
    this.router.navigate(['']);
    return false; // Deny access to the route
  }
}