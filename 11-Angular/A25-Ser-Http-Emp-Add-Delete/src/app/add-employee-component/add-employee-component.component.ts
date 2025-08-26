import { Component, OnInit } from '@angular/core';
import { Employee, EmployeeService } from '../employee.service';

@Component({
  selector: 'app-add-employee-component',
  templateUrl: './add-employee-component.component.html',
  styleUrls: ['./add-employee-component.component.css']
})
export class AddEmployeeComponentComponent implements OnInit {
  createdEmployee: Employee | undefined;
  service:EmployeeService;
  createdFlag:boolean =false;
  constructor(service:EmployeeService){
    this.service = service;
  }
  ngOnInit(): void {
    
  }
  add(data:any){
      this.createdEmployee = new Employee(data.eid,data.ename);
    this.service.add(this.createdEmployee);
  this.createdFlag = true;    }

}
