import { Pool } from "pg";

const pool = new Pool({
    user: "linlin",
    host: "localhost",
    database: "veyra",
    password: process.env.DB_PASSWORD || undefined,
    port: 5432
});

export default pool;