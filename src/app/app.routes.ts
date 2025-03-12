import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MenClothesComponent } from './men-clothes/men-clothes.component';
import { WomanClothesComponent } from './woman-clothes/woman-clothes.component';
import { ProductComponent } from './product/product.component';
import { BestSellerComponent } from './best-seller/best-seller.component';
import { ModalDetailComponent } from './modal-detail/modal-detail.component';
import { CustomerInfomationComponent } from './customer/customer-infomation/customer-infomation.component';
import { AdminProductComponent } from './admin/admin-product/admin-product.component';
import { AdminUserComponent } from './admin/admin-user/admin-user.component';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
    {path: '',component: HomeComponent, title:'Trang Chủ'},
    {path: 'men-clothes',component: MenClothesComponent, title:'Quần Áo Nam'},
    {path: 'woman-clothes',component: WomanClothesComponent, title:'Quần Áo Nữ'},
    {path: 'product',component: ProductComponent, title:'Sản Phẩm'},
    {path: 'best-seller',component: BestSellerComponent, title:'Bán Chạy'},
    {path: 'modal-detail/:id',component: ModalDetailComponent, title:'Chi Tiết Sản Phẩm'},
    {path: 'customer-infomation',component: CustomerInfomationComponent, title:'Hồ Sơ Của Tôi'},
    {path: 'admin/product',component: AdminProductComponent, title:'Quản Lý Sản Phẩm', canActivate: [AuthGuard]},
    {path: 'admin/user',component: AdminUserComponent, title:'Quản Lý Người Dùng', canActivate: [AuthGuard]},
    // , canActivate: [AuthGuard]
];
