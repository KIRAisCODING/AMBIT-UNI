import { NextRequest } from "next/server";
import { handlers } from "@/auth";

function withPublicOrigin(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  if (!forwardedHost) return request;

  const { protocol, pathname, search } = request.nextUrl;
  const origin = `${protocol}//${forwardedHost}`;
  if (!URL.canParse(origin)) return request;

  // Next.js constructs the API request URL using the API server's port.
  return new NextRequest(`${new URL(origin).origin}${pathname}${search}`, request);
}

export function GET(request: NextRequest) {
  return handlers.GET(withPublicOrigin(request));
}

export function POST(request: NextRequest) {
  return handlers.POST(withPublicOrigin(request));
}
