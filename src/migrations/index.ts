import * as migration_20260226_155531 from './20260226_155531';
import * as migration_20260226_165702 from './20260226_165702';

export const migrations = [
  {
    up: migration_20260226_155531.up,
    down: migration_20260226_155531.down,
    name: '20260226_155531',
  },
  {
    up: migration_20260226_165702.up,
    down: migration_20260226_165702.down,
    name: '20260226_165702'
  },
];
