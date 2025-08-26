import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  http: HttpClient
  employees: Employee[] = [];
  constructor(http: HttpClient) {
    this.http = http;
  }
  fetched: boolean = false;

  fetchEmployees() {
    this.http.get('/assets/employees.json').subscribe(data => {
      if (!this.fetched) {
        this.myconvert(data);
        this.fetched = true;
      }
    })
  }
  //Convert employee.json to employee array
  myconvert(data: any) {
    for (let o of data) {
      let e = new Employee(o.id, o.name);
      this.employees.push(e);
    }

  }
  //Send records to component(EmployeeService.getEmployees())
  getEmployees(): Employee[] {
    return this.employees;
  }
  //delete record
  delete(eid: number) {
    let foundIndex: number = -1;
    for (let i = 0; i < this.employees.length; i++) {
      let e = this.employees[i];
      if (e.id == eid) {
        foundIndex = i;
        break;
      }
    }
    this.employees.splice(foundIndex, 1);
  }
  add(e: Employee) {
    this.employees.push(e);
  }
}

export class Employee {
  id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}
