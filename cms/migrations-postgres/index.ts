import * as migration_20261229_180100_inicial from './20261229_180100_inicial';

export const migrations = [
  {
    up: migration_20261229_180100_inicial.up,
    down: migration_20261229_180100_inicial.down,
    name: '20261229_180100_inicial'
  },
];
