import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private fb = inject(FormBuilder);

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submitted = false;
  successMessage = '';

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.valid) {
      console.log('Formulario enviado:', this.contactForm.value);
      this.successMessage = '¡Mensaje enviado correctamente! Gracias por contactarme.';
      this.contactForm.reset();
      this.submitted = false;

      setTimeout(() => {
        this.successMessage = '';
      }, 5000);
    }
  }
}
