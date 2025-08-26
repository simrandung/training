import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  constructor(private Router:Router){}

  ngOnInit(): void {
  }
  
  loginpage(uname:string,pass:string){
    if (uname == "admin" && pass == "admin") {
      this.Router.navigate(['/news']);
      console.log("Login Success");
    }else{
      alert("Invalid User");
    }
  }

}
