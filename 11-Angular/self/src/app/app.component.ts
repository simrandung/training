import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'self';
 username: string = '';
 submittedUsername: string = '';

 onSubmit():void{
  this.submittedUsername = this.username;
 }
}
