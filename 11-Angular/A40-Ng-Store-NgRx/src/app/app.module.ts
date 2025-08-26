// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StoreModule } from '@ngrx/store';
import { employeeReducer } from './state/employee.reducer';
import { AppComponent } from './app.component';

//If you forgot to import StoreModule or didn’t call forRoot(), Angular can’t inject the store, resulting in that error.

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    StoreModule.forRoot({ employees: employeeReducer })   //REGISTER HERE
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

