import { Component, inject, OnInit } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ConfirmDialog } from 'users/lib/core/components/confirm-dialog/confirm-dialog';
import { User } from 'users/lib/core/models/user';
import { UsersStore } from 'users/lib/core/store/user.store';
import { TableUserList } from 'users/lib/modules/users-list/components/table-user-list/table-user-list';
import { UserFormModal } from 'users/lib/modules/users-list/components/user-form-modal/user-form-modal';

@Component({
  selector: 'lib-users-list',
  imports: [MatButton, MatProgressSpinner, TableUserList],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit {
  protected userStore = inject(UsersStore);
  private readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    this.userStore.load();
  }

  openCreateUserModal(): void {
    this.dialog.open(UserFormModal, { width: '24rem' });
  }

  openEditUserModal(user: User): void {
    this.dialog.open(UserFormModal, { width: '24rem', data: { user } });
  }

  confirmRemoveUser(user: User): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '24rem',
      data: {
        title: 'Delete user',
        message: `Are you sure you want to delete ${user.name} ${user.lastName}? This action cannot be undone.`,
        confirmLabel: 'Delete',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.userStore.remove(user.id);
      }
    });
  }
}
