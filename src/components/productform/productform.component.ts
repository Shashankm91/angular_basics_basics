import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../app/models/product';
import { ProductService } from '../../services/products/product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-productform',
  imports: [FormsModule],
  templateUrl: './productform.component.html',
  styleUrl: './productform.component.css'
})
export class ProductformComponent implements OnInit{
    id?:any;
    product:Product={name:'',price:0,description:''};
    productSrv=inject(ProductService);
    private router=inject(Router);
    private route=inject(ActivatedRoute);
    ngOnInit(): void {
      this.id=this.route.snapshot.paramMap.get('id');
      if(this.id){
        this.productSrv.getProduct(this.id).subscribe(p=>this.product=p);
      }
    }
    save(){
      if(this.id){
         this.productSrv.update(this.product).subscribe(()=>{
          alert('Product updated');
          this.router.navigate(['/crud-api']);
         });
      }else{
        this.productSrv.create(this.product).subscribe(()=>{
          alert('Product Added');
          this.router.navigate(['/crud-api']);
        })
      }
    }
}
