import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A18-Pipes-JSON';
  myJsonData = {name: 'Ravi', age:'25'};
  months =["Jan","Feb","Mar","April","May","Jun","July","Aug","Sept","Oct","Nov","Dec"];
}
