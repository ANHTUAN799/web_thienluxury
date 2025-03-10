import { Injectable } from '@angular/core';
import { Clothes } from './clothes';

@Injectable({
  providedIn: 'root'
})
export class ClothesService {

  constructor() { }

  clothesList: Clothes[] = [
    {
      "clothId": 1,
      "clothCode": "FV01",
      "clothName": "Váy voan hoa Hàn Quốc",
      "category": "Váy",
      "size": ["S", "M"],
      "gender": "female",
      "price": 110000,
      "stock": 34,
      "description": "Váy voan hoa dài tay freesize, chun eo, màu sắc nền nã, tôn da.",
      "isFavorite": false,
      "imageUrl": "./assets/dress_flower.jpg"
    },
    {
      "clothId": 2,
      "clothCode": "FS01",
      "clothName": "Áo len cổ lọ nữ Hàn Quốc",
      "category": "Áo",
      "size": ["S", "M", "L"],
      "gender": "female",
      "price": 90000,
      "stock": 25,
      "description": "Áo len cổ lọ ôm dáng, chất liệu mềm mại, giữ ấm tốt cho mùa đông.",
      "isFavorite": false,
      "imageUrl": "./assets/sweater_women.jpg"
    },
    {
      "clothId": 3,
      "clothCode": "FS02",
      "clothName": "Áo khoác cardigan nữ",
      "category": "Áo",
      "size": ["M", "L"],
      "gender": "female",
      "price": 150000,
      "stock": 15,
      "description": "Áo khoác cardigan dài, thiết kế nữ tính, phù hợp cho mùa thu đông.",
      "isFavorite": false,
      "imageUrl": "./assets/cardigan_women.jpg"
    },
    {
      "clothId": 4,
      "clothCode": "MP01",
      "clothName": "Áo phông nam basic",
      "category": "Áo phông",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 60000,
      "stock": 40,
      "description": "Áo phông trơn basic, dễ phối đồ, chất liệu cotton thoáng mát.",
      "isFavorite": false,
      "imageUrl": "./assets/tshirt_men.jpg"
    },
    {
      "clothId": 5,
      "clothCode": "FV02",
      "clothName": "Váy dài midi nữ Hàn Quốc",
      "category": "Váy",
      "size": ["S", "M", "L"],
      "gender": "female",
      "price": 125000,
      "stock": 20,
      "description": "Váy midi dài quá gối, thiết kế đơn giản, phong cách vintage.",
      "isFavorite": false,
      "imageUrl": "./assets/midi_dress.jpg"
    },
    {
      "clothId": 6,
      "clothCode": "MP02",
      "clothName": "Áo sơ mi nam sọc",
      "category": "Áo sơ mi",
      "size": ["L", "XL"],
      "gender": "male",
      "price": 95000,
      "stock": 30,
      "description": "Áo sơ mi nam kẻ sọc, phong cách thanh lịch, dễ phối cùng quần jeans.",
      "isFavorite": false,
      "imageUrl": "./assets/shirt_men.jpg"
    },
    {
      "clothId": 7,
      "clothCode": "FS03",
      "clothName": "Áo hoodie nữ basic",
      "category": "Áo hoodie",
      "size": ["S", "M", "L"],
      "gender": "female",
      "price": 140000,
      "stock": 45,
      "description": "Áo hoodie trơn basic, thích hợp mặc đi học hoặc dạo phố.",
      "isFavorite": false,
      "imageUrl": "./assets/hoodie_women.jpg"
    },
    {
      "clothId": 8,
      "clothCode": "FV03",
      "clothName": "Váy liền body nữ",
      "category": "Váy",
      "size": ["M", "L"],
      "gender": "female",
      "price": 170000,
      "stock": 18,
      "description": "Váy body liền ôm dáng, tôn lên vẻ đẹp quyến rũ.",
      "isFavorite": false,
      "imageUrl": "./assets/body_dress.jpg"
    },
    {
      "clothId": 9,
      "clothCode": "MJ01",
      "clothName": "Quần jeans nam slim fit",
      "category": "Quần jeans",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 160000,
      "stock": 28,
      "description": "Quần jeans slim fit, tôn dáng nam tính, chất liệu bền bỉ.",
      "isFavorite": false,
      "imageUrl": "./assets/jeans_men.jpg"
    },
    {
      "clothId": 10,
      "clothCode": "MS01",
      "clothName": "Áo len nam cổ tròn",
      "category": "Áo len",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 120000,
      "stock": 22,
      "description": "Áo len cổ tròn nam, chất liệu mềm mại, ấm áp.",
      "isFavorite": false,
      "imageUrl": "./assets/sweater_men.jpg"
    },
    {
      "clothId": 11,
      "clothCode": "MJ02",
      "clothName": "Quần jogger nam phong cách",
      "category": "Quần jogger",
      "size": ["L", "XL"],
      "gender": "male",
      "price": 135000,
      "stock": 35,
      "description": "Quần jogger nam, phong cách thể thao, thoải mái.",
      "isFavorite": false,
      "imageUrl": "./assets/jogger_men.jpg"
    },
    {
      "clothId": 12,
      "clothCode": "FS04",
      "clothName": "Áo phao nữ dáng dài",
      "category": "Áo phao",
      "size": ["M", "L"],
      "gender": "female",
      "price": 220000,
      "stock": 10,
      "description": "Áo phao nữ giữ nhiệt tốt, phù hợp cho mùa đông lạnh.",
      "isFavorite": false,
      "imageUrl": "./assets/puffer_jacket_women.jpg"
    },
    {
      "clothId": 13,
      "clothCode": "MP03",
      "clothName": "Áo polo nam có cổ",
      "category": "Áo polo",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 105000,
      "stock": 30,
      "description": "Áo polo nam, thiết kế cổ bẻ, lịch sự và trẻ trung.",
      "isFavorite": false,
      "imageUrl": "./assets/polo_men.jpg"
    },
    {
      "clothId": 14,
      "clothCode": "FV04",
      "clothName": "Chân váy dài xếp ly nữ",
      "category": "Chân váy",
      "size": ["S", "M"],
      "gender": "female",
      "price": 90000,
      "stock": 26,
      "description": "Chân váy dài xếp ly, phong cách nữ tính và duyên dáng.",
      "isFavorite": false,
      "imageUrl": "./assets/pleated_skirt.jpg"
    },
    {
      "clothId": 15,
      "clothCode": "MA01",
      "clothName": "Áo khoác bomber nam",
      "category": "Áo khoác",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 180000,
      "stock": 12,
      "description": "Áo khoác bomber nam, phong cách năng động, giữ ấm tốt.",
      "isFavorite": false,
      "imageUrl": "./assets/bomber_men.jpg"
    },
    {
      "clothId": 16,
      "clothCode": "FS05",
      "clothName": "Áo sơ mi nữ cổ bèo",
      "category": "Áo sơ mi",
      "size": ["S", "M"],
      "gender": "female",
      "price": 95000,
      "stock": 15,
      "description": "Áo sơ mi nữ cổ bèo, phong cách Hàn Quốc nhẹ nhàng.",
      "isFavorite": false,
      "imageUrl": "./assets/frilled_blouse.jpg"
    },
    {
      "clothId": 17,
      "clothCode": "FS06",
      "clothName": "Áo len crop top nữ",
      "category": "Áo len",
      "size": ["S", "M", "L"],
      "gender": "female",
      "price": 85000,
      "stock": 19,
      "description": "Áo len crop top, dáng ngắn, trẻ trung và năng động.",
      "isFavorite": false,
      "imageUrl": "./assets/crop_sweater.jpg"
    },
    {
      "clothId": 18,
      "clothCode": "MJ03",
      "clothName": "Quần jeans nam rộng",
      "category": "Quần jeans",
      "size": ["M", "L", "XL"],
      "gender": "male",
      "price": 155000,
      "stock": 20,
      "description": "Quần jeans nam dáng rộng, phù hợp cho phong cách thoải mái.",
      "isFavorite": false,
      "imageUrl": "./assets/loose_jeans_men.jpg"
    },
    {
      "clothId": 19,
      "clothCode": "MP04",
      "clothName": "Áo phông nam form rộng",
      "category": "Áo phông",
      "size": ["L", "XL"],
      "gender": "male",
      "price": 70000,
      "stock": 36,
      "description": "Áo phông form rộng nam, phong cách trẻ trung và thoải mái.",
      "isFavorite": false,
      "imageUrl": "./assets/oversized_tshirt_men.jpg"
    },
    {
      "clothId": 20,
      "clothCode": "FV05",
      "clothName": "Đầm body ngắn nữ",
      "category": "Đầm",
      "size": ["S", "M"],
      "gender": "female",
      "price": 130000,
      "stock": 17,
      "description": "Đầm body ngắn ôm sát, phong cách quyến rũ.",
      "isFavorite": false,
      "imageUrl": "./assets/body_dress_short.jpg"
    }
  ];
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
}
