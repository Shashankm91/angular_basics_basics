import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  //new way to access httpclient with use of inject method
  http=inject(HttpClient);
  constructor() { }
/*
   get - To get data from api
   post - To send data anywhere received thru form
   put -To update data
   delete -To delete the data

*/
  getUsers():Observable<any>{
    return this.http.get('https://jsonplaceholder.typicode.com/users');
  }
}
