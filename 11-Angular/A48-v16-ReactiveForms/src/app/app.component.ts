// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>User Registration Form</h2>

    <form [formGroup]="registrationForm" (ngSubmit)="submitForm()">

      <label for="name">Name:</label><br />
      <input id="name" type="text" formControlName="name" /><br />
      <span *ngIf="name.invalid && name.touched" style="color:red;">Name is required</span><br /><br />

      <label for="email">Email:</label><br />
      <input id="email" type="email" formControlName="email" /><br />
      <span *ngIf="email.invalid && email.touched" style="color:red;">Valid email is required</span><br /><br />

      <button type="submit" [disabled]="registrationForm.invalid">Register</button>
    </form>

    <div *ngIf="submitted" style="margin-top: 15px; color: green;">
      Form Submitted Successfully!
      <pre>{{ registrationForm.value | json }}</pre>
    </div>
  `
})
export class AppComponent implements OnInit {
  registrationForm!: FormGroup;
  submitted = false;

  ngOnInit(): void {
    this.registrationForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email])
    });
  }

  get name() {
    return this.registrationForm.get('name')!;
  }

  get email() {
    return this.registrationForm.get('email')!;
  }

  submitForm(): void {
    if (this.registrationForm.valid) {
      this.submitted = true;
      console.log('Form Submitted:', this.registrationForm.value);
    }
  }
}
