import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/clicks";
import { getMongoClient } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 { 링크 id: 클릭 수 } 형태로 한 번에 돌려줍니다. */
export async function GET() {
  const connection = getMongoClient();
  if (!connection) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured" },
      { status: 503 },
    );
  }

  try {
    const ids = links.map((link) => link.id);
    const docs = await clicksCollection(await connection)
      .find({ _id: { $in: ids } })
      .toArray();
    const saved = new Map(docs.map((doc) => [doc._id, doc.count]));
    const counts = Object.fromEntries(
      ids.map((id) => [id, saved.get(id) ?? 0]),
    );
    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "Failed to load" }, { status: 500 });
  }
}
