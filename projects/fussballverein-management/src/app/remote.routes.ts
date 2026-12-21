import { RemoteRouteDefinition } from 'micro-ui-contracts'

export const REMOTE_ROUTES: RemoteRouteDefinition[] = [
    {
        path: 'mannschaften',
        label: 'Mannschaften',
        exposedModule: './Mannschaften',
        exportName: 'MannschaftenComponent'
    },
    {
        path: 'matches',
        label: 'Matches',
        exposedModule: './Matches',
        exportName: 'MatchesComponent'
    },
    {
        path: 'mitglieder',
        label: 'Mitglieder',
        exposedModule: './Mitglieder',
        exportName: 'MitgliederComponent'
    },
    {
        path: 'verein',
        label: 'Verein',
        exposedModule: './Verein',
        exportName: 'VereinComponent'
    },
];