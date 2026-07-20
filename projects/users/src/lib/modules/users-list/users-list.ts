import { Component, inject, OnInit } from '@angular/core';
import { UsersStore } from 'users/lib/core/store/user.store';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TableUserList } from 'users/lib/modules/users-list/components/table-user-list/table-user-list';

@Component({
  selector: 'lib-users-list',
  imports: [MatProgressSpinner, TableUserList],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit {
  protected userStore = inject(UsersStore);

  ngOnInit(): void {
    this.userStore.load();
  }
}
