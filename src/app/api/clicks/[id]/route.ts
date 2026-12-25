import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/clicks";
import { getMongoClient } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "Unknown link" }, { status: 404 });
  }

  const connection = getMongoClient();
  if (!connection) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured" },
      { status: 503 },
    );
  }

  try {
    const client = await connection;
    await clicksCollection(client).updateOne(
      { _id: id },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
