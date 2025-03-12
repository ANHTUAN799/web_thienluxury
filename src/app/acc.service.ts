import { Injectable } from '@angular/core';
import { Acc } from './acc';
import accountsData from '../../db.json';

@Injectable({
  providedIn: 'root'
})
export class AccService {
  Account: Acc[] = accountsData.accounts;
  constructor() { } 
  
  getAccountAll() { 
    return this.Account
  } 

  getAccountById(id: number): Acc | undefined {
    return this.Account.find(item => item.id === id)
  }

  AddAccount(formUser: any) { 
    this.Account.push(formUser.value)
    console.log(this.Account)
  } 

  EditAccount(index: number) {
    return this.Account[index]
  }

  UpdateAccount(index: number, formUser: any) {
    this.Account[index] = formUser.value
  }

  DeleteAccount(index: number) {
    this.Account.splice(index, 1)
  }

  autoID() {
    let max = 0
    this.Account.forEach(item => {
      if (Number(item.id) > max) {
        max = Number(item.id)
      }
    })
    return max + 1
  }
}
