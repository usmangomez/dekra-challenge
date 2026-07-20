import { Component, effect, inject, OnInit, viewChild } from '@angular/core';
import { UsersStore } from 'users/lib/core/store/user.store';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

interface PeriodicElement {
  name: string;
  lastName: string;
  email: string;
  role: string;
}

@Component({
  selector: 'lib-users-list',
  imports: [
    MatProgressSpinner,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatCellDef,
    MatHeaderCellDef,
    MatRow,
    MatRowDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
  ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit {
  protected userStore = inject(UsersStore);
  displayedColumns: string[] = ['name', 'lastName', 'email', 'role'];

  dataSource = new MatTableDataSource<PeriodicElement>(null);

  paginator = viewChild<MatPaginator>('paginator');

  constructor() {
    effect(() => {
      const data = this.userStore.entities();
      if (data) {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator();
      }
    });
  }

  ngOnInit(): void {
    this.userStore.load();
  }
}
