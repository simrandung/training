// app/user.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs'; // Import Observable and of for demonstration

// Define a simple interface for a User
interface User {
  id: number;
  name: string;
  email: string;
}

/**
 * UserService provides user data to components.
 * It's marked with @Injectable({ providedIn: 'root' }) to make it a singleton
 * and tree-shakable, meaning it's automatically provided at the root level
 * and included in the bundle only if it's actually used.
 */
@Injectable({
  providedIn: 'root' // This makes the service a singleton and available throughout the app
})
export class UserService {

  private users: User[] = [
    { id: 1, name: 'Ramesh Babu', email: 'ramesh@gmail.com' },
    { id: 2, name: 'Bhanu', email: 'bhanu@hotmail.com' },
    { id: 3, name: 'Murli', email: 'murli@yahoo.com' },
    { id: 4, name: 'Chandu', email: 'chandu@yahoo.co.in' }
  ];

  constructor() {
    console.log('UserService instance created.');
  }

  /**
   * Returns an Observable of the list of users.
   * In a real application, this would typically involve an HttpClient call
   * to a backend API (e.g., `this.http.get<User[]>('/api/users')`).
   */
  getUsers(): Observable<User[]> {
    // Using `of` to simulate an asynchronous API call returning an Observable
    return of(this.users);
  }

  /**
   * Returns an Observable of a single user by ID.
   */
  getUserById(id: number): Observable<User | undefined> {
    const user = this.users.find(u => u.id === id);
    return of(user);
  }
}
