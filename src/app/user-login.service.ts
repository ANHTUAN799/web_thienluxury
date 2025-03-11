import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from './customer.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserLoginService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router, private customerService: CustomerService) { }

  loginCustomer(form: any) {
    const customer = this.customerService.getCustomer(
      form.controls['email'].value,
      form.controls['password'].value
    );
    
    if (customer) {
      this.currentUserSubject.next(customer);
      localStorage.setItem('currentUser', JSON.stringify(customer));
      
      if(customer.role === 'admin') {
        this.router.navigate(['admin/product'])
      } else {
        this.router.navigate(['customer-infomation']);
      }
      alert("Đăng nhập thành công");
    } else {
      alert("Đăng nhập không thành công");
    }
  }

  logout() {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  getCurrentUser() {
    return this.currentUserSubject.value;
  }
}



