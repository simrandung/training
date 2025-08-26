import { Component } from '@angular/core';
import { UserdataService } from '../userdata.service';



@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent {

  constructor(public service: UserdataService) {
  }
  ud = this.service.getLoggedUser();
  email = this.ud[0].email;
  username = this.ud[0].username;

  
  ck() {
    console.log(this.ud);
  }

  jd = this.service.getJob();


  companyName = this.jd[this.jd.length - 1].companyName;
  designation = this.jd[this.jd.length - 1].title;

}
