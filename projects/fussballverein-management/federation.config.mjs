import {
  withNativeFederation,
  fromPackageJson,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'fussballverein-management',

  exposes: {
    './routes':
    './projects/fussballverein-management/src/app/remote.routes.ts',

    './Mannschaften':
    './projects/fussballverein-management/src/app/components/mannschaften/mannschaften.component.ts',

    './Matches':
    './projects/fussballverein-management/src/app/components/matches/matches.component.ts',

    './Mitglieder':
    './projects/fussballverein-management/src/app/components/mitglieder/mitglieder.component.ts',

    './Verein':
    './projects/fussballverein-management/src/app/components/verein/verein.component.ts'
  },

  //shareScope: autoShareScope({level: 'minor'}),

  shared: fromPackageJson().patch(['@angular/*'], { includeSecondaries: { keepAll: true } }),

  //sharedMappings: mappingsFromWorkspace({ singleton: true }).filter(['@my-org/*']).get(),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  // Please read our docs about configuring native federation:
  // https://native-federation.com/docs/v4/angular-adapter/configuration/

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
