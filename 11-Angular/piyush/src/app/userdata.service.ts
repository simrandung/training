import { Injectable } from '@angular/core';
import { DataService } from './data.service';
import { JobPosting } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class UserdataService {

  users: User[] = [];
  jobPostings: JobPosting[] = [];
  loggedIn: User[] = [];
  constructor(private service: DataService) { }

  // Users data functions
  addUser(data: any) {
    this.users.push(data);
    console.log(this.users);
  }

  empty(){
    this.jobPostings = [];
  }

  getUser() {
    return this.users;
  }

  logged(data: any) {
    this.loggedIn=[];
    this.loggedIn.push(data);
  }

  getLoggedUser() {
    return this.loggedIn;
  }

  // User applied jobs functions

  addJob(data: any) {
    this.jobPostings.push(data);

  }

  getJob() {
    return this.jobPostings;
  }

  revertApplication(data: any) {
    const index = this.jobPostings.indexOf(data);
    if (index > -1) {
      this.jobPostings.splice(index, 1);
    }
  }

}

export interface User {
  email: string;
  username: string;
  mobile: string;
  password: string;
}
