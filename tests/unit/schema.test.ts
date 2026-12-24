import { getTableConfig } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";
import {
  appSessions,
  authIdentities,
  exportsTable,
  favorites,
  presets,
  projects,
  projectVersions,
  users,
} from "@/db/schema";

describe("database schema definitions", () => {
  it("defines all 8 required application tables", () => {
    const tables = [
      users,
      authIdentities,
      appSessions,
      projects,
      projectVersions,
      presets,
      favorites,
      exportsTable,
    ].map((t) => getTableConfig(t).name);

    expect(tables).toEqual([
      "users",
      "auth_identities",
      "app_sessions",
      "projects",
      "project_versions",
      "presets",
      "favorites",
      "exports",
    ]);
  });

  it("enforces required unique indexes and foreign keys", () => {
    const authIdConfig = getTableConfig(authIdentities);
    expect(authIdConfig.foreignKeys).toHaveLength(1);
    expect(
      authIdConfig.indexes.some((i) => i.config.unique),
    ).toBe(true);

    const sessionConfig = getTableConfig(appSessions);
    expect(
      sessionConfig.indexes.some(
        (i) => i.config.name === "app_sessions_token_hash_uidx" && i.config.unique,
      ),
    ).toBe(true);

    const favoriteConfig = getTableConfig(favorites);
    expect(
      favoriteConfig.indexes.some(
        (i) => i.config.name === "favorites_user_project_uidx" && i.config.unique,
      ),
    ).toBe(true);

    const versionConfig = getTableConfig(projectVersions);
    expect(
      versionConfig.indexes.some(
        (i) =>
          i.config.name === "project_versions_project_version_uidx" &&
          i.config.unique,
      ),
    ).toBe(true);
  });
});
