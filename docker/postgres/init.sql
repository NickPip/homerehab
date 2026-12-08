-- Runs once, the first time the Postgres container starts with an empty data volume.
-- The `homerehab` database (POSTGRES_DB) is created automatically and is used by the dev server.
-- The production container gets its own database: dev mode changes the schema on the fly ("push"),
-- while production only applies migrations, and the two must never share a database.
CREATE DATABASE homerehab_prod OWNER homerehab;
