import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { FormFieldConfig } from 'users/lib/core/models/form-field';

@Component({
  selector: 'lib-dynamic-form',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatError,
    MatFormField,
    MatLabel,
    MatInput,
    MatOption,
    MatSelect,
  ],
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.css',
})
export class DynamicForm implements OnInit {
  fields = input.required<FormFieldConfig[]>();
  submitLabel = input('Save');
  initialValue = input<Record<string, string>>({});

  formSubmit = output<Record<string, string>>();
  formCancel = output<void>();

  private readonly fb = inject(FormBuilder);
  form!: FormGroup;

  ngOnInit(): void {
    const initialValue = this.initialValue();
    const controls: Record<string, unknown> = {};
    for (const field of this.fields()) {
      controls[field.name] = this.fb.control(initialValue[field.name] ?? '', field.validators ?? []);
    }
    this.form = this.fb.group(controls);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.formSubmit.emit(this.form.value);
  }
}
