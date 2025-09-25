import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.component.html',
  styleUrl: './template-form.component.css'
})
export class TemplateFormComponent {
  userObj:any={
    firstName:'',
    lastName:'',
    userName:'',
    city:''
  };
  formValue:any;

  submitForm(){
    // debugger;
     this.formValue=this.userObj;
     console.log(this.formValue);
  }
}
