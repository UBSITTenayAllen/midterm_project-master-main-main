import { Injectable } from '@angular/core';
import { Product } from '../models/product.interface'

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Gaming Laptop',
      category: 'Electronics',
      price: 45000,
      stock: 15,
      status: 'Available',
      description: 'High-performance gaming laptop with RTX 3060',
      brand: 'TechBrand',
      rating: 4.5,
      supplier: 'TechSupplier'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      category: 'Accessories',
      price: 800,
      stock: 0,
      status: 'Out of Stock',
      description: 'Ergonomic wireless mouse with USB receiver',
      brand: 'PeriphCo',
      rating: 4.2,
      supplier: 'AccessoryWorld'
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: 2500,
      stock: 5,
      status: 'Limited',
      description: 'RGB mechanical keyboard with blue switches',
      brand: 'KeyTech',
      rating: 4.7,
      supplier: 'AccessoryWorld'
    },
    {
      id: 4,
      name: 'Monitor 24\"',
      category: 'Electronics',
      price: 8500,
      stock: 8,
      status: 'Available',
      description: 'Full HD IPS monitor with HDMI',
      brand: 'DisplayTech',
      rating: 4.3,
      supplier: 'ScreenHub'
    },
    {
      id: 5,
      name: 'USB-C Hub',
      category: 'Accessories',
      price: 1200,
      stock: 20,
      status: 'Available',
      description: '7-in-1 USB-C hub with HDMI and USB ports',
      brand: 'ConnectIt',
      rating: 4.4,
      supplier: 'AccessoryWorld'
    },
    {
      id: 6,
      name: 'External SSD',
      category: 'Storage',
      price: 3500,
      stock: 0,
      status: 'Out of Stock',
      description: '1TB portable SSD, USB 3.2',
      brand: 'FastStore',
      rating: 4.8,
      supplier: 'StorageCenter'
    },
    {
      id: 7,
      name: 'Webcam HD',
      category: 'Electronics',
      price: 1800,
      stock: 3,
      status: 'Limited',
      description: '1080p webcam with microphone',
      brand: 'CamTech',
      rating: 4.1,
      supplier: 'ScreenHub'
    },
    {
      id: 8,
      name: 'Headset',
      category: 'Audio',
      price: 2200,
      stock: 12,
      status: 'Available',
      description: 'Gaming headset with 7.1 surround sound',
      brand: 'SoundMax',
      rating: 4.5,
      supplier: 'AudioWorld'
    },
    {
      id: 9,
      name: 'Mouse Pad',
      category: 'Accessories',
      price: 350,
      stock: 30,
      status: 'Available',
      description: 'Large gaming mouse pad with stitched edges',
      brand: 'MouseWorld',
      rating: 4.0,
      supplier: 'AccessoryWorld'
    },
    {
      id: 10,
      name: 'Laptop Stand',
      category: 'Accessories',
      price: 950,
      stock: 7,
      status: 'Available',
      description: 'Adjustable aluminum laptop stand',
      brand: 'StandPro',
      rating: 4.6,
      supplier: 'TechSupplier'
    }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }

  updateProduct(updatedProduct: Product): void {
    const index = this.products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      this.products[index] = { ...updatedProduct };
    }
  }
}