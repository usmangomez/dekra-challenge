import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { MatDialogRef } from '@angular/material/dialog';
import { USERS_CONFIG } from 'users/lib/user.config';

import { CreateUserModal } from './create-user-modal';

describe('CreateUserModal', () => {
  let component: CreateUserModal;
  let fixture: ComponentFixture<CreateUserModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateUserModal],
      providers: [
        provideHttpClient(),
        { provide: USERS_CONFIG, useValue: { apiUrl: 'http://localhost' } },
        { provide: MatDialogRef, useValue: { close: () => undefined } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateUserModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
