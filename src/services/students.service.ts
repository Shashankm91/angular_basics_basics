import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  private students=[
    {id:1,name:'Rohit Sharma',course:'Angular',marks:85},
    {id:2,name:'Yuvraj Singh',course:'React',marks:70},
    {id:3,name:'Sachin Tendulkar',course:'Node JS',marks:60},
    {id:4,name:'Rahul Dravid',course:'FullStack',marks:85},

  ]
  constructor() { }

  getStudents(){
    return this.students;
  }
  getStudentById(id:number){
    return this.students.find((s)=>s.id===id);
  }
  addStudent(student:any){
    this.students.push(student);
  }
}
