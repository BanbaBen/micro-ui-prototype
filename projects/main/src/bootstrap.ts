import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { NativeFederationResult } from '@angular-architects/native-federation';
import { LoginComponent } from './app/components/login/login.component';
import { DashboardComponent } from './app/components/dashboard/dashboard.component';
import { authGuard } from './app/guards/auth.guard';
import { REMOTE_NAVIGATION } from './app/remote-navigation';

export function bootstrap(nf: NativeFederationResult, remoteRoutes: any[]) {
  // Remote routes werden dynamisch erstellt
  const federatedRoutes: Routes = remoteRoutes.map((route) => ({
    path: route.path,
    data: {
      label: route.label,
      remoteName: route.remoteName,
    },
    loadComponent: () =>
      nf
        .loadRemoteModule(route.remoteName, route.exposedModule)
        .then((module: any) => module[route.exportName]),
  }));

  // Native Host Routes und Remote Routes kombinieren
  const routes: Routes = [
    {
      path: 'login',
      component: LoginComponent,
    },
    {
      path: 'dashboard',
      component: DashboardComponent,
      canActivate: [authGuard],
      children: [
        {
          path: '',
          pathMatch: 'full',
          redirectTo: federatedRoutes[0]?.path ?? ''
        },
        ...federatedRoutes,
      ],
    },
    {
      path: '',
      redirectTo: 'login',
      pathMatch: 'full',
    },
    {
      path: '**',
      redirectTo: 'login',
    },
  ];

  return bootstrapApplication(App, {
    ...appConfig,
    providers: [
      ...(appConfig.providers ?? []),
      provideRouter(routes),
      {
        provide: REMOTE_NAVIGATION,
        useValue: remoteRoutes,
      },
    ],
  });
}
