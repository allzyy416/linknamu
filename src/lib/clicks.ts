import type { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

export function clicksCollection(client: MongoClient) {
  return client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks");
}
