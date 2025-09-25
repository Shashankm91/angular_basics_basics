import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attribute-directive',
  imports: [CommonModule,FormsModule],
  templateUrl: './attribute-directive.component.html',
  styleUrl: './attribute-directive.component.css'
})
export class AttributeDirectiveComponent {
   divBgColor:string='bg-primary';
   textColor='text-white';
   colors:any[]=[
      {className:'bg-warning',colorName:'golden'},
      {className:'bg-success',colorName:'green'},
      {className:'bg-dark',colorName:'dark'},
      {className:'bg-info',colorName:'info'}

   ]
}
