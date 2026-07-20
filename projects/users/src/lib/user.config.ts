import { InjectionToken, makeEnvironmentProviders, EnvironmentProviders } from '@angular/core';

export interface UsersConfig {
  apiUrl: string;
}

export const USERS_CONFIG = new InjectionToken<UsersConfig>('USERS_CONFIG');

export function provideUsers(config: UsersConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: USERS_CONFIG, useValue: config }]);
}
