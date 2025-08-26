import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserdataService } from '../userdata.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginform = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  })

  constructor(private fb: FormBuilder, public service: UserdataService, private router: Router) { }

  onSubmit() {

    const userd = this.service.users;


    const loginData = this.loginform.value;
    console.log(loginData);


    let flag = false;

    if (userd.length == 0) {
      alert("User not registered !")
    }

    for (let i = 0; i < userd.length; i++) {
      if (userd[i].email === loginData.email && userd[i].password === loginData.password) {
        console.log("Login successfull");
        alert("Login Successfull");
        this.service.logged(userd[i]);
        this.service.empty();
        flag = true;


        this.router.navigate(['/home']);
      }
    }

    if (flag == false) {
      console.log("Username or Password is incorrect");
      alert("Username or Password is incorrect");
    }
  }
}
