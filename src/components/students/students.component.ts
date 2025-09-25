import { Component, OnInit } from '@angular/core';
import { StudentsService } from '../../services/students.service';

@Component({
  selector: 'app-students',
  imports: [],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent implements OnInit {

  students:any[]=[];
  //accesing service thru dependency injection method
  constructor(private StudentSrv:StudentsService){

  }
  ngOnInit(): void {
     this.loadStudents();
  }
  loadStudents(){
    this.students=this.StudentSrv.getStudents();
    // console.log(this.students);

  }
}
