import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  showModal: boolean = false;
  selectedProduct?: Product;

  searchTerm: string = '';

  constructor(private router: Router) {}

  products: Product[] = [
    { id:1, name:'Laptop', category:'Electronics', price:50000, stock:10, status:'Available', description:'High performance laptop', brand:'Dell', rating:4.5, supplier:'TechSupplier' },
    { id:2, name:'Phone', category:'Electronics', price:25000, stock:5, status:'Limited', description:'Latest smartphone', brand:'Samsung', rating:4.7, supplier:'MobileHub' },
    { id:3, name:'Keyboard', category:'Accessories', price:1500, stock:20, status:'Available', description:'Mechanical keyboard', brand:'Logitech', rating:4.6, supplier:'KeyTech' },
    { id:4, name:'Mouse', category:'Accessories', price:800, stock:0, status:'Out of Stock', description:'Wireless mouse', brand:'HP', rating:4.2, supplier:'MouseWorld' },
    { id:5, name:'Monitor', category:'Electronics', price:12000, stock:8, status:'Available', description:'24 inch LED monitor', brand:'LG', rating:4.4, supplier:'DisplayTech' },
    { id:6, name:'Printer', category:'Office', price:7000, stock:3, status:'Limited', description:'All-in-one printer', brand:'Canon', rating:4.1, supplier:'PrintCenter' },
    { id:7, name:'Tablet', category:'Electronics', price:18000, stock:6, status:'Available', description:'Portable tablet device', brand:'Lenovo', rating:4.3, supplier:'TabletStore' },
    { id:8, name:'Headphones', category:'Audio', price:2500, stock:15, status:'Available', description:'Noise cancelling headphones', brand:'Sony', rating:4.6, supplier:'SoundTech' },
    { id:9, name:'Speaker', category:'Audio', price:3000, stock:4, status:'Limited', description:'Bluetooth speaker', brand:'JBL', rating:4.5, supplier:'AudioWorld' },
    { id:10, name:'Webcam', category:'Accessories', price:2200, stock:9, status:'Available', description:'HD webcam for meetings', brand:'Logitech', rating:4.4, supplier:'CamTech' }
  ];

  get filteredProducts(): Product[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.products;
    }
    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.status.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  }

  viewProductDetails(product: Product){
    this.router.navigate(['/products', product.id]);
  }

}