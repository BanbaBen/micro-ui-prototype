import { InjectionToken } from '@angular/core';
import type { RemoteRouteDefinition } from 'micro-ui-contracts';

export type LoadedRemoteRoute = RemoteRouteDefinition & {
  remoteName: string;
};

export const REMOTE_NAVIGATION =
  new InjectionToken<LoadedRemoteRoute[]>('REMOTE_NAVIGATION');