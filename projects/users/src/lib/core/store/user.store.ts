import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import {
  withEntities,
  setAllEntities,
  addEntity,
  updateEntity,
  removeEntity,
} from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { Observable, mergeMap, pipe, switchMap, tap } from 'rxjs';
import { Users } from 'users/lib/core/services/users';
import { User } from 'users/lib/core/models/user';

interface UsersState {
  loading: boolean;
  error: string | null;
}
const initialState: UsersState = { loading: false, error: null };

export const UsersStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<User>(),
  withComputed((store) => ({
    count: computed(() => store.entities().length),
    isEmpty: computed(() => store.entities().length === 0),
  })),
  withMethods((store, api = inject(Users)) => ({
    load: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() =>
          api.list().pipe(
            tapResponse({
              next: (users) => patchState(store, setAllEntities(users), { loading: false }),
              error: () =>
                patchState(store, { loading: false, error: 'No se pudieron cargar los usuarios' }),
            }),
          ),
        ),
      ),
    ),

    create(dto: Omit<User, 'id'>): Observable<User> {
      patchState(store, { loading: true, error: null });
      return api.create(dto).pipe(
        tapResponse({
          next: (user) => patchState(store, addEntity(user), { loading: false }),
          error: () => patchState(store, { loading: false, error: 'No se pudo crear el usuario' }),
        }),
      );
    },

    update(id: string, changes: Partial<User>): Observable<User> {
      patchState(store, { loading: true, error: null });
      return api.update(id, changes).pipe(
        tapResponse({
          next: (user) =>
            patchState(store, updateEntity({ id, changes: user }), { loading: false }),
          error: () =>
            patchState(store, { loading: false, error: 'No se pudo actualizar el usuario' }),
        }),
      );
    },

    remove: rxMethod<string>(
      pipe(
        mergeMap((id) =>
          api.remove(id).pipe(
            tapResponse({
              next: () => patchState(store, removeEntity(id)),
              error: () => patchState(store, { error: 'No se pudo eliminar el usuario' }),
            }),
          ),
        ),
      ),
    ),
  })),
);
