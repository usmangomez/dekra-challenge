import { Component, inject } from '@angular/core';
import { Validators } from '@angular/forms';
import { MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { DynamicForm } from 'users/lib/core/components/dynamic-form/dynamic-form';
import { FormFieldConfig } from 'users/lib/core/models/form-field';
import { User } from 'users/lib/core/models/user';
import { UsersStore } from 'users/lib/core/store/user.store';

@Component({
  selector: 'lib-create-user-modal',
  imports: [DynamicForm, MatDialogContent, MatDialogTitle],
  templateUrl: './create-user-modal.html',
  styleUrl: './create-user-modal.css',
})
export class CreateUserModal {
  protected readonly dialogRef = inject(MatDialogRef<CreateUserModal>);
  private readonly userStore = inject(UsersStore);

  protected readonly fields: FormFieldConfig[] = [
    { name: 'name', label: 'Nombre', type: 'text', validators: [Validators.required] },
    { name: 'lastName', label: 'Apellido', type: 'text', validators: [Validators.required] },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      validators: [Validators.required, Validators.email],
    },
    {
      name: 'role',
      label: 'Rol',
      type: 'select',
      validators: [Validators.required],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Usuario', value: 'user' },
      ],
    },
  ];

  onSubmit(value: Omit<User, 'id'>): void {
    this.userStore.create(value).subscribe(() => this.dialogRef.close(true));
  }
}
