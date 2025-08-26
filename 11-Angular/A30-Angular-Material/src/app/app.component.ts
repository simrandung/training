import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A30-Angular-Material';
  name :string = '';

  greetUser(){
    alert(`Hello, ${this.name || "Guest"}!`);
  }
}
