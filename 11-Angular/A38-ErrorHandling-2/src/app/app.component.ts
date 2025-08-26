import { Component } from '@angular/core';

 //Array Index Out of Bound Exception

@Component({
  selector: 'app-root',
  template: `
    <h3>Array Bound Example</h3>
    <button (click)="accessArray()">Access Invalid Index</button>
    <p *ngIf="errorMsg" style="color: red;">{{ errorMsg }}</p>
  `
})
export class AppComponent {
  errorMsg: string = '';
  myArray: number[] = [10, 20, 30];

  accessArray() {
    this.errorMsg = '';
    try {
      let index = 5;
      if (index >= this.myArray.length) {
        throw new Error('Array index out of bounds!');
      }
      console.log('Value:', this.myArray[index]);
    } catch (err: any) {
      this.errorMsg = err.message;
    }
  }
}
