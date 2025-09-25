import { Component, inject } from '@angular/core';
import { UsersService } from '../../services/users/users.service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {

   private UserSrv=inject(UsersService);
   userList:any;

   constructor(){
    this.loadUsers();
   }
   loadUsers(){
     this.UserSrv.getUsers().subscribe((res:any)=>{

         this.userList=res;

     });
   }
}
