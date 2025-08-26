// app/user-list/user-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service'; // Import the UserService
import { Observable } from 'rxjs'; // Import Observable

// Define the User interface locally or import it from a shared file
interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-list',
  standalone: true, // Mark as standalone
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-blue-100 rounded-lg shadow-md">
      <h2 class="text-3xl font-bold text-blue-800 mb-4">User List</h2>
      <p class="text-lg text-blue-700 mb-4">Data fetched from the \`UserService\`.</p>
      <ul *ngIf="users$ | async as userList; else loading" class="list-disc pl-5">
        <li *ngFor="let user of userList" class="mb-2 p-2 bg-blue-50 rounded-md shadow-sm">
          <span class="font-semibold">{{ user.name }}</span> ({{ user.email }})
        </li>
      </ul>
      <ng-template #loading>
        <p class="text-blue-500">Loading users...</p>
      </ng-template>
    </div>
  `,
  styles: []
})
export class UserListComponent implements OnInit {
  // Observable to hold the users, allowing for async pipe in template
  users$: Observable<User[]> | undefined;

  constructor(private userService: UserService) {
    // The UserService is injected here
    console.log('UserListComponent created.');
  }

  ngOnInit(): void {
    // Call the service method to get users when the component initializes
    this.users$ = this.userService.getUsers();
    this.users$.subscribe(
      data => console.log('Users loaded:', data),
      error => console.error('Error loading users:', error)
    );
  }
}
