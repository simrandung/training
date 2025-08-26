import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-list',
  template: `
    <h2>User List</h2>
    <ul *ngFor="let user of users">
      <li>{{ user.name }} - {{ user.email }}
        <button (click)="deleteUser(user._id)">Delete</button>
      </li>
    </ul>
  `
})
export class UserListComponent implements OnInit {
  users: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }
  
  loadUsers() {
    this.userService.getUsers().subscribe(data => this.users = data as any[]);
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe(() => this.loadUsers());
  }
}
