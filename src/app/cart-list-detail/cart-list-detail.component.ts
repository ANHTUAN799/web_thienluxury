import { ChangeDetectorRef, Component } from '@angular/core';
import { CartItemClothes } from '../cart';
import { CartService } from '../cart.service';
import { ActivatedRoute } from '@angular/router';
import { ClothesService } from '../clothes.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserLoginService } from '../user-login.service';

@Component({
  selector: 'app-cart-list-detail',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cart-list-detail.component.html',
  styleUrl: './cart-list-detail.component.css'
})
export class CartListDetailComponent {
  clothesDetail: any
  cartList: CartItemClothes[] = []
  bookFind: any[] = []
  discountCode: string = '';
  isLoggedIn: boolean = false;
  discountApplied: boolean = false;
  discountAmount: number = 0;

  constructor(
    private router: ActivatedRoute,
    private product: ClothesService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    this.bookFind = product.getAllClothes()
    this.cartList = cartService.getCartList()
    this.isLoggedIn = localStorage.getItem("currentUser") !== null ? true: false;
  }

  ngOnInit(): void {
    let id = this.router.snapshot.params['id']
    this.clothesDetail = this.product.getClothesId(id)
    console.log(id);
  }

  Remove(index: number) {
    this.cartService.RemoveCart(index)
    this.cartList = this.cartService.getCartList();  
    this.cdr.detectChanges(); 
  }

  DeleteAll() {
    this.cartService.DeleteAllCart()
    this.cartList = this.cartService.getCartList(); 
    this.cdr.detectChanges();
  }

  ItemCount() {
    return this.cartService.ItemCount()
  }

  ItemSum() {
    let total = this.cartService.ItemSum();
    if (this.discountApplied) {
      total = total - this.discountAmount;
    }
    return total;
  }

  applyDiscount() {
    if (this.discountCode === 'SALE10' && !this.discountApplied) {
      this.discountAmount = this.cartService.ItemSum() * 0.1;
      this.discountApplied = true;
      alert('Mã giảm giá đã được áp dụng! Bạn được giảm 10% tổng giá trị đơn hàng.');
    } else if (this.discountApplied) {
      alert('Mã giảm giá đã được áp dụng trước đó!');
    } else {
      alert('Mã giảm giá không hợp lệ!');
    }
  }

  checkout() {
    if (!this.isLoggedIn) {
      alert('Vui lòng đăng nhập để tiếp tục thanh toán!');
      return;
    }
    
    alert('Thanh toán thành công! Cảm ơn bạn đã mua hàng.');
    this.DeleteAll();
    
  }
}
