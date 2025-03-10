import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AccService } from './acc.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  customers: any[] = []
  constructor(private router: Router, private usersService: AccService) {
    // lấy giá trị từ acc.service để lưu vào customers
    this.customers = usersService.getAccountAll()
  }

  // tìm kiếm customer theo email và password
  getCustomer(email: any, pass: any) {
    return this.customers.find(item => item.email == email && item.password ==  pass)
  }

  // thêm customer
  AddCustomer(customerData: any) {
    this.customers.push(customerData);
    console.log("đăng kí thành công")
    this.router.navigate(['']);
  }
}
