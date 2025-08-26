import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //template:'<h2>Welcome {{name}}  </h2>{{2+2}} ',
  template: ' <h2> Welcome {{name.toUpperCase()}} </h2>',
  //templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A7-Template-Interpolation';
  name = 'Simran';
}
