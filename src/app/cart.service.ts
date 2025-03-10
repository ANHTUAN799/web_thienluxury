import { Injectable } from '@angular/core';
import { CartItemClothes } from './cart';
import { ClothesService } from './clothes.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartList: CartItemClothes[] = []
  
  constructor(private clothe:ClothesService) { }

  getCartList(){
    return this.cartList
  }

  AddCart(frmProduct: any, quantity: number) {
    const itemCart = this.cartList.find(item => 
      item.id === frmProduct.clothId 
    );
    
    const originalProduct = this.clothe.getClothesId(frmProduct.clothId);
    if (originalProduct && originalProduct.stock >= quantity) {
      originalProduct.stock -= quantity;

      if (itemCart) {
        itemCart.quantity += quantity;
      } else {
        this.cartList.push({
          id: frmProduct.clothId,
          name: frmProduct.clothName,
          code: frmProduct.clothCode,
          price: frmProduct.price,
          quantity: quantity,
          size: frmProduct.size,
          category: frmProduct.category,
          gender: frmProduct.gender,
          imageUrl: frmProduct.imageUrl,
        });
      }
    }
  }

  RemoveCart(index: number) { 
    // cập nhật lại trong nguồn hàng
    const frmProduct = this.clothe.getClothesId(Number(this.cartList[index].id))
    if (frmProduct) {
      frmProduct.stock += 1 
    }
 
    if (this.cartList[index].quantity > 1) {
      this.cartList[index].quantity -= 1;
    } else {
      this.cartList.splice(index, 1);
    }
  } 
 
  DeleteAllCart() { 
    this.cartList.forEach(item=>{
      const frmProduct = this.clothe.getClothesId(Number(item.id))
      if (frmProduct) {
        frmProduct.stock += item.quantity
      }
    })
    this.cartList = []
  }
 
  ItemCount() {
    let sum = 0
    this.cartList.forEach(item => {
      sum += item.quantity 
    })
    return sum
  }
 
  ItemSum() {
    let sum = 0
    this.cartList.forEach(item => {
      sum += item.quantity * item.price
    })
    return sum
  }
}
