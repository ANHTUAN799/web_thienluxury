import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ClothesService } from '../../clothes.service';
import { Clothes } from '../../clothes';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-admin-product',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-product.component.html',
  styleUrl: './admin-product.component.css'
})
export class AdminProductComponent implements OnInit {
  productForm = new FormGroup({
    clothId: new FormControl<string>(''),
    clothCode: new FormControl<string>(''),
    clothName: new FormControl<string>(''),
    category: new FormControl<string>(''),
    size: new FormControl<string[]>([]),
    gender: new FormControl<string>(''),
    price: new FormControl<number>(0),
    stock: new FormControl<number>(0),
    description: new FormControl<string>(''),
    imageUrl: new FormControl<string>('')
  });
  
  @Input() productList: Clothes[] = [];
  currentIndex: number = -1;
  isEditing: boolean = false;
  
  constructor(private clothesService: ClothesService,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productList = this.clothesService.getAllClothes();
  }

  addProduct(): void {
    if (this.productForm.valid) {
      this.productForm.controls.clothId.setValue(this.clothesService.autoID().toString());
      this.clothesService.AddProduct(this.productForm);
      this.resetForm();
      this.loadProducts();
    }
  }

  file:string =  ''

  onChange(event: any) {
    let fileName = event.target.files[0].name
    this.file = 'assets/' + fileName
    this.productForm.controls.imageUrl.setValue(this.file)
  }


  editProduct(index: number): void {
    const product = this.productList[index];
    const formattedProduct = {
      ...product,
      clothId: product.clothId.toString()
    };
    this.isEditing = true;
    this.productForm.patchValue(formattedProduct);
    this.currentIndex = index;
    this.file = product.imageUrl;
    this.cdr.detectChanges();
  }

  updateProduct(): void {
    if (this.productForm.valid && this.currentIndex !== -1) {
      this.clothesService.UpdateProduct(this.currentIndex, this.productForm);
      this.resetForm();
      this.loadProducts();
    }
  }

  deleteProduct(index: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.clothesService.DeleteProduct(index);
      this.loadProducts();
    }
  }

  resetForm(): void {
    this.productForm.reset();
    this.currentIndex = -1;
    this.isEditing = false;
    this.cdr.detectChanges();
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
