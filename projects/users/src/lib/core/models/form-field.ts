import { ValidatorFn } from '@angular/forms';

export type FormFieldType = 'text' | 'email' | 'select';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: FormFieldType;
  validators?: ValidatorFn[];
  options?: FormFieldOption[];
}
