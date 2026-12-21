import { initFederation } from '@angular-architects/native-federation';
import { RemoteRoutesModule } from 'micro-ui-contracts';

async function start() {
  // Manifest mit den zu ladenden Micro-UIs wird ausgelesen
  const shellBaseUrl = new URL('./', document.baseURI);

  const response = await fetch(new URL('federation.manifest.json', shellBaseUrl));

  const manifest = await response.json();

  // Native Federation wird für die Remotes initialisiert
  const nf = await initFederation(manifest, {
    hostRemoteEntry: {
      url: new URL('remoteEntry.json', shellBaseUrl).href,
    },
  });

  // Exposed Routes der Remote Konfigurationen laden und mappen
  const remoteNames = Object.keys(manifest);

  const remoteRouteDefinitions = await Promise.all(
    remoteNames.map(async (remoteName) => {
      const remoteModule = await nf.loadRemoteModule<RemoteRoutesModule>(remoteName, './routes');

      return remoteModule.REMOTE_ROUTES.map((route) => ({
        ...route,
        remoteName,
      }));
    }),
  );

  // Kombinieren aller Routes
  const allRemoteRoutes = remoteRouteDefinitions.flat();

  // Angular mit den Routes starten
  const { bootstrap } = await import('./bootstrap');
  await bootstrap(nf, allRemoteRoutes);
}

start().catch(console.error);
