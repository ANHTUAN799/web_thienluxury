import { Component, Input, OnInit } from '@angular/core';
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
  isEditing: boolean = false;
  currentIndex: number = -1;
  IsAdd: number = 1;
  IsUpdate: number = 0;
  
  constructor(private clothesService: ClothesService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productList = this.clothesService.getAllClothes();
  }

  addProduct(): void {
    if (this.productForm.valid) {
      this.clothesService.AddProduct(this.productForm);
      this.resetForm();
      this.loadProducts();
    }
  }

  file: string = ''
  
  onChange(event: any) {
    let fileName = event.target.files[0].name
    this.file = './assets/' + fileName
    this.productForm.controls.imageUrl.setValue(this.file)
  }

  editProduct(index: number): void {
    const product = this.productList[index];
    // Convert number to string for clothId before patching
    const formattedProduct = {
      ...product,
      clothId: product.clothId.toString()
    };
    this.productForm.patchValue(formattedProduct);
    this.isEditing = true;
    this.currentIndex = index;
    this.IsAdd = 0;
    this.IsUpdate = 1;
    this.file = product.imageUrl;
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
    this.isEditing = false;
    this.currentIndex = -1;
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
