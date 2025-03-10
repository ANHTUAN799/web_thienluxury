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
  AddAccount(formUser: any) { 
    this.Account.push(formUser.value)
  } 
}
