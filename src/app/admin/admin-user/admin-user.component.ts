import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AccService } from '../../acc.service';
import { Acc } from '../../acc';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-user',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-user.component.html',
  styleUrl: './admin-user.component.css'
})
export class AdminUserComponent implements OnInit {
  userList: Acc[] = [];
  userForm: FormGroup;
  isEditing: boolean = false;
  currentIndex: number = -1;
  
  constructor(
    private accService: AccService,
    private fb: FormBuilder
  ) {
    this.userForm = this.fb.group({
      id: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userList = this.accService.getAccountAll();
  }

  addUser(): void {
    if (this.userForm.valid) {
      this.accService.AddAccount(this.userForm);
      this.resetForm();
      this.loadUsers();
    }
  }

  editUser(index: number): void {
    const user = this.userList[index];
    this.userForm.patchValue(user);
    this.isEditing = true;
    this.currentIndex = index;
  }

  updateUser(): void {
    if (this.userForm.valid && this.currentIndex !== -1) {
      // Update the user in the array
      this.userList[this.currentIndex] = this.userForm.value;
      this.resetForm();
      this.loadUsers();
    }
  }

  deleteUser(index: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
      // Remove the user from the array
      this.userList.splice(index, 1);
      this.loadUsers();
    }
  }

  resetForm(): void {
    this.userForm.reset();
    this.isEditing = false;
    this.currentIndex = -1;
  }

  cancelEdit(): void {
    this.resetForm();
  }
}
