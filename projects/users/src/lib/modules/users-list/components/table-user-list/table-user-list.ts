import { Component, effect, input, output, viewChild } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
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

@Component({
  selector: 'lib-table-user-list',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatIcon,
    MatIconButton,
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
  displayedColumns: string[] = ['name', 'lastName', 'email', 'role', 'actions'];
  dataSource = new MatTableDataSource<User>(null);

  paginator = viewChild<MatPaginator>('paginator');

  usersData = input<User[]>();

  edit = output<User>();
  remove = output<User>();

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
