import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../app/models/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  http=inject(HttpClient);
  constructor() { }

  getProducts():Observable<Product[]>{
    return this.http.get<Product[]>('http://localhost:3000/products');
  }
  create(product:Product):Observable<Product>{
    return this.http.post<Product>('http://localhost:3000/products',product);
  }
  update(product:Product):Observable<Product>{
    return this.http.put<Product>('http://localhost:3000/products',product);
  }
  getProduct(id:Product):Observable<Product>{
    return this.http.get<Product>(`http://localhost:3000/products/${id}`);
  }

}
