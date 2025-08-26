// app.component.ts

//Arithmetic Exception  
import { Component } from '@angular/core';
 
// app.component.ts (continue or new section)
@Component({
  selector: 'app-root',
  template: `
    <h3>Arithmetic Exception Example</h3>
    <button (click)="divideNumbers()">Divide 100 / 0</button>
    <p *ngIf="mathError" style="color: red;">{{ mathError }}</p>
  `
})
export class AppComponent {
  mathError: string = '';

  divideNumbers() {
    this.mathError = '';
    try {
      let num = 100;
      let divisor = 2;

      if (divisor === 0) {
        throw new Error('Cannot divide by zero!');
      }

      let result = num / divisor;
      console.log('Result:', result);
    } catch (err: any) {
      this.mathError = err.message;
    }
  }
}
