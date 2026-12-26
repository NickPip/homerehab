import * as migration_20261208_185033_initial from './20261208_185033_initial';
import * as migration_20261209_023905_blob_storage_prefix from './20261209_023905_blob_storage_prefix';
import * as migration_20261209_040155_callback_leads from './20261209_040155_callback_leads';
import * as migration_20261209_050830_lead_source from './20261209_050830_lead_source';
import * as migration_20261225_183901_facebook_post from './20261225_183901_facebook_post';
import * as migration_20261226_203703_telegram_reviewer from './20261226_203703_telegram_reviewer';

export const migrations = [
  {
    up: migration_20261208_185033_initial.up,
    down: migration_20261208_185033_initial.down,
    name: '20261208_185033_initial',
  },
  {
    up: migration_20261209_023905_blob_storage_prefix.up,
    down: migration_20261209_023905_blob_storage_prefix.down,
    name: '20261209_023905_blob_storage_prefix',
  },
  {
    up: migration_20261209_040155_callback_leads.up,
    down: migration_20261209_040155_callback_leads.down,
    name: '20261209_040155_callback_leads',
  },
  {
    up: migration_20261209_050830_lead_source.up,
    down: migration_20261209_050830_lead_source.down,
    name: '20261209_050830_lead_source',
  },
  {
    up: migration_20261225_183901_facebook_post.up,
    down: migration_20261225_183901_facebook_post.down,
    name: '20261225_183901_facebook_post',
  },
  {
    up: migration_20261226_203703_telegram_reviewer.up,
    down: migration_20261226_203703_telegram_reviewer.down,
    name: '20261226_203703_telegram_reviewer'
  },
];
