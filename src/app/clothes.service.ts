import { Injectable } from '@angular/core';
import { Clothes } from './clothes';
import clothesData from '../../db.json';

@Injectable({
  providedIn: 'root'
})
export class ClothesService {

  constructor() { }

  clothesList: Clothes[] = clothesData.clothes;
  
  getAllClothes(){
    return this.clothesList
  }

  getClothesId(index: number): Clothes | undefined {
    return this.clothesList.find(item => item.clothId == index)
  }

  AddProduct(fromClothes: any) {
    this.clothesList.push(fromClothes.value)
    console.log(this.clothesList)
  }
  EditProduct(index: number) {
    return this.clothesList[index]
  }
  UpdateProduct(index: number, fromClothes: any) {
    this.clothesList[index] = fromClothes.value
  }
  DeleteProduct(index: number) {
    this.clothesList.splice(index, 1)
  }

  autoID(){
    let max = 0
    this.clothesList.forEach(item => {
      if (Number(item.clothId) > max) {
        max = Number(item.clothId)
      }
    })
    return max + 1
  }
}
