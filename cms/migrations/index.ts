import * as migration_20261208_185033_initial from './20261208_185033_initial';
import * as migration_20261209_023905_blob_storage_prefix from './20261209_023905_blob_storage_prefix';

export const migrations = [
  {
    up: migration_20261208_185033_initial.up,
    down: migration_20261208_185033_initial.down,
    name: '20261208_185033_initial',
  },
  {
    up: migration_20261209_023905_blob_storage_prefix.up,
    down: migration_20261209_023905_blob_storage_prefix.down,
    name: '20261209_023905_blob_storage_prefix'
  },
];
