import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Data } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  http: HttpClient;
  jsonUrl = 'assets/job_postings.json';
  jobposting: JobPosting[] = [];
  constructor(http: HttpClient) {
    this.http = http;
  }

  // getJobPostings(): Observable<JobPosting> {
  //   return this.http.get<JobPosting[]>(this.jsonUrl);
  // }

  fetched = false;

  fetchJobPostings() {
    this.http.get('/assets/job_postings.json').subscribe(data => {
      if (!this.fetched) {
        this.myConvert(data);
        this.fetched = true;
      }
    })

  }

  myConvert(data: any) {
    for (let o of data) {
      let e = new JobPosting(o.id, o.title, o.companyName, o.salary, o.eligibilityCriteria, o.rolesAndResponsibilities, o.location, o.timings);
      this.jobposting.push(e);
    }
  }

  getJobPostings() {
    console.log(this.jobposting);
    return this.jobposting;
  }

}

export class JobPosting {
  id: number;
  title: string;
  companyName: string;
  salary: string;
  eligibilityCriteria: string;
  rolesAndResponsibilities: string;
  location: string;
  timings: string;

  constructor(id: number, title: string, companyName: string, salary: string, eligibilityCriteria: string, rolesAndResponsibilities: string, location: string, timings: string) {
    this.id = id;
    this.title = title;
    this.companyName = companyName;
    this.salary = salary;
    this.eligibilityCriteria = eligibilityCriteria;
    this.rolesAndResponsibilities = rolesAndResponsibilities;
    this.location = location;
    this.timings = timings;
  }
}
