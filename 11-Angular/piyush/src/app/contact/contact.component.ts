import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', [Validators.required]],
    query: ['', [Validators.required, Validators.minLength(20)]]
  })

  constructor(private fb: FormBuilder) { }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log(this.contactForm.value);
      alert(`Contact us data : ${JSON.stringify(this.contactForm.value)}`);

    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
