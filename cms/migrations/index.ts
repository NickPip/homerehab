import * as migration_20261208_185033_initial from './20261208_185033_initial';

export const migrations = [
  {
    up: migration_20261208_185033_initial.up,
    down: migration_20261208_185033_initial.down,
    name: '20261208_185033_initial'
  },
];
