import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccService } from '../../acc.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  constructor(private fb: FormBuilder, private accService: AccService) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', Validators.required],
      comfirm_password: ['', Validators.required],
      role: ['user']
    });
  }

  send() {
    if (this.registerForm.valid) {
      this.accService.AddAccount(this.registerForm);
      alert("Đăng kí thành công");
    }
  }
}
