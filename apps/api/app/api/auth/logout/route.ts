import { signOut } from "@/auth";
import { NextResponse } from "next/server";
import { serverError } from "@/lib/apiError";

export async function POST() {
  try {
    await signOut({ redirect: false });
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError("/api/auth/logout", error);
  }
}
