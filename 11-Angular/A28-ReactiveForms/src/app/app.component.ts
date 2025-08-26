// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms'; // <--- Import these

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit { // <--- Implement OnInit

  registrationForm!: FormGroup; // Declare the FormGroup

  ngOnInit(): void {
    this.registrationForm = new FormGroup({
      // Define individual form controls with their initial values and validators
      username: new FormControl('', [
        Validators.required,        // Field is required
        Validators.minLength(3),    // Minimum length of 3 characters
        Validators.maxLength(20)    // Maximum length of 20 characters
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email            // Must be a valid email format
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6),    // Minimum length of 6 characters
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/) // At least one letter and one number
      ])
    });
  }

  // Method to handle form submission
  onSubmit(): void {
    if (this.registrationForm.valid) {
      console.log('Form Submitted!', this.registrationForm.value);
      // Here you would typically send the data to a backend service
      alert('Registration successful! Check console for data.');
      this.registrationForm.reset(); // Optionally reset the form after submission
    } else {
      console.log('Form is invalid. Please check errors.');
      // Optionally, mark all fields as touched to show errors immediately
      this.registrationForm.markAllAsTouched();
      alert('Please correct the form errors.');
    }
  }

  // Helper method to easily access form controls in the template
  get f() {
    return this.registrationForm.controls;
  }
}