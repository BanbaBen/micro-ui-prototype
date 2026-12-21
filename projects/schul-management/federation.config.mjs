import {
  withNativeFederation,
  fromPackageJson,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'schul-management',

  exposes: {
    './routes':
    './projects/schul-management/src/app/remote.routes.ts',

    './Schule':
    './projects/schul-management/src/app/components/schule/schule.component.ts',

    './Lehrer':
    './projects/schul-management/src/app/components/lehrer/lehrer.component.ts',

    './Schueler':
    './projects/schul-management/src/app/components/schueler/schueler.component.ts',

    './Klassen':
    './projects/schul-management/src/app/components/klassen/klassen.component.ts',

    './Stundenplan':
    './projects/schul-management/src/app/components/stundenplan/stundenplan.component.ts'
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
