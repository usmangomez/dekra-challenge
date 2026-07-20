import { Component, inject, OnInit } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { UsersStore } from 'users/lib/core/store/user.store';
import { CreateUserModal } from 'users/lib/modules/users-list/components/create-user-modal/create-user-modal';
import { TableUserList } from 'users/lib/modules/users-list/components/table-user-list/table-user-list';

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
    this.dialog.open(CreateUserModal, { width: '24rem' });
  }
}
