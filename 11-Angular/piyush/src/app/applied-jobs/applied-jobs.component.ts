import { Component } from '@angular/core';
import { UserdataService } from '../userdata.service';

@Component({
  selector: 'app-applied-jobs',
  templateUrl: './applied-jobs.component.html',
  styleUrls: ['./applied-jobs.component.css']
})
export class AppliedJobsComponent {

  constructor(private service: UserdataService) { }
  jobs = this.service.getJob();

  revert(data: any) {
    console.log(data);
    alert("Successfully Reverted Application");
    this.service.revertApplication(data);
  }

}
