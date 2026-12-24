import "server-only";
import { Pool } from "@neondatabase/serverless";
import { drizzle, type NeonDatabase } from "drizzle-orm/neon-serverless";
import * as schema from "@/db/schema";
import { requireDatabaseUrl } from "@/lib/env";

export type FluxDatabase = NeonDatabase<typeof schema>;

let cachedPool: Pool | null = null;
let cachedDb: FluxDatabase | null = null;

/**
 * Lazily initializes the Neon serverless WebSocket Pool and Drizzle client.
 *
 * Uses `drizzle-orm/neon-serverless` so interactive transactions (`db.transaction`)
 * are supported across related multi-table writes (user + identity creation,
 * session rotation, project versioning). Node.js 22+ provides native WebSocket.
 *
 * Lazy creation ensures `next build` and unit tests succeed without requiring
 * live DATABASE_URL credentials at module import time.
 */
export function getDb(): FluxDatabase {
  if (cachedDb) return cachedDb;

  const connectionString = requireDatabaseUrl();
  cachedPool = new Pool({ connectionString });
  cachedDb = drizzle({ client: cachedPool, schema });
  return cachedDb;
}
