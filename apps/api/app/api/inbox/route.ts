import { authenticateAndRateLimit } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import { CaptureStatus, Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { normalizeCaptureIntent, serializeCapture } from "./captureIntent";

export async function GET(req: Request) {
  try {
    const { session, errorResponse } = await authenticateAndRateLimit("read");
    if (errorResponse) return errorResponse;

    const { searchParams } = new URL(req.url);
    const statusParam = searchParams.get("status")?.toUpperCase();

    const where: Prisma.CaptureWhereInput = {
      userId: session.user.id,
    };

    if (statusParam === "ALL") {
      // Return all captures
    } else if (statusParam === "TRASHED") {
      where.status = CaptureStatus.TRASHED;
    } else if (statusParam === "PROMOTED") {
      where.status = CaptureStatus.PROMOTED;
    } else {
      where.status = CaptureStatus.INBOX;
    }

    const captures = await prisma.capture.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    // Format for client with backwards-compatible attributes
    const mapped = captures.map(serializeCapture);

    return NextResponse.json(mapped);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, errorResponse } = await authenticateAndRateLimit("write");
    if (errorResponse) return errorResponse;

    const body = await req.json().catch(() => ({}));
    const rawContent = (body.content || body.rawContent || "").trim();

    if (!rawContent) {
      return NextResponse.json(
        { error: "Content must not be empty" },
        { status: 400 }
      );
    }

    if (rawContent.length > 10000) {
      return NextResponse.json(
        { error: "Content exceeds maximum length of 10,000 characters" },
        { status: 400 }
      );
    }

    // Intent is optional, but an explicit unsupported value is a client error.
    const intent = normalizeCaptureIntent(body.type);
    if (!intent.ok) {
      return NextResponse.json({ error: intent.error }, { status: 400 });
    }

    const capture = await prisma.capture.create({
      data: {
        userId: session.user.id,
        content: rawContent,
        status: CaptureStatus.INBOX,
        intendedType: intent.value,
      },
    });

    return NextResponse.json(serializeCapture(capture), { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
