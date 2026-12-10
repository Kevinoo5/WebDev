const Pool = require("pg").Pool;

const pool = new Pool({
  user: "postgres",
  password: "parool",
  database: "testWad",
  host: "localhost",
  port: "5432",
});

const execute = async (query) => {
  try {
    await pool.query(query);
    return true;
  } catch (error) {
    console.error(error.stack);
    return false;
  }
};

const createTblQuery = `
    CREATE TABLE IF NOT EXISTS "posttable" (
        "id" SERIAL PRIMARY KEY,
        "title" VARCHAR(200) NOT NULL,
        "body" VARCHAR(200) NOT NULL,
        "urllink" VARCHAR(200),
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    ALTER TABLE "posttable"
    ADD COLUMN IF NOT EXISTS "created_at" TIMESTAMPTZ NOT NULL DEFAULT now();

    CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR(200) NOT NULL UNIQUE,
        "password" VARCHAR(200) NOT NULL
    );
`;

execute(createTblQuery).then((result) => {
  if (result) {
    console.log('tables is are ready');
  }
});

module.exports = pool;
