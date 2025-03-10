import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccService } from '../../acc.service';
import { Acc } from '../../acc';
import { UserLoginService } from '../../user-login.service';

@Component({
  selector: 'app-customer-infomation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-infomation.component.html',
  styleUrl: './customer-infomation.component.css'
})
export class CustomerInfomationComponent implements OnInit {
  currentUser: any;

  constructor(private userLoginService: UserLoginService) {}

  ngOnInit() {
    this.currentUser = this.userLoginService.getCurrentUser();

  }
}
