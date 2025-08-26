import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
 // templateUrl: './app.component.html',
 template:'<h2>Two Way Binding:</h2><input [(ngModel)] = "name" type ="text"> {{name}}',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A10-TwoWay-DataBinding';
  public name = ' ';
}
