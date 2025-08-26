import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from './models/employee.model';
import { Store } from '@ngrx/store';
import { addEmployee, removeEmployee } from './state/employee.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  employees$: Observable<Employee[]>;

  constructor(private store: Store<{ employees: Employee[] }>) {
    this.employees$ = store.select('employees');
  }

  add() {
    const newEmp: Employee = { id: Date.now(), name: 'Ramesh', position: 'Developer' };
    this.store.dispatch(addEmployee({ employee: newEmp }));
  }

  remove(id: number) {
    this.store.dispatch(removeEmployee({ id }));
  }
}