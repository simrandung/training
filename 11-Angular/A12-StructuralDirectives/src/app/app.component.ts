import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  
  //template:'<h2 *ngIf = "displayName">StructuralDirective</h2>',
  template: '<div [ngSwitch] = "color"> <div *ngSwitchCase = "\'red\'">RedColor</div></div> ',
  //templateUrl: './app.component.html',
 // templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A12-StructuralDirectives';
  displayName = true;
  public color = 'red';
  isLoggedIn = true;
  fruits = ['Apple','Banana','Mango'];
}
