import { RemoteRouteDefinition } from 'micro-ui-contracts'

export const REMOTE_ROUTES: RemoteRouteDefinition[] = [
    {
        path: 'schule',
        label: 'Schule',
        exposedModule: './Schule',
        exportName: 'SchuleComponent'
    },
    {
        path: 'lehrer',
        label: 'Lehrer',
        exposedModule: './Lehrer',
        exportName: 'LehrerComponent'
    },
    {
        path: 'schueler',
        label: 'Schueler',
        exposedModule: './Schueler',
        exportName: 'SchuelerComponent'
    },
    {
        path: 'klassen',
        label: 'Klassen',
        exposedModule: './Klassen',
        exportName: 'KlassenComponent'
    },
    {
        path: 'stundenplan',
        label: 'Stundenplan',
        exposedModule: './Stundenplan',
        exportName: 'StundenplanComponent'
    },
]