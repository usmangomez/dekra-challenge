import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { USERS_CONFIG } from 'users/lib/user.config';

import { UserFormModal } from './user-form-modal';

describe('UserFormModal', () => {
  let component: UserFormModal;
  let fixture: ComponentFixture<UserFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFormModal],
      providers: [
        provideHttpClient(),
        { provide: USERS_CONFIG, useValue: { apiUrl: 'http://localhost' } },
        { provide: MatDialogRef, useValue: { close: () => undefined } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UserFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
