import { Component, OnInit } from '@angular/core';
import { Employee, EmployeeService} from '../employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit{
  service:EmployeeService;
  employees:Employee[]=[];
  constructor(service:EmployeeService) {
    this.service=service;
  }
  ngOnInit(): void {
    this.service.fetchEmployees();
    this.employees=this.service.getEmployees();
  }
  delete(id:number){
    this.service.delete(id);
  this.employees = this.service.getEmployees();
  }
}
