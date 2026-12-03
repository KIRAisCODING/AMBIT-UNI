import { auth } from "@/auth";
import { NextResponse } from "next/server";

// Simple in-memory cache
const cache = new Map<string, { count: number; resetTime: number }>();

export const LIMIT_CONFIGS = {
  ai: { limit: 10, windowMs: 60 * 1000 },             // 10 per minute
  feedback: { limit: 5, windowMs: 60 * 60 * 1000 },   // 5 per hour
  write: { limit: 60, windowMs: 60 * 1000 },         // 60 per minute
  read: { limit: 300, windowMs: 60 * 1000 },         // 300 per minute
};

/**
 * Checks if the user has exceeded their rate limit for the given category.
 * Returns a 429 NextResponse if rate limit exceeded, otherwise returns null.
 */
export function checkRateLimit(
  category: keyof typeof LIMIT_CONFIGS,
  userId: string
): NextResponse | null {
  const key = `${userId}:${category}`;
  const config = LIMIT_CONFIGS[category];
  const now = Date.now();

  // Lazy cache cleanup to prevent memory leaks
  if (cache.size > 10000) {
    for (const [k, v] of cache.entries()) {
      if (now > v.resetTime) {
        cache.delete(k);
      }
    }
  }

  const record = cache.get(key);

  if (!record || now > record.resetTime) {
    cache.set(key, { count: 1, resetTime: now + config.windowMs });
    return null;
  }

  if (record.count >= config.limit) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    const response = NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
    response.headers.set("Retry-After", String(retryAfter));
    return response;
  }

  record.count += 1;
  return null;
}

// Test harness hook for isolated integration testing (only active under NODE_ENV === "test")
let testSessionOverride: AuthenticatedSession | null | undefined = undefined;

/**
 * Minimal authenticated session contract used by API handlers.
 * Auth.js supplies the same shape via `auth()`.
 */
export type AuthenticatedSession = {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  };
};

export function __setTestSession(session: AuthenticatedSession | null) {
  testSessionOverride = session;
}

type AuthenticationResult =
  | { session: AuthenticatedSession; errorResponse?: never }
  | { session?: never; errorResponse: NextResponse };

/** Authenticates the request and applies the selected rate limit. */
export async function authenticateAndRateLimit(
  category: keyof typeof LIMIT_CONFIGS
): Promise<AuthenticationResult> {
  const resolved =
    process.env.NODE_ENV === "test" && testSessionOverride !== undefined
      ? testSessionOverride
      : await auth();

  if (typeof resolved?.user?.id !== "string" || !resolved.user.id) {
    return { errorResponse: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }

  const session: AuthenticatedSession = {
    user: {
      id: resolved.user.id,
      name: resolved.user.name,
      email: resolved.user.email,
    },
  };

  const limitResponse = checkRateLimit(category, session.user.id);
  if (limitResponse) {
    return { errorResponse: limitResponse };
  }

  return { session };
}
