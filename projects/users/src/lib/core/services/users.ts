import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { USERS_CONFIG } from 'users';
import { User } from 'users/lib/core/models/user';

@Injectable({
  providedIn: 'root',
})
export class Users {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${inject(USERS_CONFIG).apiUrl}/users`;

  list() {
    return this.http.get<User[]>(this.baseUrl);
  }

  create(dto: Omit<User, 'id'>) {
    return this.http.post<User>(this.baseUrl, dto);
  }

  update(id: string, dto: Partial<User>) {
    return this.http.put<User>(`${this.baseUrl}/${id}`, dto);
  }

  remove(id: string) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
