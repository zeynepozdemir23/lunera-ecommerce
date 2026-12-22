export interface Product {id:string; name:string; category:string; designs:string[]; material:'Altın'|'Pırlanta'|'Gümüş'; brand:string; price:number; originalPrice:number; image:number; color:string; karat:string; sizes:string[]; collection:string; gift:string; description:string; rating:number; stock:number; sameDay:boolean}
export interface Category {slug:string;name:string;image:number;description:string}
export interface Brand {slug:string;name:string;description:string}
export interface Collection {slug:string;name:string;description:string;image:number}
export interface Campaign {slug:string;name:string;description:string;image:number}
export interface Banner {title:string;description:string;link:string}
export interface ProductFilters {category?:string;design?:string;material?:string;brand?:string;color?:string;karat?:string;collection?:string;gift?:string;min?:number;max?:number;q?:string;sort?:string;page?:number;limit?:number;sameDay?:string;sale?:string}
export interface ApiResponse<T> {data:T;total?:number;page?:number;pages?:number;message?:string}
export interface CartItem {product:Product;quantity:number;size:string}
export interface User {uid:string;name:string;email:string}
export interface Address {id:string;title:string;name:string;phone:string;city:string;district:string;street:string;postalCode:string}
export interface Order {id:string;items:CartItem[];total:number;address:Address;shipping:string;payment:string;date:string;status:string}
export interface Review {id:string;productId:string;productName:string;rating:number;comment:string;author:string;date:string}
export interface FormErrors { [key:string]:string }
export interface StoreLocation {name:string;city:string;district:string;address:string;hours:string}
export interface InfoPage {slug:string;title:string;intro:string;sections:{title:string;text:string}[]}
export interface ProfileData {name:string;email:string;phone?:string}

export interface MenuLink { label:string; to:string; photo:number }
export interface MenuGroup { heading:string; links:MenuLink[] }
export interface MenuEntry extends MenuLink { groups:MenuGroup[] }
