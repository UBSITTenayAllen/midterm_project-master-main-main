import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  saved = false;
  errorMessage = '';
  isEditing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService

  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.product = this.productService.getProductById(Number(id));
    }
  }
  goBack(): void{
    this.router.navigate(['/products']);
  }

  save(): void{
    if (!this.product) {
      this.errorMessage = 'Product not found. Cannot save changes.';
      return;
    }
    this.productService.updateProduct(this.product);
    this.saved = true;
    this.errorMessage = '';
    this.isEditing = false;
    setTimeout(() => { this.saved = false; }, 2500);
  }

  startEdit(): void {
    if (!this.product) {
      this.errorMessage = 'Product not found. Cannot edit.';
      return;
    }
    this.errorMessage = '';
    this.isEditing = true;
  }


}