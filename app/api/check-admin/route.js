// app/api/check-admin/route.js
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req) {
    const url = new URL(req.url);
    const email = url.searchParams.get("email");

    if (!email) {
        return NextResponse.json({ isAdmin: false, error: "missing email" }, { status: 400 });
    }

    try {
        const result = await db
            .select()
            .from(admins)
            .where(eq(admins.email, email));

        const isAdmin = Array.isArray(result) ? result.length > 0 : !!result;
        return NextResponse.json({ isAdmin });
    } catch (err) {
        console.error("check-admin error:", err);
        return NextResponse.json({ isAdmin: false, error: "server error" }, { status: 500 });
    }
}
