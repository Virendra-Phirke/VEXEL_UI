import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle/migrations",
  dbCredentials: {
    // Only required when running commands that connect to Neon (push/migrate/studio).
    // Local `drizzle-kit generate` / `check` only inspect src/db/schema.ts.
    url: databaseUrl ?? "postgresql://placeholder:placeholder@localhost:5432/flux_placeholder",
  },
  strict: true,
  verbose: true,
});
