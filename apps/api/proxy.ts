import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Origin protection for state-changing requests.
 *
 * The session cookie is SameSite=Lax, which is still attached to requests
 * initiated by other origins on the same registrable domain (this host serves
 * ~10 sibling subdomains). Without a server-side check, a form POST from any of
 * them would mutate the signed-in user's data. The attacker cannot read the
 * response, but the write lands.
 *
 * So every mutating request must carry an Origin (or Referer) we recognise.
 * Auth.js routes are exempt: they carry their own CSRF token/state cookie, and
 * the OAuth callback legitimately arrives from accounts.google.com.
 */
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function configuredOrigins(): string[] {
  const origins = new Set<string>();

  for (const value of [process.env.AUTH_URL, process.env.WEB_ORIGIN]) {
    if (!value) continue;
    try {
      origins.add(new URL(value).origin);
    } catch {
      // Malformed configuration is ignored; the check below then fails closed.
    }
  }

  return [...origins];
}

function originOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

/**
 * Development only: the dev runner picks whichever loopback port is free, so the
 * port is not known ahead of time and must not be pinned here.
 */
function isDevelopmentLocalhost(origin: string): boolean {
  if (process.env.NODE_ENV === "production") return false;
  try {
    const { hostname } = new URL(origin);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

function forbidden(reason: string) {
  return NextResponse.json(
    { error: "Cross-origin request rejected", reason },
    { status: 403 }
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthRoute = pathname.startsWith("/api/auth/");
  const allowed = configuredOrigins();

  if (MUTATING_METHODS.has(request.method) && !isAuthRoute) {
    const candidate =
      originOf(request.headers.get("origin")) ?? originOf(request.headers.get("referer"));

    if (!candidate) return forbidden("missing-origin");
    if (!allowed.includes(candidate) && !isDevelopmentLocalhost(candidate)) {
      return forbidden("untrusted-origin");
    }
  }

  // CORS: echo only known origins. The browser app is served same-origin in
  // production, so this exists purely for local development against the API.
  const requestOrigin = originOf(request.headers.get("origin"));
  const echoed =
    requestOrigin && (allowed.includes(requestOrigin) || isDevelopmentLocalhost(requestOrigin))
      ? requestOrigin
      : null;

  const response =
    request.method === "OPTIONS"
      ? new NextResponse(null, { status: echoed ? 204 : 403 })
      : NextResponse.next();

  if (echoed) {
    response.headers.set("Access-Control-Allow-Origin", echoed);
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
    response.headers.set("Access-Control-Max-Age", "86400");
  }

  // The response now depends on the request origin, so it must not be cached and
  // replayed for a different one.
  response.headers.append("Vary", "Origin");

  return response;
}

export const config = {
  matcher: "/api/:path*",
};
