import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-if',
  imports: [CommonModule],
  templateUrl: './ng-if.component.html',
  styleUrl: './ng-if.component.css'
})
export class NgIfComponent {

   isDivVisible:boolean=false;
   num1=10;
   num2=10;
   cityArray:string[]=["Nagpur","Pune","Mumbai","Banglore"];
   studentList:any[]=[
     {studId:1,name:'Abc',age:20,course:"BCA"},
     {studId:2,name:'Pqr',age:21,course:"MCA"},
     {studId:3,name:'Mno',age:24,course:"BCCA"},
     {studId:4,name:'Xyz',age:30,course:"BCA"}


   ]
   hideDiv(){
     this.isDivVisible=false;
   }
   showDiv(){
    this.isDivVisible=true;
   }
}
