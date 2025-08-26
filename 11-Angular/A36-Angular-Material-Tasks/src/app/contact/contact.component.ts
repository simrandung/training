import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm: FormGroup;
  
    constructor(private fb: FormBuilder, private router: Router) {
      this.contactForm = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]]
      //   confirmPassword: ['', Validators.required]
      // }, { validators: this.passwordMatchValidator() 
    });
    }
  
    // passwordMatchValidator(): ValidatorFn {
    //   return (control: FormGroup): ValidationErrors | null => {
    //     const password = control.get('password');
    //     const confirmPassword = control.get('confirmPassword');
    //     return password && confirmPassword && password.value !== confirmPassword.value
    //       ? { mismatch: true }
    //       : null;
    //   };
    // }
  
    onSubmit() {
      if (this.contactForm.valid) {
        console.log('Form Submitted', this.contactForm.value);
        // Add your registration logic here (e.g., API call)
        this.router.navigate(['']);
      }
    }

}
