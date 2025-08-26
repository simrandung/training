// src/app/state/employee.reducer.ts

/*
createReducer and on are helper functions from NgRx used to define reducers.
addEmployee and removeEmployee are action creators for updating the employee list.
Employee is the TypeScript interface defining the shape of an employee object. */
import { createReducer, on } from '@ngrx/store';
import { addEmployee, removeEmployee } from './employee.actions';
import { Employee } from '../models/employee.model';


/* Initial State
This starts with an empty array.
It represents an initial scenario where there are no employees in the list. */
export const initialState: Employee[] = [];


/*
addEmployeeReducer Function
Inputs:
state: the current list of employees.
action: contains the new employee object to add.
Output: a new array with the new employee added at the end.
concat() creates a new array (immutability!) instead of changing the original.
*/

function addEmployeeReducer(state: Employee[], action: { employee: Employee }): Employee[] {
  return state.concat([action.employee]);
}


/*
removeEmployeeReducer Function
Inputs:
state: the current list of employees.
action: contains the ID of the employee to remove.
Output: a new array where the employee with that ID is excluded.
filter() is used for immutability — we return a new list without modifying the old one.
*/
function removeEmployeeReducer(state: Employee[], action: { id: number }): Employee[] {
  return state.filter(function(emp) {
    return emp.id !== action.id;
  });
}


/*
Defining the Reducer
createReducer() sets up your reducer logic.
It uses on(...) to map specific actions to corresponding functions.
addEmployee is dispatched → addEmployeeReducer is called.
removeEmployee is dispatched → removeEmployeeReducer is called.
*/
export const employeeReducer = createReducer(
  initialState,
  on(addEmployee, addEmployeeReducer),
  on(removeEmployee, removeEmployeeReducer)
);
 


/*
// => Arrow 

export const employeeReducer = createReducer(
  initialState,
  on(addEmployee, (state, { employee }) => [...state, employee]),
  on(removeEmployee, (state, { id }) => state.filter(emp => emp.id !== id))
);
*/
 