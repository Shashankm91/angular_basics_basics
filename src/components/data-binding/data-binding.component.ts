import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

   firstName:string="Shashank";
   lastName:string="Morekar";
    rollNo:number=121;
    isIndian:boolean=true;
    date:Date=new Date();
    myPlaceholder:string="Enter Last Name";
    bgColor:string="bg-success";
    courseName:string="";
    state:string="";

  //  constructor(){
  //   this.firstName="Shashank";
  //   console.log(this.firstName);

  //  }
  showMesg(){
    alert('Bind via event');
  }
  changeCourseName(course:string){
     this.courseName=course;

  }
}
