import { Component, effect, input, viewChild } from '@angular/core';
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
import { User } from 'users/lib/core/models/user';

interface PeriodicElement {
  name: string;
  lastName: string;
  email: string;
  role: string;
}

@Component({
  selector: 'lib-table-user-list',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
    MatRow,
    MatRowDef,
    MatTable,
    MatHeaderCellDef,
  ],
  templateUrl: './table-user-list.html',
  styleUrl: './table-user-list.css',
})
export class TableUserList {
  displayedColumns: string[] = ['name', 'lastName', 'email', 'role'];
  dataSource = new MatTableDataSource<PeriodicElement>(null);

  paginator = viewChild<MatPaginator>('paginator');

  usersData = input<User[]>();

  constructor() {
    effect(() => {
      const data = this.usersData();
      if (data) {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator();
      }
    });
  }
}
