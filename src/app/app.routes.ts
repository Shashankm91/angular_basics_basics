import { Routes } from '@angular/router';
import { AdminComponent } from '../components/admin/admin.component';
import { DataBindingComponent } from '../components/data-binding/data-binding.component';
import { NotFoundComponent } from '../components/not-found/not-found.component';
import { UserComponent } from '../components/user/user.component';
import { StudentsComponent } from '../components/students/students.component';
import { UsersComponent } from '../components/users/users.component';
import { ProductsComponent } from '../components/products/products.component';
import { ProductformComponent } from '../components/productform/productform.component';
import { PipeComponent } from '../components/pipe/pipe.component';
import { ParentComponent } from '../components/parent/parent.component';
import { CardComponent } from '../components/card/card.component';

export const routes: Routes = [
  //for default route
  {path:'', redirectTo:'admin', pathMatch:'full'},
  {path:'admin',
   component:AdminComponent,
   children:[
      {path:'user',component:UserComponent}
   ]
  },
  {path:'data-binding',component:DataBindingComponent},
  {path:'students',component:StudentsComponent},
  {path:'users-api',component:UsersComponent},
  {path:'crud-api',component:ProductsComponent},
  {path:'products/new',component:ProductformComponent},
  {path:'products/edit/:id',component:ProductformComponent},
  {path:'pipe',component:PipeComponent},
  {path:'input',component:ParentComponent},


  {path:'**', component:NotFoundComponent}

];
