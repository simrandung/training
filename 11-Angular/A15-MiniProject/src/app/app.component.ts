import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A15-MiniProject';
   greeting : string = 'Welcome To Book Store 📚';
   myClick(){
    
    this.greeting = 'List of Books';
  }
}
