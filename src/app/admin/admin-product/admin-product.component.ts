import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ClothesService } from '../../clothes.service';
import { Clothes } from '../../clothes';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-product',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-product.component.html',
  styleUrl: './admin-product.component.css'
})
export class AdminProductComponent implements OnInit {
  productList: Clothes[] = [];
  productForm: FormGroup;
  isEditing: boolean = false;
  currentIndex: number = -1;
  
  constructor(
    private clothesService: ClothesService,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      clothId: ['', Validators.required],
      clothCode: ['', Validators.required],
      clothName: ['', Validators.required],
      category: ['', Validators.required],
      size: [[], Validators.required],
      gender: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      description: [''],
      isFavorite: [false],
      imageUrl: ['', Validators.required]
    });
  }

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

  editProduct(index: number): void {
    const product = this.productList[index];
    this.productForm.patchValue(product);
    this.isEditing = true;
    this.currentIndex = index;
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
