import { ChangeDetectorRef, Component } from '@angular/core';
import { CartItemClothes } from '../cart';
import { ActivatedRoute } from '@angular/router';
import { ClothesService } from '../clothes.service';
import { CartService } from '../cart.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-detail.component.html',
  styleUrl: './modal-detail.component.css'
})
export class ModalDetailComponent {
  clothesDetail: any
  cartList: CartItemClothes[] = []
  clothesList: any[] = []
  quantity: number = 1;
  selectedSize: string = '';

  constructor(
    private router: ActivatedRoute,
    private product: ClothesService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    this.clothesList = product.getAllClothes()
    this.cartList = cartService.getCartList()
  }

  ngOnInit(): void {
    let id = this.router.snapshot.params['id']
    this.clothesDetail = this.product.getClothesId(id)
    console.log(id);

  }

  onSizeChange(event: any) {
    console.log('Size changed:', this.selectedSize);
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  increaseQuantity() {
    if (this.quantity < this.clothesDetail?.stock && this.quantity < 10) {
      if (this.clothesDetail.stock > 0) {
        this.quantity++;
      }
    }
  }


  Add() {
    console.log('Selected Size:', this.selectedSize);
    console.log('Quantity:', this.quantity);
    console.log('ClothesDetail:', this.clothesDetail);
    if (this.clothesDetail) {
      if (!this.selectedSize) {
        alert('Vui lòng chọn kích thước trước khi thêm vào giỏ hàng!');
        return;
      }
      if (this.quantity <= this.clothesDetail.stock && this.selectedSize) {
        const productToAdd = {
          clothId: this.clothesDetail.clothId,
          clothName: this.clothesDetail.clothName,
          clothCode: this.clothesDetail.clothCode,
          price: this.clothesDetail.price,
          stock: this.clothesDetail.stock,
          size: this.selectedSize,
          category: this.clothesDetail.category,
          gender: this.clothesDetail.gender,
          imageUrl: this.clothesDetail.imageUrl,
        };

        this.cartService.AddCart(productToAdd, this.quantity);
        console.log('Product to add:', productToAdd);
        
        this.cartList = this.cartService.getCartList();
        this.cdr.detectChanges();
      } else {
        alert('Số lượng vượt quá số lượng hàng trong kho!');
      }
    }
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


  // count item and sum item 
  ItemCount() {
    return this.cartService.ItemCount()
  }

  ItemSum() {
    return this.cartService.ItemSum()
  }

}
