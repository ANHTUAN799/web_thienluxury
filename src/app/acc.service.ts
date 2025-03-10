import { Injectable } from '@angular/core';
import { Acc } from './acc';

@Injectable({
  providedIn: 'root'
})
export class AccService {
  Account: Acc[] = [ 
    { 
      id: 1, 
      username: 'Admin', 
      email: 'admin@gmail.com', 
      password: '123456789', 
      role: 'admin' 
    }, 
    { 
      id: 2, 
      username: 'itc', 
      email: 'itc@gmail.com.vn', 
      password: '123456789', 
      role: 'user' 
    },
    { 
      id: 3, 
      username: 'khiem', 
      email: 'khiem@gmail.com', 
      password: '123456789', 
      role: 'user' 
    } 
  ] 
  constructor() { } 
  
  getAccountAll() { 
    return this.Account
  } 
  AddAccount(formUser: any) { 
    this.Account.push(formUser.value)
  } 
}
