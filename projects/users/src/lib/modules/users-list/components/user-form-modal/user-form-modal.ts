import { Component, inject } from '@angular/core';
import { Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { DynamicForm } from 'users/lib/core/components/dynamic-form/dynamic-form';
import { FormFieldConfig } from 'users/lib/core/models/form-field';
import { User } from 'users/lib/core/models/user';
import { UsersStore } from 'users/lib/core/store/user.store';

export interface UserFormModalData {
  user: User;
}

@Component({
  selector: 'lib-user-form-modal',
  imports: [DynamicForm, MatDialogContent, MatDialogTitle],
  templateUrl: './user-form-modal.html',
  styleUrl: './user-form-modal.css',
})
export class UserFormModal {
  protected readonly dialogRef = inject(MatDialogRef<UserFormModal>);
  private readonly data = inject<UserFormModalData | null>(MAT_DIALOG_DATA, { optional: true });
  private readonly userStore = inject(UsersStore);

  protected readonly user = this.data?.user;
  protected readonly title = this.user ? 'Edit user' : 'New user';
  protected readonly submitLabel = this.user ? 'Save' : 'Create';

  protected readonly fields: FormFieldConfig[] = [
    { name: 'name', label: 'Name', type: 'text', validators: [Validators.required] },
    { name: 'lastName', label: 'Last name', type: 'text', validators: [Validators.required] },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      validators: [Validators.required, Validators.email],
    },
    {
      name: 'role',
      label: 'Role',
      type: 'select',
      validators: [Validators.required],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'User', value: 'user' },
      ],
    },
  ];

  onSubmit(value: Omit<User, 'id'>): void {
    const request = this.user
      ? this.userStore.update(this.user.id, value)
      : this.userStore.create(value);
    request.subscribe(() => this.dialogRef.close(true));
  }
}
