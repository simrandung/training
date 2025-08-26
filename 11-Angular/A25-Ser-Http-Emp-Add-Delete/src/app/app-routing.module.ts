import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { AddEmployeeComponentComponent } from './add-employee-component/add-employee-component.component';

const routes: Routes = [
  {path: 'app-employee-list',component:EmployeeListComponent},
  {path:'add',component:AddEmployeeComponentComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
