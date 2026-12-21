export interface RemoteRouteDefinition {
  path: string;
  label: string;
  exposedModule: string;
  exportName: string;
}

export interface RemoteRoutesModule {
  REMOTE_ROUTES: RemoteRouteDefinition[];
}