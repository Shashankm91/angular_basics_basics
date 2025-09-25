import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.component.html',
  styleUrl: './control-flow.component.css'
})
export class ControlFlowComponent {

  isDivVisible:boolean=true;
  day:string="Tue";
  cityArray:string[]=['Nagpur','Pune','Mumbai','Banglore'];
  selectedCity:string="";
}
