import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //templateUrl: './app.component.html',
  template: ' <body><h2> This is {{name.toUpperCase()}} </h2>  <br>This is PropertyBinding <img [src] = "imageUrl" alt = "No Pictures" />  <br> <button (click) = "myClick()">Click Me</button><br>{{greeting}}    <h2>Write Something:</h2><input [(ngModel)] = "name1" type ="text"> {{name1}}</body>',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A11-Task-All-DataBindings';
  name = 'Interpolation';
  public name1 = ' ';
  imageUrl = 'https://media.istockphoto.com/id/875531648/photo/young-girl-leaning-out-of-the-round-window.jpg?s=612x612&w=0&k=20&c=PPWkTIa-RyhulSLdL7O2m-aWAp4SJC0w6x-Hdf0-WmY=';
  public greeting = '';

  myClick(){
    console.log('Hello ');
    
    this.greeting = 'This is Event Binding';
  }

}
