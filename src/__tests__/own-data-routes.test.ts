import { ownDataRoutes } from './helpers/own-data';

ownDataRoutes([
  { name: 'GET titan/console', load: async () => (await import('@/app/api/bff/titan/console/route')).GET, publicHalf: true },
], () => ({ data: { org: null, team: [], modules: [] } }));
