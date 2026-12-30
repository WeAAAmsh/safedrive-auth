import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appEnglishOnly]', // used inside the html as an attribute
})
export class EnglishOnly {

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {

    // allow shortcuts (ctrl+C, ctrl+V, ...)
    if (event.ctrlKey || event.metaKey) {
      return;
    }

    // allow special keys
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete', 'Home', 'End', 'Shift', 'Enter'];

    if (allowedKeys.includes(event.key)) {
      return;
    }

    // allow english letters, numbers, spaces and  - . _ @
    if (!/^[a-zA-Z0-9 ._@-]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {

    event.preventDefault();

    const input = event.target as HTMLInputElement;

    const pastedText = event.clipboardData?.getData('text') || '';

    const cleanText = pastedText.replace(/[^a-zA-Z0-9 ._@-]/g, '');

    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;

    input.value = input.value.substring(0, start) + cleanText + input.value.substring(end);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
