import { ChangeDetectorRef, Component } from '@angular/core';
import { CartItemClothes } from '../cart';
import { CartService } from '../cart.service';
import { ActivatedRoute } from '@angular/router';
import { ClothesService } from '../clothes.service';

@Component({
  selector: 'app-cart-list-detail',
  standalone: true,
  imports: [],
  templateUrl: './cart-list-detail.component.html',
  styleUrl: './cart-list-detail.component.css'
})
export class CartListDetailComponent {
  clothesDetail: any
  cartList: CartItemClothes[] = []
  bookFind: any[] = []

  constructor(
    private router: ActivatedRoute,
    private product: ClothesService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    this.bookFind = product.getAllClothes()
    this.cartList = cartService.getCartList()
  }

  ngOnInit(): void {
    let id = this.router.snapshot.params['id']
    // return array Book 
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
    return this.cartService.ItemSum()
  }
}
