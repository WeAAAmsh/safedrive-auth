import { AbstractControl, ValidationErrors } from '@angular/forms';

// at least 8 char ....lowercase + uppercase char ...num +special char
export function isStrongPassword(p: string) {
  return p.length >= 8 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p);
}

// the validator used in the forms: null = valid, an object = error
export function strongPassword(control: AbstractControl): ValidationErrors | null {
  return isStrongPassword(control.value ?? '') ? null : { weakPassword: true };
}
