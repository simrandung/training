import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A17-Pipes';
  company = "Go Digital...";
  presentDate = new Date();
  todaydate = new Date();
}
