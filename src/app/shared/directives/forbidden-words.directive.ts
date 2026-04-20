import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appForbiddenWords]',
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: ForbiddenWordsDirective,
    multi: true
  }],
  standalone: true
})
export class ForbiddenWordsDirective implements Validator {
  @Input('appForbiddenWords') forbiddenWords: string[] = [];

  validate(control: AbstractControl): ValidationErrors | null {
    if (!control.value || this.forbiddenWords.length === 0) {
      return null;
    }

    const text = control.value.toLowerCase();
    const foundWord = this.forbiddenWords.find(word => text.includes(word.toLowerCase()));

    return foundWord ? { forbiddenWord: { found: foundWord } } : null;
  }
}
