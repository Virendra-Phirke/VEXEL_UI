import { describe, expect, it } from "vitest";
import { publicEnvSchema, serverEnvSchema } from "@/schemas/env";

describe("environment schemas", () => {
  it("accepts empty optional values during foundation setup", () => {
    const parsed = serverEnvSchema.safeParse({
      NODE_ENV: "development",
      NEXT_PUBLIC_APP_URL: "",
      DATABASE_URL: "",
      OPENAUTH_ISSUER: "",
      OPENAUTH_CLIENT_ID: "",
      OPENAUTH_CLIENT_SECRET: "",
      OPENAUTH_REDIRECT_URI: "",
      APP_SESSION_SECRET: "",
      APP_ENCRYPTION_KEY: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.DATABASE_URL).toBeUndefined();
      expect(parsed.data.OPENAUTH_ISSUER).toBeUndefined();
    }
  });

  it("rejects malformed URLs in server and public env schemas", () => {
    expect(
      serverEnvSchema.safeParse({
        NODE_ENV: "production",
        OPENAUTH_ISSUER: "not-a-url",
      }).success,
    ).toBe(false);

    expect(
      publicEnvSchema.safeParse({
        NEXT_PUBLIC_APP_URL: "ftp:invalid",
      }).success,
    ).toBe(false);

    expect(
      publicEnvSchema.safeParse({
        NEXT_PUBLIC_APP_URL: "javascript:alert(1)",
      }).success,
    ).toBe(false);
  });

  it("accepts valid HTTPS URLs with omitted optional keys", () => {
    const parsed = serverEnvSchema.safeParse({
      NODE_ENV: "production",
      NEXT_PUBLIC_APP_URL: "https://flux.example.com",
      OPENAUTH_ISSUER: "https://auth.flux.example.com",
      OPENAUTH_REDIRECT_URI: "https://flux.example.com/api/auth/callback",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.DATABASE_URL).toBeUndefined();
      expect(parsed.data.OPENAUTH_ISSUER).toBe("https://auth.flux.example.com");
    }
  });
});
