import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../models/product.interface';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class ProductSearchComponent implements OnInit {
  products: Product[] = [];
  returnUrl: string | null = null;
  searchPlaceholder: string = 'Search products...';
  selectedProduct: Product | null = null;
  searchTerm: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}
  ngOnInit():void{
    this.products = this.productService.getProducts();
  }
  
  getProductById(id: number): Product{
    return this.products.find(product => product.id === id)!;
  }
  
  get filteredByProducts(): Product[]{
    return this.products.filter(product => product.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }


}

