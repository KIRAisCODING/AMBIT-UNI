import { NextResponse } from "next/server";

/**
 * Stable server-error response for API routes.
 *
 * Route handlers used to return `error.message` to the client, which forwarded
 * Prisma's own text: field paths for validation errors, constraint and column
 * names for known request errors, and the datasource host for initialization
 * errors. That is a free schema map for anyone probing the API.
 *
 * Detail now goes to the server log only, tagged with a short request id that is
 * also returned to the client so a report can be matched to a log line.
 */
export function serverError(context: string, error: unknown): NextResponse {
  const requestId = Math.random().toString(36).slice(2, 10);
  const detail = error instanceof Error ? `${error.name}: ${error.message}` : String(error);

  console.error(`[api] ${context} failed (requestId=${requestId}): ${detail}`);

  return NextResponse.json(
    { error: "Internal server error", requestId },
    { status: 500 }
  );
}
