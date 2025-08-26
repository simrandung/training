// src/app/state/employee.actions.ts
import { createAction, props } from '@ngrx/store';
import { Employee } from '../models/employee.model';

export const addEmployee = createAction('[Employee] Add', props<{ employee: Employee }>());
export const removeEmployee = createAction('[Employee] Remove', props<{ id: number }>());
