import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL!;

// Manual connection options to bypass URL parsing issues on some Node versions
const client = postgres(connectionString, { 
  prepare: false,
  ssl: 'require',
  max_lifetime: 60 * 30, // 30 minutes
});

export const db = drizzle(client, { 
  schema,
  logger: true // Force SQL logger in dev
});
