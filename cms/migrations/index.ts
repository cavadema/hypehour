import * as migration_20261229_153409_inicial from './20261229_153409_inicial';

export const migrations = [
  {
    up: migration_20261229_153409_inicial.up,
    down: migration_20261229_153409_inicial.down,
    name: '20261229_153409_inicial'
  },
];
