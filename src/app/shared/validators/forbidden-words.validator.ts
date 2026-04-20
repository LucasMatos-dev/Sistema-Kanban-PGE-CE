import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validator for reactive forms.
 * Checks if the control value contains any of the forbidden words.
 */
export function forbiddenWordsValidator(forbiddenWords: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value || forbiddenWords.length === 0) {
      return null;
    }

    const text = control.value.toLowerCase();
    const foundWord = forbiddenWords.find(word => text.includes(word.toLowerCase()));

    return foundWord ? { forbiddenWord: { found: foundWord } } : null;
  };
}
