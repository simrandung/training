import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
 //template: '<button (click) = "myClick()">Greet</button><br>{{greeting}}',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A9-OneWay-EventBinding';
  public greeting = '';

  myClick(){
    console.log('Hello ');
    
    this.greeting = 'Welcome to Event Binding';
  }
}
