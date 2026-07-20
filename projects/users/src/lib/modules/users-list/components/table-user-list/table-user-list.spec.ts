import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableUserList } from './table-user-list';

describe('TableUserList', () => {
  let component: TableUserList;
  let fixture: ComponentFixture<TableUserList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableUserList],
    }).compileComponents();

    fixture = TestBed.createComponent(TableUserList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
