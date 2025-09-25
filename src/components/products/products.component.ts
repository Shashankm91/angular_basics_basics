import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/products/product.service';
import { Product } from '../../app/models/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{

  productSrv=inject(ProductService);
  private router=inject(Router);
  products:Product[]=[];
  ngOnInit(): void {
    this.loadProducts();
  }
  loadProducts(){
    this.productSrv.getProducts().subscribe((data)=>{
      this.products=data;
    })
  }
  add(){
     this.router.navigate(['/products/new']);
  }
  edit(id:number){
     this.router.navigate(['/products/edit',id]);
  }
}
