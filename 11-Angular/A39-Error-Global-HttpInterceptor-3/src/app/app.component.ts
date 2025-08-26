// app.component.ts
import { Component } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  template: `
    <h2>User List</h2>
    <button (click)="loadUsers()">Load Users</button>
    <ul *ngIf="users.length > 0">
      <li *ngFor="let user of users">{{ user.name }}</li>
    </ul>
  `
})
export class AppComponent {
  users: any[] = [];

  constructor(private userService: UserService) {}



  /*

In JavaScript, function() {} creates its own this context.
Inside that function, this does not refer to the component class.
Using .bind(this) is valid, but TypeScript still may complain unless it's typed correctly.
Assigning const self = this is a safe and TypeScript-friendly way.
  */

  loadUsers() {
  const self = this;

  this.userService.getUsers().subscribe({
    next: function(data: any) {
      console.log('Data loaded');
      self.users = data;  //  now using the correct context
    },
    error: function(error: any) {
      console.log('Handled by interceptor');
    }
  });
}

}
