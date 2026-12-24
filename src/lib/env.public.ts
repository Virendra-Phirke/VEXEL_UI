import { publicEnvSchema, type PublicEnv } from "@/schemas/env";

export function getPublicEnv(): PublicEnv {
  const parsed = publicEnvSchema.safeParse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

  if (!parsed.success) {
    throw new Error("Invalid NEXT_PUBLIC_APP_URL configuration.");
  }

  return parsed.data;
}
