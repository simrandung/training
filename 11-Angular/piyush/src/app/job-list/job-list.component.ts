// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-job-list',
//   templateUrl: './job-list.component.html',
//   styleUrls: ['./job-list.component.css']
// })
// export class JobListComponent {

// }

import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';
import { PageEvent } from '@angular/material/paginator';
import { JobPosting } from '../data.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../dialog/dialog.component';
import { UserdataService } from '../userdata.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-job-list',
  templateUrl: 'job-list.component.html'
})
export class JobListComponent implements OnInit {

  jobPostings: JobPosting[] = [];
  searchText: string = "";


  service: DataService;
  constructor(service: DataService, public dialog: MatDialog, private uservice: UserdataService, public router: Router) {
    this.service = service;
  }




  ngOnInit(): void {
    this.service.fetchJobPostings();
    this.jobPostings = this.service.getJobPostings();
    console.log(this.jobPostings);
  }

  getfilteredJobs(): JobPosting[] {
    if (!this.searchText.trim()) {
      return [];
    }
    const text = this.searchText.toLowerCase();
    const filtered = this.jobPostings.filter(job =>
      job.title.toLocaleLowerCase().includes(text) ||
      job.companyName.toLocaleLowerCase().includes(text) ||
      job.salary.toLocaleLowerCase().includes(text) ||
      job.location.toLocaleLowerCase().includes(text) ||
      job.rolesAndResponsibilities.toLocaleLowerCase().includes(text)
    )
    console.log(filtered);
    return filtered;
  }

  postData(data: any) {
    this.uservice.addJob(data);
  }

  openDialog(data: any) {

    const ud = this.uservice.getJob();
    let flag = false;
    const d = this.uservice.getUser();


    for (let i = 0; i < ud.length; i++) {
      if (ud[i].id === data.id) {
        flag = true;
        break;
      }
    }


    if (d.length == 0) {
      alert("Login before applying");
      this.router.navigate(['/login'])
    } else if (flag === true) {
      alert("Already Applied");
    } else {
      this.postData(data);
      this.dialog.open(DialogComponent);
    }

  }
}

