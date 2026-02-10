import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

/**
 * Health check: verifies the app can connect to the database.
 * GET /api/health returns { ok: true } if DB is reachable.
 */
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, database: "connected" });
  } catch (e) {
    console.error("Health check failed:", e);
    return NextResponse.json(
      { ok: false, database: "error" },
      { status: 503 }
    );
  }
}
