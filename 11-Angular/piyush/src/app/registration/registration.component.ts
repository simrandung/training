import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserdataService } from '../userdata.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phone: ['', [Validators.required]],
    username: ['', [Validators.required]]
  })

  constructor(private fb: FormBuilder, public service: UserdataService, private router: Router) { }

  onSubmit() {
    if (this.registerForm.valid) {
      alert(`Registration Data : ${JSON.stringify(this.registerForm.value)}`);
      this.service.addUser(this.registerForm.value);
      this.router.navigate(['/login']);

    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
