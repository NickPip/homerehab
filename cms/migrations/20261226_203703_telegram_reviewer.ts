import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ADD COLUMN "reviewed_in_telegram_by" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_reviewed_in_telegram_by" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" DROP COLUMN "reviewed_in_telegram_by";
  ALTER TABLE "_posts_v" DROP COLUMN "version_reviewed_in_telegram_by";`)
}
