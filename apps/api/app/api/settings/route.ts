import { prisma } from "@/lib/prisma";
import { authenticateAndRateLimit } from "@/lib/rateLimit";
import { NextResponse } from "next/server";

const THEMES = new Set(["light", "dark"]);
const BOOLEAN_FIELDS = [
  "dailyReviewReminder",
  "streakAlerts",
  "calendarSync",
  "onboardingCompleted",
] as const;

type SettingsInput = {
  userName?: string;
  userEmail?: string;
  theme?: string;
  dailyReviewReminder?: boolean;
  streakAlerts?: boolean;
  calendarSync?: boolean;
  onboardingCompleted?: boolean;
};

function validateSettingsInput(
  body: unknown
): { data: SettingsInput } | { error: string } {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { error: "Invalid request body." };
  }

  const input = body as Record<string, unknown>;
  const data: SettingsInput = {};

  if (input.userName !== undefined) {
    if (
      typeof input.userName !== "string" ||
      input.userName.trim().length === 0 ||
      input.userName.trim().length > 120
    ) {
      return { error: "userName must be a non-empty string (max 120)." };
    }
    data.userName = input.userName.trim();
  }

  if (input.userEmail !== undefined) {
    if (
      typeof input.userEmail !== "string" ||
      input.userEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.userEmail)
    ) {
      return { error: "userEmail must be a valid email address." };
    }
    data.userEmail = input.userEmail;
  }

  if (input.theme !== undefined) {
    if (typeof input.theme !== "string" || !THEMES.has(input.theme)) {
      return { error: "theme must be one of: light, dark." };
    }
    data.theme = input.theme;
  }

  for (const field of BOOLEAN_FIELDS) {
    if (input[field] !== undefined) {
      if (typeof input[field] !== "boolean") {
        return { error: `${field} must be a boolean.` };
      }
      data[field] = input[field] as boolean;
    }
  }

  return { data };
}

export async function GET() {
  try {
    const { session, errorResponse } = await authenticateAndRateLimit("read");
    if (errorResponse) return errorResponse;

    const userId = session.user.id;

    let settings = await prisma.settings.findUnique({
      where: { userId },
    });

    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          userId,
          userName: session.user.name || "Senior Product Designer",
          userEmail: session.user.email || "architect@ambit.ai",
          theme: "light",
          dailyReviewReminder: true,
          streakAlerts: true,
          calendarSync: false,
          onboardingCompleted: false,
        },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to load settings", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { session, errorResponse } = await authenticateAndRateLimit("write");
    if (errorResponse) return errorResponse;

    const userId = session.user.id;

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body." },
        { status: 400 }
      );
    }

    const result = validateSettingsInput(body);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    const input = result.data;

    const settings = await prisma.settings.upsert({
      where: { userId },
      update: input,
      create: {
        userId,
        userName:
          input.userName || session.user.name || "Senior Product Designer",
        userEmail:
          input.userEmail || session.user.email || "architect@ambit.ai",
        theme: input.theme || "light",
        dailyReviewReminder: input.dailyReviewReminder ?? true,
        streakAlerts: input.streakAlerts ?? true,
        calendarSync: input.calendarSync ?? false,
        onboardingCompleted: input.onboardingCompleted ?? false,
      },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Failed to update settings", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
